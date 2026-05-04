from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    ROLE_CHOICES = [
        ('admin', 'Admin'),
        ('member', 'Member'),
    ]
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='member')
    avatar = models.CharField(max_length=2, default='')  # emoji avatar

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    def save(self, *args, **kwargs):
        if not self.avatar:
            avatars = ['🦊', '🐺', '🦁', '🐯', '🐻', '🦄', '🐸', '🦋']
            self.avatar = avatars[self.id % len(avatars)] if self.id else '🦊'
        super().save(*args, **kwargs)

    def __str__(self):
        return self.email