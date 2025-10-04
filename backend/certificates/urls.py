from django.urls import path
from .views import (
    CertificateListView, CertificateDetailView,
    TestimonialCreateView, TestimonialListView, MyTestimonialsView,
    PendingTestimonialsView
)

urlpatterns = [
    path('my-certificates/', CertificateListView.as_view(), name='certificate_list'),
    path('<int:pk>/', CertificateDetailView.as_view(), name='certificate_detail'),
    path('testimonials/', TestimonialListView.as_view(), name='testimonial_list'),
    path('testimonials/create/', TestimonialCreateView.as_view(), name='testimonial_create'),
    path('testimonials/my-testimonials/', MyTestimonialsView.as_view(), name='my_testimonials'),
    path('testimonials/pending/', PendingTestimonialsView.as_view(), name='pending_testimonials'),
]
