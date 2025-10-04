from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ['username', 'email', 'user_type', 'is_company_verified', 'created_at']
    list_filter = ['user_type', 'is_company_verified', 'is_staff', 'created_at']
    search_fields = ['username', 'email', 'company_name']
    
    fieldsets = BaseUserAdmin.fieldsets + (
        ('User Type', {'fields': ('user_type',)}),
        ('Profile Info', {'fields': ('phone', 'profile_picture', 'bio')}),
        ('Company Info', {'fields': ('company_name', 'company_website', 'company_logo', 
                                     'company_description', 'company_size', 'company_location', 
                                     'is_company_verified')}),
        ('Student Info', {'fields': ('resume', 'skills', 'graduation_year', 
                                     'portfolio_url', 'linkedin_url', 'github_url')}),
    )
