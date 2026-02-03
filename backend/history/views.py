from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import History
from .serializers import HistorySerializer


class HistoryViewSet(viewsets.ModelViewSet):
    serializer_class = HistorySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Only return histories for the current user
        return History.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        # Automatically assign the current user when creating
        serializer.save(user=self.request.user)

