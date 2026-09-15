from django.db import models


class Submission(models.Model):
    KIND_CHOICES = [
        ("devis", "Demande de devis"),
        ("candidature_offre", "Candidature — offre d’emploi"),
        ("candidature_spontanee", "Candidature spontanée"),
    ]
    STATUS_CHOICES = [
        ("nouveau", "Nouveau"),
        ("traite", "Traité"),
    ]

    kind = models.CharField(max_length=30, choices=KIND_CHOICES)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default="nouveau")
    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=40, blank=True)
    message = models.TextField(blank=True)
    extra = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.get_kind_display()} — {self.name}"
