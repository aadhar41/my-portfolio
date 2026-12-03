# Security Policy

## Supported versions

| Version | Supported |
| --- | --- |
| `v1.0.x` | Yes |
| `main` | Yes |

Older versions and unmaintained branches are not guaranteed to receive fixes.

## Reporting a vulnerability

Please report suspected vulnerabilities privately rather than opening a public issue.

- Preferred: open a [GitHub Security Advisory](https://github.com/aadhar41/my-portfolio/security/advisories/new).
- Alternative: email `aadhar41@gmail.com` with affected component, reproduction steps, impact, and available mitigations.

Please allow reasonable time for investigation and a fix before public disclosure. Do not access or modify data that is not yours, disrupt the service, or test against production systems without authorization.

## Security baseline

- Express responses use Helmet security headers.
- CORS accepts requests only from the origin configured by `CLIENT_ORIGIN`.
- Optional administrative routes use JWT authentication with HS256 signing.
- JWTs should be sent with the Bearer authentication scheme and kept confidential.
- MongoDB credentials and all application secrets remain in environment variables and are never committed.
- Variables prefixed with `VITE_*` are public and embedded in client builds; no secrets belong in them.
- Database access should use a MongoDB user limited to the `portfolio` database.
