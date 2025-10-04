from django.urls import path
from .views import (
    ApplicationCreateView, StudentApplicationsView, CompanyApplicationsView,
    ApplicationDetailView, ApplicationStatusUpdateView, ApplicationWithdrawView,
    ApplicationNoteCreateView, ApplicationNotesListView,
    MessageCreateView, MessageListView, MessageDetailView
)

urlpatterns = [
    path('apply/', ApplicationCreateView.as_view(), name='application_create'),
    path('my-applications/', StudentApplicationsView.as_view(), name='student_applications'),
    path('company-applications/', CompanyApplicationsView.as_view(), name='company_applications'),
    path('<int:pk>/', ApplicationDetailView.as_view(), name='application_detail'),
    path('<int:pk>/update-status/', ApplicationStatusUpdateView.as_view(), name='application_status_update'),
    path('<int:pk>/withdraw/', ApplicationWithdrawView.as_view(), name='application_withdraw'),
    path('notes/create/', ApplicationNoteCreateView.as_view(), name='application_note_create'),
    path('<int:application_id>/notes/', ApplicationNotesListView.as_view(), name='application_notes_list'),
    path('messages/send/', MessageCreateView.as_view(), name='message_create'),
    path('messages/', MessageListView.as_view(), name='message_list'),
    path('messages/<int:pk>/', MessageDetailView.as_view(), name='message_detail'),
]
