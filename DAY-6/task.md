JavaScript Fetch API – Practical Task
Task: Develop a User Management Dashboard using DummyJSON API

Objective
Create a dynamic User Management Dashboard by fetching user details from the DummyJSON API using JavaScript Fetch API. Display the retrieved data in a professional webpage using DOM manipulation.

API URL: https://dummyjson.com/users

Requirements
1. Fetch API Data

Use JavaScript fetch() to retrieve user details.
Use async and await to handle API requests.
Convert the API response into JSON using response.json().
Retrieve the users array from the API response.
Display all users dynamically on the webpage.
2. User Details Display

Display the following information for every user:

User ID
Profile Image
First Name
Last Name
Age
Gender
Email
Phone Number
Address
Company Name
Use cards or a table to display user information.

3. DOM Manipulation

Create HTML elements dynamically using document.createElement().
Display API data using innerHTML or textContent.
Display profile images dynamically.
Append user cards to the main container.
Clear existing content before displaying new results.
4. Search Functionality

Add a search input field.
Search users by first name.
Search users by last name.
Display matching users dynamically.
Display an appropriate message when no users are found.
5. Filter Functionality

Add filters for:

Gender (Male / Female)
Age (Above 30 / Below 30)
Company Department
6. Sorting Functionality

Implement sorting options:

Sort users by First Name (A–Z).
Sort users by First Name (Z–A).
Sort users by Age (Ascending).
Sort users by Age (Descending).
7. Pagination

Display 10 users per page.
Add Previous and Next buttons.
Display the current page number.
Update user cards whenever the page changes.
Use API pagination parameters:

https://dummyjson.com/users?limit=10&skip=0
8. Error Handling

Display a loading message while fetching data.
Handle API errors using try...catch.
Handle unsuccessful HTTP responses.
Display an error message if the API is unavailable.
Additional Instructions
Use HTML, CSS and Vanilla JavaScript only.
Use external JavaScript (script.js).
Use external CSS (style.css).
Do not use React, Angular, Bootstrap or other frameworks.
Use fetch() for API integration.
Use DOM selectors and DOM manipulation.
Use addEventListener() for event handling.
Make the webpage responsive.
Maintain a professional dashboard UI.
Ensure search, filtering, sorting and pagination work correctly.
Any Expected UI Design
| Management platform | Web App | :: Behance

Browse thousands of User Management Dashboard images for design inspiration | Dribbble

Constructor X For Figma Design System by Spline One on Dribbble

Bonus Tasks
Add a View Details button for every user.
On clicking View Details, display complete user information in a modal.
Add a Refresh button to fetch the latest API data.
Add a total users count.
Add a gender-wise user count.
Add a department-wise user count.
Project Structure
User-Management/
│
├── index.html
│
├── css/
│   └── style.css
│
└── js/
    └── script.js
Submission
Complete working User Management Dashboard.
API integration using Fetch API.
Search, filter and sorting functionality.
Pagination implementation.
Responsive UI.
GitHub repository link.
Task Completion: Fetch users from DummyJSON API and dynamically display them on the webpage. Search, filter, sort, paginate and view individual user details without refreshing the browser.

Reference: DummyJSON Users API — returns a users array along with pagination metadata.