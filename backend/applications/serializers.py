from rest_framework import serializers
from .models import Application, ApplicationNote, Message
from accounts.serializers import StudentSerializer
from jobs.serializers import JobListSerializer


class ApplicationSerializer(serializers.ModelSerializer):
    """Serializer for job applications"""
    applicant_details = StudentSerializer(source='applicant', read_only=True)
    job_details = JobListSerializer(source='job', read_only=True)
    
    class Meta:
        model = Application
        fields = '__all__'
        read_only_fields = ('applicant', 'status', 'applied_at', 'updated_at', 'reviewed_at')
    
    def create(self, validated_data):
        validated_data['applicant'] = self.context['request'].user
        return super().create(validated_data)


class ApplicationListSerializer(serializers.ModelSerializer):
    """Serializer for application list"""
    job_title = serializers.CharField(source='job.title', read_only=True)
    company_name = serializers.CharField(source='job.company.company_name', read_only=True)
    applicant_name = serializers.SerializerMethodField()
    
    class Meta:
        model = Application
        fields = ('id', 'job', 'job_title', 'company_name', 'applicant', 
                 'applicant_name', 'status', 'applied_at', 'updated_at')
    
    def get_applicant_name(self, obj):
        return f"{obj.applicant.first_name} {obj.applicant.last_name}"


class ApplicationStatusUpdateSerializer(serializers.ModelSerializer):
    """Serializer for updating application status"""
    class Meta:
        model = Application
        fields = ('status', 'status_notes')


class ApplicationNoteSerializer(serializers.ModelSerializer):
    """Serializer for application notes"""
    author_name = serializers.CharField(source='author.username', read_only=True)
    
    class Meta:
        model = ApplicationNote
        fields = '__all__'
        read_only_fields = ('author', 'created_at')
    
    def create(self, validated_data):
        validated_data['author'] = self.context['request'].user
        return super().create(validated_data)


class MessageSerializer(serializers.ModelSerializer):
    """Serializer for messages"""
    sender_name = serializers.CharField(source='sender.username', read_only=True)
    receiver_name = serializers.CharField(source='receiver.username', read_only=True)
    
    class Meta:
        model = Message
        fields = '__all__'
        read_only_fields = ('sender', 'sent_at')
    
    def create(self, validated_data):
        validated_data['sender'] = self.context['request'].user
        return super().create(validated_data)
