Task: Develop a User Registration, Login and Home Page Application
Objective
Create a dynamic web application using JavaScript DOM manipulation, DOM events, Local Storage and Session Storage. The application must support user registration, login authentication and automatic navigation to the home page after successful login.

Requirements
1. Registration Page (register.html) Create a registration form with the following fields:

Full Name
Username
Email
Password
Confirm Password
Register Button
Functionalities:

Capture user details using DOM selectors.
Validate all input fields.
Check whether password and confirm password match.
Store registered user details in localStorage.
After successful registration, automatically navigate to login.html.
Display appropriate success and error messages.
2. Login Page (login.html)

Create a login form with:

Username
Password
Login Button
Functionalities:

Retrieve registered user details from localStorage.
Validate the entered username and password.
If credentials are valid, navigate to home.html.
If credentials are invalid, display an error message.
Prevent users from accessing the home page without successful login.
3. Home Page (home.html)

Display the following information:

Welcome message with the registered user's name.
Username and email.
Logout button.
Functionalities:

Retrieve logged-in user details from browser storage.
Display personalized welcome information.
If the user is not logged in, redirect to the login page.
When the user clicks Logout, clear the login session and redirect to the login page.
4. DOM Manipulation

Demonstrate the following DOM concepts:

DOM Methods
DOM Selectors
Changing HTML content using innerHTML and textContent.
Changing CSS styles dynamically.
Creating and removing HTML elements.
Reading input values.
Form validation.
5. DOM Events

Demonstrate all three event-handling approaches:

Attribute way – Inline HTML event handlers.
Property way – onclick, onchange, etc.
Event Listener way – addEventListener().
Use the following events:

Click Events
Keyboard Events
Mouse Events
Form Events
6. Browser Storage

Demonstrate the following Local Storage methods:

Method	Purpose
localStorage.setItem()	Store user registration details
localStorage.getItem()	Retrieve registered details
localStorage.removeItem()	Remove specific stored data
localStorage.clear()	Clear all local storage
Demonstrate the following Session Storage methods:

Method	Purpose
sessionStorage.setItem()	Store login session
sessionStorage.getItem()	Retrieve login session
sessionStorage.removeItem()	Remove login session
sessionStorage.clear()	Clear session storage
Application Workflow
Registration Page Enter user details

Local Storage Store registration details

Login Page Verify username and password

Session Storage Store login session

Home Page Display personalized welcome message

Logout Clear session and redirect to login

Additional Instructions
Use HTML, CSS and Vanilla JavaScript only.
Do not use React, Angular, Bootstrap or other frameworks.
Maintain separate HTML, CSS and JavaScript files.
Use proper DOM selectors and event handling.
Make the application responsive.
Display meaningful validation and error messages.
Use a professional UI design.
Prevent direct access to the home page without an active login session.
Use localStorage for registration details and sessionStorage for login status.
Important Security Note: This is a frontend learning exercise only. Storing passwords in Local Storage is not secure. For real applications, authentication must be handled by a backend with securely hashed passwords and server-side session or token validation.

Expected Project Structure
User-Authentication/
│
├── register.html
├── login.html
├── home.html
│
├── css/
│   └── style.css
│
└── js/
    ├── register.js
    ├── login.js
    └── home.js