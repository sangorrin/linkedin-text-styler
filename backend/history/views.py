from rest_framework import viewsets, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import History
from .serializers import HistorySerializer
import httpx
import json


class HistoryViewSet(viewsets.ModelViewSet):
    serializer_class = HistorySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Only return histories for the current user
        return History.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        # Automatically assign the current user when creating
        serializer.save(user=self.request.user)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def ai_generate(request):
    """Proxy endpoint for AI generation to avoid CORS issues"""
    provider = request.data.get('provider')
    model = request.data.get('model')
    api_key = request.data.get('api_key')
    prompt = request.data.get('prompt')

    if not all([provider, model, api_key, prompt]):
        return Response(
            {'error': 'Missing required fields'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        if provider == 'openai':
            generated_text = call_openai(model, api_key, prompt)
        elif provider == 'anthropic':
            generated_text = call_anthropic(model, api_key, prompt)
        elif provider == 'perplexity':
            generated_text = call_perplexity(model, api_key, prompt)
        elif provider == 'gemini':
            generated_text = call_gemini(model, api_key, prompt)
        else:
            return Response(
                {'error': 'Invalid provider'},
                status=status.HTTP_400_BAD_REQUEST
            )

        return Response({'text': generated_text})

    except Exception as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


def call_openai(model, api_key, prompt):
    """Call OpenAI API"""
    url = 'https://api.openai.com/v1/chat/completions'
    headers = {
        'Content-Type': 'application/json',
        'Authorization': f'Bearer {api_key}'
    }
    data = {
        'model': model,
        'messages': [
            {'role': 'system', 'content': 'You are a professional LinkedIn content writer. Create engaging, professional posts.'},
            {'role': 'user', 'content': prompt}
        ],
        'max_completion_tokens': 500
    }

    with httpx.Client(timeout=30.0) as client:
        response = client.post(url, headers=headers, json=data)
        if response.status_code != 200:
            error_data = response.json()
            error_msg = error_data.get('error', {}).get('message', response.text)
            raise Exception(f"OpenAI API error: {error_msg}")
        result = response.json()
        return result['choices'][0]['message']['content']


def call_anthropic(model, api_key, prompt):
    """Call Anthropic API"""
    url = 'https://api.anthropic.com/v1/messages'
    headers = {
        'Content-Type': 'application/json',
        'x-api-key': api_key,
        'anthropic-version': '2023-06-01'
    }
    data = {
        'model': model,
        'max_tokens': 500,
        'messages': [
            {'role': 'user', 'content': f'You are a professional LinkedIn content writer. Create an engaging, professional post about: {prompt}'}
        ]
    }

    with httpx.Client(timeout=30.0) as client:
        response = client.post(url, headers=headers, json=data)
        response.raise_for_status()
        result = response.json()
        return result['content'][0]['text']


def call_perplexity(model, api_key, prompt):
    """Call Perplexity API"""
    url = 'https://api.perplexity.ai/chat/completions'
    headers = {
        'Content-Type': 'application/json',
        'Authorization': f'Bearer {api_key}'
    }
    data = {
        'model': model,
        'messages': [
            {'role': 'system', 'content': 'You are a professional LinkedIn content writer. Create engaging, professional posts.'},
            {'role': 'user', 'content': prompt}
        ],
        'max_tokens': 500
    }

    with httpx.Client(timeout=30.0) as client:
        response = client.post(url, headers=headers, json=data)
        response.raise_for_status()
        result = response.json()
        return result['choices'][0]['message']['content']


def call_gemini(model, api_key, prompt):
    """Call Google Gemini API"""
    url = f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}'
    headers = {
        'Content-Type': 'application/json'
    }
    data = {
        'contents': [{
            'parts': [{
                'text': f'You are a professional LinkedIn content writer. Create an engaging, professional post about: {prompt}'
            }]
        }],
        'generationConfig': {
            'maxOutputTokens': 500
        }
    }

    with httpx.Client(timeout=30.0) as client:
        response = client.post(url, headers=headers, json=data)
        response.raise_for_status()
        result = response.json()
        return result['candidates'][0]['content']['parts'][0]['text']

