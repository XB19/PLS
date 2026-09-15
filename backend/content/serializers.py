from rest_framework import serializers

from .models import Article, JobOffer


class ArticleSerializer(serializers.ModelSerializer):
    body = serializers.SerializerMethodField()

    class Meta:
        model = Article
        fields = [
            "id", "slug", "title", "meta", "excerpt", "body", "image",
            "published_at", "is_published", "created_at", "updated_at",
        ]
        read_only_fields = ["slug", "created_at", "updated_at"]

    def get_body(self, obj):
        return [p.strip() for p in obj.body.split("\n\n") if p.strip()]


class ArticleWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Article
        fields = [
            "id", "slug", "title", "meta", "excerpt", "body", "image",
            "published_at", "is_published",
        ]
        read_only_fields = ["slug"]


class JobOfferSerializer(serializers.ModelSerializer):
    class Meta:
        model = JobOffer
        fields = [
            "id", "title", "job_type", "location", "description",
            "is_active", "created_at", "updated_at",
        ]
        read_only_fields = ["created_at", "updated_at"]
