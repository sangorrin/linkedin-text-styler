from rest_framework import serializers
from django.contrib.auth.models import User
from .models import History


class HistorySerializer(serializers.ModelSerializer):
    user = serializers.ReadOnlyField(source='user.username')

    class Meta:
        model = History
        fields = ['id', 'user', 'name', 'content', 'created_at', 'updated_at']
        read_only_fields = ['id', 'user', 'created_at', 'updated_at']
