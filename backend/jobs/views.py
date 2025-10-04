from rest_framework import generics, permissions, status, filters
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Q, Count
from django.utils import timezone
from .models import Job, JobView
from .serializers import (
    JobSerializer, JobListSerializer, JobDetailSerializer, JobApprovalSerializer
)
from .permissions import IsCompanyUser, IsAdminUser


class JobListCreateView(generics.ListCreateAPIView):
    """List all approved jobs or create new job (company only)"""
    serializer_class = JobListSerializer
    permission_classes = (permissions.AllowAny,)
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'description', 'skills_required', 'location']
    ordering_fields = ['created_at', 'views_count', 'salary_min']
    ordering = ['-created_at']
    
    def get_queryset(self):
        queryset = Job.objects.filter(status='approved').annotate(
            applicants_count=Count('applications')
        )
        
        # Filter by job type
        job_type = self.request.query_params.get('job_type', None)
        if job_type:
            queryset = queryset.filter(job_type=job_type)
        
        # Filter by experience level
        experience_level = self.request.query_params.get('experience_level', None)
        if experience_level:
            queryset = queryset.filter(experience_level=experience_level)
        
        # Filter by location
        location = self.request.query_params.get('location', None)
        if location:
            queryset = queryset.filter(location__icontains=location)
        
        # Filter by skills
        skills = self.request.query_params.get('skills', None)
        if skills:
            skill_list = skills.split(',')
            q_objects = Q()
            for skill in skill_list:
                q_objects |= Q(skills_required__icontains=skill.strip())
            queryset = queryset.filter(q_objects)
        
        # Filter by salary range
        min_salary = self.request.query_params.get('min_salary', None)
        if min_salary:
            queryset = queryset.filter(salary_min__gte=min_salary)
        
        max_salary = self.request.query_params.get('max_salary', None)
        if max_salary:
            queryset = queryset.filter(salary_max__lte=max_salary)
        
        # Featured jobs
        featured = self.request.query_params.get('featured', None)
        if featured == 'true':
            queryset = queryset.filter(is_featured=True)
        
        return queryset
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return JobSerializer
        return JobListSerializer
    
    def get_permissions(self):
        if self.request.method == 'POST':
            return [permissions.IsAuthenticated(), IsCompanyUser()]
        return [permissions.AllowAny()]


class JobDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Retrieve, update or delete a job"""
    queryset = Job.objects.all()
    serializer_class = JobDetailSerializer
    
    def get_permissions(self):
        if self.request.method == 'GET':
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated(), IsCompanyUser()]
    
    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        
        # Track job view
        JobView.objects.create(
            job=instance,
            user=request.user if request.user.is_authenticated else None,
            ip_address=request.META.get('REMOTE_ADDR')
        )
        
        # Increment view count
        instance.views_count += 1
        instance.save(update_fields=['views_count'])
        
        serializer = self.get_serializer(instance)
        return Response(serializer.data)
    
    def perform_update(self, serializer):
        # Only job owner can update
        if serializer.instance.company != self.request.user:
            raise permissions.PermissionDenied("You don't have permission to edit this job")
        serializer.save()
    
    def perform_destroy(self, instance):
        # Only job owner can delete
        if instance.company != self.request.user:
            raise permissions.PermissionDenied("You don't have permission to delete this job")
        instance.delete()


class CompanyJobsView(generics.ListAPIView):
    """List jobs posted by the authenticated company"""
    serializer_class = JobListSerializer
    permission_classes = (permissions.IsAuthenticated, IsCompanyUser)
    
    def get_queryset(self):
        return Job.objects.filter(company=self.request.user).annotate(
            applicants_count=Count('applications')
        ).order_by('-created_at')


class PendingJobsView(generics.ListAPIView):
    """List all pending jobs (admin only)"""
    serializer_class = JobListSerializer
    permission_classes = (permissions.IsAuthenticated, IsAdminUser)
    
    def get_queryset(self):
        return Job.objects.filter(status='pending').annotate(
            applicants_count=Count('applications')
        ).order_by('-created_at')


class JobApprovalView(APIView):
    """Approve or reject a job (admin only)"""
    permission_classes = (permissions.IsAuthenticated, IsAdminUser)
    
    def post(self, request, pk):
        try:
            job = Job.objects.get(pk=pk)
        except Job.DoesNotExist:
            return Response({'error': 'Job not found'}, status=status.HTTP_404_NOT_FOUND)
        
        action = request.data.get('action')  # 'approve' or 'reject'
        
        if action == 'approve':
            job.status = 'approved'
            job.approved_by = request.user
            job.approved_at = timezone.now()
            job.save()
            return Response({'message': 'Job approved successfully'}, status=status.HTTP_200_OK)
        
        elif action == 'reject':
            job.status = 'rejected'
            job.rejection_reason = request.data.get('rejection_reason', '')
            job.save()
            return Response({'message': 'Job rejected'}, status=status.HTTP_200_OK)
        
        else:
            return Response({'error': 'Invalid action'}, status=status.HTTP_400_BAD_REQUEST)


class JobStatsView(APIView):
    """Get job statistics (admin only)"""
    permission_classes = (permissions.IsAuthenticated, IsAdminUser)
    
    def get(self, request):
        stats = {
            'total_jobs': Job.objects.count(),
            'approved_jobs': Job.objects.filter(status='approved').count(),
            'pending_jobs': Job.objects.filter(status='pending').count(),
            'rejected_jobs': Job.objects.filter(status='rejected').count(),
            'total_applications': Job.objects.aggregate(
                total=Count('applications')
            )['total'],
        }
        return Response(stats)
