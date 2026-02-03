from django.db import models
from django.contrib.auth.models import User


class History(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='histories')
    name = models.CharField(max_length=100)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = 'Histories'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.user.username}"

