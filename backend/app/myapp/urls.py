from django.urls import path
from . import views

urlpatterns = [
    path("menu/", views.home, name="home")
]