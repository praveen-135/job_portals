from rest_framework import permissions


class IsCompanyUser(permissions.BasePermission):
    """Permission class for company users"""
    def has_permission(self, request, view):
        return request.user and request.user.user_type == 'company'


class IsAdminUser(permissions.BasePermission):
    """Permission class for admin users"""
    def has_permission(self, request, view):
        return request.user and request.user.user_type == 'admin'


class IsStudentUser(permissions.BasePermission):
    """Permission class for student users"""
    def has_permission(self, request, view):
        return request.user and request.user.user_type == 'student'
