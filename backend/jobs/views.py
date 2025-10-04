from django.core.mail import send_mail
from django.db.models import Q
from rest_framework import generics, permissions, filters
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Job, Application, Testimonial
from .serializers import JobSerializer, ApplicationSerializer, TestimonialSerializer


class JobListCreateView(generics.ListCreateAPIView):
    queryset = Job.objects.select_related('company').all().order_by('-created_at')
    serializer_class = JobSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['title', 'location', 'company__name', 'employment_type']

    def perform_create(self, serializer):
        # company_id may come via serializer validated data
        company = None
        company_id = self.request.data.get('company_id')
        if company_id:
            serializer.save(company_id=company_id, is_approved=False)
        else:
            serializer.save(is_approved=False)


class JobDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Job.objects.all()
    serializer_class = JobSerializer


class ApprovedJobsView(generics.ListAPIView):
    serializer_class = JobSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['title', 'location', 'company__name', 'employment_type']

    def get_queryset(self):
        queryset = Job.objects.filter(is_approved=True).select_related('company').order_by('-created_at')
        employment_type = self.request.query_params.get('type')
        location = self.request.query_params.get('location')
        if employment_type:
            queryset = queryset.filter(employment_type=employment_type)
        if location:
            queryset = queryset.filter(location__icontains=location)
        return queryset


class ApplyView(generics.CreateAPIView):
    serializer_class = ApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        application = serializer.save(applicant=self.request.user)
        # Notify company via email if configured
        if application.job.company.owner.email:
            try:
                send_mail(
                    subject=f"New applicant for {application.job.title}",
                    message=f"{self.request.user.username} applied. Login to view details.",
                    from_email=None,
                    recipient_list=[application.job.company.owner.email],
                    fail_silently=True,
                )
            except Exception:
                pass


class ApplicantsForJobView(generics.ListAPIView):
    serializer_class = ApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        job_id = self.kwargs['job_id']
        # Only allow owners of the company to see applicants
        return Application.objects.filter(
            job_id=job_id, job__company__owner=self.request.user
        ).select_related('applicant')


class ApproveJobView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def post(self, request, job_id):
        Job.objects.filter(id=job_id).update(is_approved=True)
        return Response({"status": "approved"})


class TestimonialListView(generics.ListAPIView):
    queryset = Testimonial.objects.all().order_by('-created_at')
    serializer_class = TestimonialSerializer


class MyApplicationsView(generics.ListAPIView):
    serializer_class = ApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Application.objects.filter(applicant=self.request.user).select_related('job')


class CompanyJobsView(generics.ListAPIView):
    serializer_class = JobSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Job.objects.filter(company__owner=self.request.user).order_by('-created_at')


class CompanyEmailApplicantView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, app_id):
        try:
            application = Application.objects.select_related('job__company__owner', 'applicant').get(id=app_id)
        except Application.DoesNotExist:
            return Response({"detail": "Not found"}, status=404)
        if application.job.company.owner != request.user:
            return Response({"detail": "Forbidden"}, status=403)
        subject = request.data.get('subject', 'Message from Company')
        message = request.data.get('message', '')
        recipient = application.applicant.email
        if recipient:
            send_mail(subject=subject, message=message, from_email=None, recipient_list=[recipient], fail_silently=True)
        return Response({"status": "sent"})

# Create your views here.
