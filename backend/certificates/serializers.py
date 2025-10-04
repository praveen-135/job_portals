from rest_framework import serializers
from .models import Certificate, Testimonial
from accounts.serializers import StudentSerializer


class CertificateSerializer(serializers.ModelSerializer):
    """Serializer for certificates"""
    student_details = StudentSerializer(source='student', read_only=True)
    
    class Meta:
        model = Certificate
        fields = '__all__'
        read_only_fields = ('certificate_id', 'student', 'created_at', 'updated_at')


class TestimonialSerializer(serializers.ModelSerializer):
    """Serializer for testimonials"""
    student_name = serializers.SerializerMethodField()
    student_profile_picture = serializers.ImageField(source='student.profile_picture', read_only=True)
    
    class Meta:
        model = Testimonial
        fields = '__all__'
        read_only_fields = ('student', 'is_approved', 'created_at', 'updated_at')
    
    def get_student_name(self, obj):
        return f"{obj.student.first_name} {obj.student.last_name}"
    
    def create(self, validated_data):
        validated_data['student'] = self.context['request'].user
        return super().create(validated_data)
