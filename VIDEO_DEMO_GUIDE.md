# 5–10 minute video
1. Start XAMPP MySQL, then show `npm run start:dev` (only proceed if no errors).
2. Postman: Login admin, show accessToken (avoid revealing password). Explain JWT.
3. Create categories, List/Read categories, Update categories (change categoryName), Delete categories. Show actual status codes.
4. Open src/controllers.ts (IssueCategoryController), src/resource.service.ts (create/save), src/entities.ts (IssueCategory). Explain Postman -> controller -> service -> repository -> MySQL -> response.
5. Send Protected route without token, show 401.
6. phpMyAdmin: open teleassist_final, categories. Show deleted row absent; optionally create another category and refresh to show matching row.
7. Upload video, test share link. Export actual database in phpMyAdmin and add real GitHub/video links and screenshots to documentation.
