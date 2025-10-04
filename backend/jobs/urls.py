from django.urls import path
from .views import (
    JobListCreateView,
    JobDetailView,
    ApprovedJobsView,
    ApplyView,
    ApplicantsForJobView,
    ApproveJobView,
    TestimonialListView,
    MyApplicationsView,
    CompanyJobsView,
    CompanyEmailApplicantView,
)

urlpatterns = [
    path('', JobListCreateView.as_view(), name='jobs-list-create'),
    path('approved/', ApprovedJobsView.as_view(), name='jobs-approved'),
    path('<int:pk>/', JobDetailView.as_view(), name='job-detail'),
    path('<int:job_id>/applicants/', ApplicantsForJobView.as_view(), name='job-applicants'),
    path('<int:job_id>/approve/', ApproveJobView.as_view(), name='job-approve'),
    path('apply/', ApplyView.as_view(), name='apply'),
    path('testimonials/', TestimonialListView.as_view(), name='testimonials'),
    path('my/applications/', MyApplicationsView.as_view(), name='my-applications'),
    path('company/jobs/', CompanyJobsView.as_view(), name='company-jobs'),
    path('company/email-applicant/<int:app_id>/', CompanyEmailApplicantView.as_view(), name='company-email-applicant'),
]
