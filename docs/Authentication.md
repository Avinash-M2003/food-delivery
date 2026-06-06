# Authentication Workflows

The platform supports:
1. **Email + Password**
2. **Phone + Password**
3. **OTP Logins** (SMS/Email OTP verifications)

## Lifecycle Flow: Signup Onboarding

1. User registers via Name, Email, and Phone.
2. System generates an OTP, sends it to the target, and registers a temporary random password.
3. User verifies the OTP.
4. User logs in with temporary password.
5. System forces a password change upon the first successful session verification.
