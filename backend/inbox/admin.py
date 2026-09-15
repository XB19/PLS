from django.contrib import admin

from .models import Submission


@admin.register(Submission)
class SubmissionAdmin(admin.ModelAdmin):
    list_display = ["kind", "name", "email", "status", "created_at"]
    list_filter = ["kind", "status"]
    search_fields = ["name", "email", "message"]
