from django.urls import path

from recepty.views import index

urlpatterns = [
    path("", index, name="index"),
]
