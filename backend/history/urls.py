from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import HistoryViewSet, ai_generate

router = DefaultRouter()
router.register(r'history', HistoryViewSet, basename='history')

urlpatterns = [
    path('', include(router.urls)),
    path('ai-generate/', ai_generate, name='ai-generate'),
]
