from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from .models import User


class UserRegistrationSerializer(serializers.ModelSerializer):
    """Serializer for user registration"""
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password2 = serializers.CharField(write_only=True, required=True)
    
    class Meta:
        model = User
        fields = ('username', 'email', 'password', 'password2', 'user_type', 'first_name', 
                 'last_name', 'phone')
        extra_kwargs = {
            'first_name': {'required': True},
            'last_name': {'required': True},
            'email': {'required': True}
        }
    
    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({"password": "Password fields didn't match."})
        return attrs
    
    def create(self, validated_data):
        validated_data.pop('password2')
        user = User.objects.create_user(**validated_data)
        return user


class UserProfileSerializer(serializers.ModelSerializer):
    """Serializer for user profile"""
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'user_type', 
                 'phone', 'profile_picture', 'bio', 'company_name', 'company_website',
                 'company_logo', 'company_description', 'company_size', 'company_location',
                 'is_company_verified', 'resume', 'skills', 'graduation_year',
                 'portfolio_url', 'linkedin_url', 'github_url', 'created_at')
        read_only_fields = ('id', 'username', 'user_type', 'is_company_verified', 'created_at')


class CompanySerializer(serializers.ModelSerializer):
    """Serializer for company listing"""
    class Meta:
        model = User
        fields = ('id', 'company_name', 'company_logo', 'company_description', 
                 'company_size', 'company_location', 'company_website', 'is_company_verified')


class StudentSerializer(serializers.ModelSerializer):
    """Serializer for student profile"""
    class Meta:
        model = User
        fields = ('id', 'username', 'first_name', 'last_name', 'email', 'phone',
                 'profile_picture', 'bio', 'resume', 'skills', 'graduation_year',
                 'portfolio_url', 'linkedin_url', 'github_url')


class PasswordChangeSerializer(serializers.Serializer):
    """Serializer for password change"""
    old_password = serializers.CharField(required=True)
    new_password = serializers.CharField(required=True, validators=[validate_password])
