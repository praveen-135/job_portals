from django.contrib import admin
from .models import Company, StudentProfile


@admin.register(Company)
class CompanyAdmin(admin.ModelAdmin):
    list_display = ('name', 'owner', 'created_at')
    search_fields = ('name', 'owner__username')


@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'linkedin', 'portfolio', 'created_at')
    search_fields = ('user__username',)

# Register your models here.
