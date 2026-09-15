from django.contrib import admin
from django.urls import include, path

from .views import LoginView, MeView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/login/", LoginView.as_view(), name="api-login"),
    path("api/auth/me/", MeView.as_view(), name="api-me"),
    path("api/", include("content.urls")),
    path("api/", include("inbox.urls")),
]
