from django.contrib import admin

from .models import Article, JobOffer


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ["title", "meta", "published_at", "is_published"]
    list_filter = ["is_published"]
    search_fields = ["title", "excerpt"]
    prepopulated_fields = {"slug": ("title",)}


@admin.register(JobOffer)
class JobOfferAdmin(admin.ModelAdmin):
    list_display = ["title", "job_type", "location", "is_active"]
    list_filter = ["is_active"]
    search_fields = ["title", "description"]
