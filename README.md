# Angular 21 Authentication Frontend

## Project Description

This project is a modern authentication frontend developed using Angular 21. It integrates with a Node.js, Express, TypeScript, and MySQL backend to provide user registration, email verification, secure login, password recovery, and protected dashboard functionality.

The project demonstrates the practical application of Integrative Programming by connecting frontend, backend, database, and email services into a functional full-stack web application.

## Features

- User registration with form validation
- Email verification through Brevo
- JWT-based authentication
- Login and logout functionality
- Forgot password and password reset
- Password reset token expiration and invalidation
- Prevention of current password reuse during password reset
- Protected dashboard
- Authentication and guest route guards
- Automatic JWT attachment through HTTP interceptors
- Centralized HTTP error handling
- Reactive forms
- Angular Signals for state management
- Lazy-loaded routes
- Responsive and consistent user interface

## Technology Stack

| Technology | Purpose |
|---|---|
| Angular 21 | Frontend framework |
| TypeScript | Type-safe programming |
| RxJS | Asynchronous operations |
| Angular Signals | State management |
| Angular Router | Navigation and route protection |
| Reactive Forms | Form handling and validation |
| Node.js and Express | Backend API |
| MySQL and TypeORM | Database management |
| JWT | Authentication |
| Brevo | Email delivery |

## Setup Instructions

### Prerequisites

- Node.js compatible with Angular 21
- npm
- Angular CLI
- MySQL database
- Configured professional-boilerplate backend
- Visual Studio Code

### 1. Install Dependencies

Inside the frontend project directory, run:

`npm install`

### 2. Configure Environment Variables

Open `src/environments/environment.ts` and configure the following:

```typescript
export const environment = {
    production: false,
    apiUrl: 'http://localhost:3000/api',
    frontendUrl: 'http://localhost:4200',
};
```

### 3. Start the Backend

Inside the professional-boilerplate directory, run:

`npm run dev`

The backend runs at http://localhost:3000.

### 4. Start the Frontend

Inside the auth-frontend directory, run:

`ng serve`

Open http://localhost:4200 in your browser.

## Application Routes

| Route | Description |
|---|---|
| `/auth/login` | User login |
| `/auth/register` | Account registration |
| `/auth/verify-email` | Email verification |
| `/auth/forgot-password` | Request password reset |
| `/auth/reset-password` | Reset account password |
| `/dashboard` | Protected user dashboard |

## Screenshots

### Login Page

![Login Page](screenshots/login.png)

### Registration Page

![Registration Page](screenshots/register.png)

### Email Verification Page

![Email Verification](screenshots/verify-email.png)

### Forgot Password Page

![Forgot Password](screenshots/forgot-password.png)

### Reset Password Page

![Reset Password](screenshots/reset-password.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

## Reflection Questions

### 1. What are the three main modern Angular features you used in this project? How do they improve the developer experience?

The three main features I used were Standalone Components, Signals, and Built-in Control Flow. Standalone Components simplify component management without requiring NgModules. Signals make state management easier, while Built-in Control Flow makes HTML templates cleaner and more readable.

### 2. Explain the difference between Signals and RxJS. When would you use each?

Signals are useful for managing reactive application states, such as user information and loading status. RxJS is useful for handling asynchronous operations, such as HTTP requests. I used Signals for authentication state and RxJS for communication with the backend API.

### 3. Why is it important to have both an auth interceptor and an error interceptor?

The auth interceptor automatically attaches JWT tokens to authenticated API requests. The error interceptor provides centralized handling of HTTP errors. Together, they reduce repetitive code and improve authentication management.

### 4. How do route guards improve security and user experience?

Route guards prevent unauthorized users from navigating to protected pages. They also redirect authenticated users away from guest-only pages. This improves navigation and user experience, while the backend remains responsible for enforcing actual access control.

### 5. What is lazy loading and why is it important for performance?

Lazy loading loads components only when their routes are accessed. It reduces the initial application bundle size and improves application loading performance.

### 6. Explain the "single source of truth" principle in the context of your AuthService.

The AuthService acts as the central location for managing authentication data, including the current user, JWT token, loading state, and errors. This ensures that different components use consistent authentication information.

### 7. What challenges did you face when connecting the Angular frontend to the Node.js backend? How did you solve them?

I encountered TypeScript configuration errors, incorrect component routing, password reset redirects, and missing user information on the dashboard. I solved these issues by correcting configuration files, updating route definitions, matching frontend and backend responses, and testing each authentication feature individually.

### 8. If you had to add a new feature, such as user profile editing, how would you approach it using the patterns you learned?

I would create a standalone profile component with reactive forms, add the necessary API methods to a service, and configure a protected route. I would also implement backend validation and use the existing interceptors for authentication and error handling.

### 9. What security considerations did you implement in the frontend?

I implemented JWT token management, protected routes, form validation, and centralized error handling. Angular's template escaping also helps reduce XSS risks. Tokens are removed during logout. Since localStorage can be accessed by injected scripts, stronger XSS protection and secure token storage would be important improvements for production.

### 10. How does this Angular frontend demonstrate the "Integrative Programming" concepts from this course?

This project demonstrates Integrative Programming by connecting Angular, Node.js, Express, MySQL, JWT authentication, and Brevo email services. These technologies work together to provide a complete authentication system and demonstrate how different software components communicate within a full-stack application.

## Conclusion

This project demonstrates my understanding of modern frontend development, backend integration, authentication, database management, and application security. It also provides a foundation for building and deploying more advanced full-stack web applications.

## Author

Developed as part of the Integrative Programming and Technologies course.