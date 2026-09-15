from django.db import models
from django.utils.text import slugify


class Article(models.Model):
    title = models.CharField(max_length=220)
    slug = models.SlugField(max_length=240, unique=True, blank=True)
    meta = models.CharField(
        max_length=120,
        help_text="Ex : Janvier 2025 · Sécurité",
    )
    excerpt = models.CharField(max_length=280)
    body = models.TextField(help_text="Un paragraphe par ligne vide.")
    image = models.URLField(blank=True)
    published_at = models.DateField()
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-published_at", "-created_at"]

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            base = slugify(self.title)[:230]
            slug = base
            i = 2
            while Article.objects.exclude(pk=self.pk).filter(slug=slug).exists():
                slug = f"{base}-{i}"
                i += 1
            self.slug = slug
        super().save(*args, **kwargs)


class JobOffer(models.Model):
    title = models.CharField(max_length=200)
    job_type = models.CharField(max_length=120, default="CDI · Temps plein")
    location = models.CharField(max_length=150, default="Lomé, Togo")
    description = models.TextField()
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title
