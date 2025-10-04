from django.db import models
from django.conf import settings
import uuid


class Certificate(models.Model):
    """Certificate model for graduates"""
    PROGRAM_CHOICES = (
        ('web_development', 'Web Development'),
        ('data_science', 'Data Science'),
        ('mobile_development', 'Mobile Development'),
        ('ui_ux', 'UI/UX Design'),
        ('cybersecurity', 'Cybersecurity'),
        ('cloud_computing', 'Cloud Computing'),
    )
    
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
                               related_name='certificates',
                               limit_choices_to={'user_type': 'student'})
    
    certificate_id = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)
    program = models.CharField(max_length=50, choices=PROGRAM_CHOICES)
    program_duration = models.CharField(max_length=50, help_text="e.g., 6 months")
    
    issue_date = models.DateField()
    completion_date = models.DateField()
    
    skills_acquired = models.TextField(help_text="Comma-separated skills")
    grade = models.CharField(max_length=20, blank=True, null=True)
    
    certificate_file = models.FileField(upload_to='certificates/', blank=True, null=True)
    
    is_verified = models.BooleanField(default=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.student.username} - {self.program}"
    
    class Meta:
        ordering = ['-issue_date']


class Testimonial(models.Model):
    """Student testimonials"""
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
                               related_name='testimonials',
                               limit_choices_to={'user_type': 'student'})
    
    content = models.TextField()
    rating = models.IntegerField(default=5, help_text="Rating out of 5")
    
    current_position = models.CharField(max_length=255, blank=True, null=True)
    current_company = models.CharField(max_length=255, blank=True, null=True)
    
    is_featured = models.BooleanField(default=False)
    is_approved = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"Testimonial by {self.student.username}"
    
    class Meta:
        ordering = ['-created_at']
