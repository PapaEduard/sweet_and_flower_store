import json
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.db import IntegrityError, transaction
from django.http import JsonResponse
from django.middleware.csrf import get_token
from django.views.decorators.http import require_GET, require_POST

PRODUCTS = [
    {
        "id": 1,
        "name": "Napoleon cake",
        "price": 100
    },
    {
        "id": 2,
        "name": "Roses",
        "price": 30
    },
    {
        "id": 3,
        "name": "Chocolates",
        "price": 25
    },
    {
        "id": 4,
        "name": "flowers",
        "price": 15
    },
    {
        "id": 5,
        "name": "Unique bouquets",
        "price": 20
    },
    {
        "id": 6,
        "name": "Macarons",
        "price": 10
    },
    {
        "id": 7,
        "name": "Lavender",
        "price": 18
    },
    {
        "id": 8,
        "name": "Cheesecake",
        "price": 40
    },
    {
        "id": 9,
        "name": "Orchids",
        "price": 50
    },
    {
        "id": 10,
        "name": "Fruit basket",
        "price": 60
    },
    {
        "id": 11,
        "name": "Truffles",
        "price": 22
    },
    {
        "id": 12,
        "name": "Tulips",
        "price": 35
    },
    {
        "id": 13,
        "name": "Cupcakes",
        "price": 12
    },
    {
        "id": 14,
        "name": "Sunflowers",
        "price": 27
    },
    {
        "id": 15,
        "name": "Eclairs",
        "price": 15
    }
]

@require_GET
def products(request):
    return JsonResponse(PRODUCTS, safe=False)

@require_GET
def csrf(request):
    return JsonResponse({'csrfToken': get_token(request)})

@require_POST
def register(request):
    try:
        data = json.loads(request.body)
        username = data['username'].strip()
        email = data['email'].strip()
        password = data['password']
        if not all(isinstance(v, str) for v in (username, email, password)):
            raise ValueError()
    except (ValueError, KeyError, TypeError, AttributeError):
        return JsonResponse({'error': 'Invalid registration data.'}, status=400)
    User = get_user_model()
    user = User(username=username, email=email)
    try:
        validate_email(email)
        user.full_clean(exclude=['password'], validate_unique=False)
        validate_password(password, user)
        with transaction.atomic():
            User.objects.create_user(username=username, email=email, password=password)
    except ValidationError as exc:
        return JsonResponse({'error': ' '.join(exc.messages)}, status=400)
    except IntegrityError:
        return JsonResponse({'error': 'Username already exists.'}, status=409)
    return JsonResponse({'message': 'Registration successful.'}, status=201)
