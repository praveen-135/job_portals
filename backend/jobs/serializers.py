from rest_framework import serializers
from .models import Job, JobView
from accounts.serializers import CompanySerializer


class JobSerializer(serializers.ModelSerializer):
    """Serializer for job listings"""
    company_details = CompanySerializer(source='company', read_only=True)
    applicants_count = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = Job
        fields = '__all__'
        read_only_fields = ('company', 'status', 'views_count', 'approved_at', 
                          'approved_by', 'created_at', 'updated_at')
    
    def create(self, validated_data):
        validated_data['company'] = self.context['request'].user
        validated_data['status'] = 'pending'
        return super().create(validated_data)


class JobListSerializer(serializers.ModelSerializer):
    """Serializer for job list view"""
    company_name = serializers.CharField(source='company.company_name', read_only=True)
    company_logo = serializers.ImageField(source='company.company_logo', read_only=True)
    applicants_count = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = Job
        fields = ('id', 'title', 'company_name', 'company_logo', 'job_type', 
                 'experience_level', 'location', 'salary_min', 'salary_max',
                 'salary_currency', 'skills_required', 'status', 'views_count',
                 'applicants_count', 'is_featured', 'application_deadline', 
                 'created_at')


class JobDetailSerializer(serializers.ModelSerializer):
    """Detailed serializer for single job view"""
    company_details = CompanySerializer(source='company', read_only=True)
    applicants_count = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = Job
        fields = '__all__'


class JobApprovalSerializer(serializers.ModelSerializer):
    """Serializer for job approval by admin"""
    class Meta:
        model = Job
        fields = ('status', 'rejection_reason')
