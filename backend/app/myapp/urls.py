from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('api/menu/', views.MenuList.as_view(), name='api-menu'),
]