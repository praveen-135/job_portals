from django.contrib import admin
from .models import Job, JobView


@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ['title', 'company', 'job_type', 'status', 'applicants_count', 
                   'views_count', 'created_at']
    list_filter = ['status', 'job_type', 'experience_level', 'is_featured', 'created_at']
    search_fields = ['title', 'company__company_name', 'location', 'skills_required']
    readonly_fields = ['views_count', 'created_at', 'updated_at', 'approved_at']
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('company', 'title', 'description', 'status')
        }),
        ('Job Details', {
            'fields': ('job_type', 'experience_level', 'location', 'skills_required')
        }),
        ('Requirements', {
            'fields': ('requirements', 'responsibilities', 'benefits')
        }),
        ('Compensation', {
            'fields': ('salary_min', 'salary_max', 'salary_currency')
        }),
        ('Application Info', {
            'fields': ('application_deadline', 'slots_available', 'is_featured')
        }),
        ('Approval Info', {
            'fields': ('approved_by', 'approved_at', 'rejection_reason')
        }),
        ('Stats', {
            'fields': ('views_count', 'created_at', 'updated_at')
        }),
    )


@admin.register(JobView)
class JobViewAdmin(admin.ModelAdmin):
    list_display = ['job', 'user', 'ip_address', 'viewed_at']
    list_filter = ['viewed_at']
    search_fields = ['job__title', 'user__username']
