from rest_framework import serializers

from .models import Submission


class SubmissionCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Submission
        fields = ["kind", "name", "email", "phone", "message", "extra"]


class SubmissionSerializer(serializers.ModelSerializer):
    kind_display = serializers.CharField(source="get_kind_display", read_only=True)

    class Meta:
        model = Submission
        fields = [
            "id", "kind", "kind_display", "status", "name", "email",
            "phone", "message", "extra", "created_at",
        ]
        read_only_fields = ["kind", "name", "email", "phone", "message", "extra", "created_at"]
