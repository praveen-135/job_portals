from django.urls import path
from .views import RegisterView, MeView, CompanyViewSet, StudentProfileView, UsersListView, MyCompanyView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('me/', MeView.as_view(), name='me'),
    path('companies/', CompanyViewSet.as_view(), name='company-list-create'),
    path('companies/me/', MyCompanyView.as_view(), name='my-company'),
    path('student/profile/', StudentProfileView.as_view(), name='student-profile'),
    path('users/', UsersListView.as_view(), name='users-list'),
]
