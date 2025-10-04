from rest_framework import generics, permissions, status, serializers
from rest_framework.response import Response
from rest_framework.views import APIView
from django.core.mail import send_mail
from django.conf import settings
from django.utils import timezone
from django.db import models
from .models import Application, ApplicationNote, Message
from .serializers import (
    ApplicationSerializer, ApplicationListSerializer,
    ApplicationStatusUpdateSerializer, ApplicationNoteSerializer, MessageSerializer
)
from jobs.models import Job
from jobs.permissions import IsStudentUser, IsCompanyUser


class ApplicationCreateView(generics.CreateAPIView):
    """Create a new job application (student only)"""
    serializer_class = ApplicationSerializer
    permission_classes = (permissions.IsAuthenticated, IsStudentUser)
    
    def perform_create(self, serializer):
        job_id = self.request.data.get('job')
        try:
            job = Job.objects.get(id=job_id)
            
            # Check if already applied
            if Application.objects.filter(job=job, applicant=self.request.user).exists():
                raise serializers.ValidationError("You have already applied for this job")
            
            application = serializer.save()
            
            # Send email notification to company
            try:
                send_mail(
                    subject=f"New Application for {job.title}",
                    message=f"You have received a new application from {self.request.user.get_full_name()} for the position of {job.title}.",
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[job.company.email],
                    fail_silently=True,
                )
            except Exception as e:
                pass  # Don't fail if email sending fails
            
        except Job.DoesNotExist:
            raise serializers.ValidationError("Job not found")


class StudentApplicationsView(generics.ListAPIView):
    """List all applications by the authenticated student"""
    serializer_class = ApplicationListSerializer
    permission_classes = (permissions.IsAuthenticated, IsStudentUser)
    
    def get_queryset(self):
        return Application.objects.filter(applicant=self.request.user).order_by('-applied_at')


class CompanyApplicationsView(generics.ListAPIView):
    """List all applications for jobs posted by the authenticated company"""
    serializer_class = ApplicationSerializer
    permission_classes = (permissions.IsAuthenticated, IsCompanyUser)
    
    def get_queryset(self):
        queryset = Application.objects.filter(
            job__company=self.request.user
        ).select_related('job', 'applicant').order_by('-applied_at')
        
        # Filter by job
        job_id = self.request.query_params.get('job_id', None)
        if job_id:
            queryset = queryset.filter(job_id=job_id)
        
        # Filter by status
        status_filter = self.request.query_params.get('status', None)
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        return queryset


class ApplicationDetailView(generics.RetrieveAPIView):
    """Retrieve a single application"""
    queryset = Application.objects.all()
    serializer_class = ApplicationSerializer
    permission_classes = (permissions.IsAuthenticated,)
    
    def get_object(self):
        application = super().get_object()
        user = self.request.user
        
        # Check if user has access to this application
        if user.user_type == 'student' and application.applicant != user:
            raise permissions.PermissionDenied("You don't have access to this application")
        elif user.user_type == 'company' and application.job.company != user:
            raise permissions.PermissionDenied("You don't have access to this application")
        elif user.user_type != 'admin':
            if user.user_type not in ['student', 'company']:
                raise permissions.PermissionDenied("You don't have access to this application")
        
        return application


class ApplicationStatusUpdateView(APIView):
    """Update application status (company only)"""
    permission_classes = (permissions.IsAuthenticated, IsCompanyUser)
    
    def patch(self, request, pk):
        try:
            application = Application.objects.get(pk=pk)
        except Application.DoesNotExist:
            return Response({'error': 'Application not found'}, status=status.HTTP_404_NOT_FOUND)
        
        # Check if the company owns this job
        if application.job.company != request.user:
            return Response(
                {'error': "You don't have permission to update this application"},
                status=status.HTTP_403_FORBIDDEN
            )
        
        serializer = ApplicationStatusUpdateSerializer(application, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save(reviewed_at=timezone.now())
            
            # Send email notification to applicant
            try:
                send_mail(
                    subject=f"Application Status Update - {application.job.title}",
                    message=f"Your application status has been updated to: {serializer.data['status']}",
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[application.applicant.email],
                    fail_silently=True,
                )
            except Exception:
                pass
            
            return Response(serializer.data, status=status.HTTP_200_OK)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ApplicationWithdrawView(APIView):
    """Withdraw an application (student only)"""
    permission_classes = (permissions.IsAuthenticated, IsStudentUser)
    
    def post(self, request, pk):
        try:
            application = Application.objects.get(pk=pk, applicant=request.user)
        except Application.DoesNotExist:
            return Response({'error': 'Application not found'}, status=status.HTTP_404_NOT_FOUND)
        
        application.status = 'withdrawn'
        application.save()
        
        return Response({'message': 'Application withdrawn successfully'}, status=status.HTTP_200_OK)


class ApplicationNoteCreateView(generics.CreateAPIView):
    """Add a note to an application (company only)"""
    serializer_class = ApplicationNoteSerializer
    permission_classes = (permissions.IsAuthenticated, IsCompanyUser)


class ApplicationNotesListView(generics.ListAPIView):
    """List all notes for an application"""
    serializer_class = ApplicationNoteSerializer
    permission_classes = (permissions.IsAuthenticated,)
    
    def get_queryset(self):
        application_id = self.kwargs.get('application_id')
        return ApplicationNote.objects.filter(application_id=application_id)


class MessageCreateView(generics.CreateAPIView):
    """Send a message"""
    serializer_class = MessageSerializer
    permission_classes = (permissions.IsAuthenticated,)


class MessageListView(generics.ListAPIView):
    """List all messages for the authenticated user"""
    serializer_class = MessageSerializer
    permission_classes = (permissions.IsAuthenticated,)
    
    def get_queryset(self):
        user = self.request.user
        return Message.objects.filter(
            models.Q(sender=user) | models.Q(receiver=user)
        ).order_by('-sent_at')


class MessageDetailView(generics.RetrieveUpdateAPIView):
    """Retrieve and mark message as read"""
    queryset = Message.objects.all()
    serializer_class = MessageSerializer
    permission_classes = (permissions.IsAuthenticated,)
    
    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        
        # Mark as read if user is receiver
        if instance.receiver == request.user and not instance.is_read:
            instance.is_read = True
            instance.save()
        
        serializer = self.get_serializer(instance)
        return Response(serializer.data)
