from django.contrib import admin
from .models import Certificate, Testimonial


@admin.register(Certificate)
class CertificateAdmin(admin.ModelAdmin):
    list_display = ['student', 'program', 'certificate_id', 'issue_date', 'is_verified']
    list_filter = ['program', 'is_verified', 'issue_date']
    search_fields = ['student__username', 'certificate_id', 'program']
    readonly_fields = ['certificate_id', 'created_at', 'updated_at']


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ['student', 'rating', 'is_featured', 'is_approved', 'created_at']
    list_filter = ['is_featured', 'is_approved', 'rating', 'created_at']
    search_fields = ['student__username', 'content']
