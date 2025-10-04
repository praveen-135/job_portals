from django.contrib import admin
from .models import Job, Application, Testimonial


@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ('title', 'company', 'employment_type', 'is_approved', 'created_at')
    list_filter = ('employment_type', 'is_approved')
    search_fields = ('title', 'company__name')


@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = ('job', 'applicant', 'status', 'created_at')
    list_filter = ('status',)
    search_fields = ('job__title', 'applicant__username')


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('name', 'role', 'created_at')
    search_fields = ('name', 'role')

# Register your models here.
