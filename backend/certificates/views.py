from rest_framework import generics, permissions
from .models import Certificate, Testimonial
from .serializers import CertificateSerializer, TestimonialSerializer
from jobs.permissions import IsStudentUser, IsAdminUser


class CertificateListView(generics.ListAPIView):
    """List certificates for authenticated student"""
    serializer_class = CertificateSerializer
    permission_classes = (permissions.IsAuthenticated, IsStudentUser)
    
    def get_queryset(self):
        return Certificate.objects.filter(student=self.request.user)


class CertificateDetailView(generics.RetrieveAPIView):
    """Retrieve a single certificate"""
    queryset = Certificate.objects.all()
    serializer_class = CertificateSerializer
    permission_classes = (permissions.AllowAny,)


class TestimonialCreateView(generics.CreateAPIView):
    """Create a testimonial (student only)"""
    serializer_class = TestimonialSerializer
    permission_classes = (permissions.IsAuthenticated, IsStudentUser)


class TestimonialListView(generics.ListAPIView):
    """List all approved and featured testimonials"""
    queryset = Testimonial.objects.filter(is_approved=True, is_featured=True)
    serializer_class = TestimonialSerializer
    permission_classes = (permissions.AllowAny,)


class MyTestimonialsView(generics.ListAPIView):
    """List testimonials by authenticated student"""
    serializer_class = TestimonialSerializer
    permission_classes = (permissions.IsAuthenticated, IsStudentUser)
    
    def get_queryset(self):
        return Testimonial.objects.filter(student=self.request.user)


class PendingTestimonialsView(generics.ListAPIView):
    """List all pending testimonials (admin only)"""
    queryset = Testimonial.objects.filter(is_approved=False)
    serializer_class = TestimonialSerializer
    permission_classes = (permissions.IsAuthenticated, IsAdminUser)
