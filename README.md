# TELEASSIST – backend prototype
## Windows / XAMPP
1. Start MySQL in XAMPP. Open phpMyAdmin and import `teleassist_db.sql` (new database, original untouched).
2. Open this folder in VS Code. In PowerShell run `Copy-Item .env.example .env`.
3. Edit .env: DB_PORT=3307 (or 3306 if XAMPP uses that), JWT_SECRET= a private random string at least 32 characters, ADMIN_PASSWORD= a private demo password at least 8 characters.
4. Run `npm install`, then `npm run build`, then `npm run start:dev`.
5. Import the Postman JSON. Set collection variables adminPassword and demoPassword (8+ characters), then run Health and Login admin. Login stores token automatically. Use category CRUD for the video.
6. Run collection requests in order on a fresh database; reruns may encounter duplicate emails. For category-only demo, run Create, List, Read, Update, Delete categories. Change categoryName in Update to show a visible change.
## Design
NestJS controllers -> ResourceService -> TypeORM repositories -> MySQL. Five Lab 4 entities. JWT expires in 15 minutes. Customer registration is public; employee creation admin only. Customer tickets are scoped to owner, technician tickets to assignment. Admin manages all. Notifications are records only, no actual SMS/email sending. Login lockout is in-memory and resets on restart. Local HTTP only; production needs TLS and persistent rate limiting. No frontend integration included. Original Express project is not migrated; use fresh database.
## Verification
Dependencies could not be installed in the generation environment (network unavailable). Build and API tests must be performed locally. Lab 5 images unavailable; endpoint names are proposed from Lab 4/6. Do not claim tests passed until verified.

## System Overview

TELEASSIST is a telecommunications service issue reporting and ticket tracking system. It manages customers, employees, issue categories, service tickets, and notifications.

## Technologies Used

- NestJS
- TypeORM
- MariaDB
- HTML, CSS, and JavaScript
- JWT Authentication
- Postman

## API Testing

The system provides REST API endpoints for managing records, authentication, and service ticket tracking. Protected endpoints require a valid JWT token.
