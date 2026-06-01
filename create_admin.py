"""
Debug script - checks auth setup and shows actual login error.
Path: /home/ylukqvtehz46/public_html/healthvadi.com/backend/create_admin.py
"""
import os
import sys
import traceback

PROJECT_DIR = '/home/ylukqvtehz46/public_html/healthvadi.com/backend'
SETTINGS_MODULE = 'heathvadi_project.settings'

sys.path.insert(0, PROJECT_DIR)
os.chdir(PROJECT_DIR)
os.environ['DJANGO_SETTINGS_MODULE'] = SETTINGS_MODULE

import django
django.setup()

from django.conf import settings

print("=== INSTALLED_APPS ===")
for app in settings.INSTALLED_APPS:
    print(" ", app)

print("\n=== AUTH BACKENDS ===")
for b in getattr(settings, 'AUTHENTICATION_BACKENDS', ['django.contrib.auth.backends.ModelBackend']):
    print(" ", b)

print("\n=== REST FRAMEWORK settings ===")
rf = getattr(settings, 'REST_FRAMEWORK', {})
print(" DEFAULT_AUTHENTICATION_CLASSES:", rf.get('DEFAULT_AUTHENTICATION_CLASSES', 'not set'))

print("\n=== Try login ===")
try:
    from django.contrib.auth import authenticate, get_user_model
    User = get_user_model()
    print("  Total users:", User.objects.count())

    user = authenticate(username='admin', password='HealthVadi@2026')
    if user:
        print("  authenticate() success:", user.username)
    else:
        print("  authenticate() returned None - wrong password or user inactive")

    # Try creating a token manually
    try:
        from rest_framework.authtoken.models import Token
        token, created = Token.objects.get_or_create(user=user)
        print("  Token:", token.key, "(created:", created, ")")
    except Exception as e:
        print("  Token error:", e)
        traceback.print_exc()

except Exception as e:
    print("  Error:", e)
    traceback.print_exc()


from django.contrib.auth import get_user_model

User = get_user_model()

# ── CHANGE THESE ──────────────────────────────────────
ADMIN_USERNAME = 'admin'
ADMIN_PASSWORD = 'HealthVadi@2026'
ADMIN_EMAIL    = 'admin@healthvadi.com'
# ──────────────────────────────────────────────────────

if User.objects.filter(username=ADMIN_USERNAME).exists():
    user = User.objects.get(username=ADMIN_USERNAME)
    user.set_password(ADMIN_PASSWORD)
    user.is_staff = True
    user.is_superuser = True
    user.save()
    print(f"Updated existing user '{ADMIN_USERNAME}' with new password.")
else:
    User.objects.create_superuser(
        username=ADMIN_USERNAME,
        password=ADMIN_PASSWORD,
        email=ADMIN_EMAIL,
    )
    print(f"Superuser '{ADMIN_USERNAME}' created successfully.")

print("Done. You can now log in at /admin-login")
