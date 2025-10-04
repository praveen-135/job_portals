from django.urls import path
from .views import (
    JobListCreateView, JobDetailView, CompanyJobsView,
    PendingJobsView, JobApprovalView, JobStatsView
)

urlpatterns = [
    path('', JobListCreateView.as_view(), name='job_list_create'),
    path('<int:pk>/', JobDetailView.as_view(), name='job_detail'),
    path('my-jobs/', CompanyJobsView.as_view(), name='company_jobs'),
    path('pending/', PendingJobsView.as_view(), name='pending_jobs'),
    path('<int:pk>/approve/', JobApprovalView.as_view(), name='job_approval'),
    path('stats/', JobStatsView.as_view(), name='job_stats'),
]
