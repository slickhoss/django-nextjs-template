"""URL configuration."""

from django.urls import re_path

from app import views

urlpatterns = [
    re_path(r"^health/?$", views.HealthCheckView.as_view(), name="health"),
]
