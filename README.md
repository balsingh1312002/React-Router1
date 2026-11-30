React Router Navigation Website

A simple React web application built using React Router DOM and RouterProvider to implement client-side routing. The application consists of multiple pages with a shared layout and navigation bar, allowing users to navigate seamlessly between different sections of the website.

🚀 Features
Home Page – The main landing page of the application.
About Page – Provides information about the website.
Services Page – Displays the services offered.
Contact Page – Provides contact-related information.
Welcome Page – Uses dynamic routing to display a personalized welcome message based on the username.
Error Page – Handles invalid or undefined routes.
Shared Layout – Uses a common Template component for consistent navigation across pages.
Nested Routing – Implements nested routes using React Router DOM.
🛠️ Technologies Used
React.js
JavaScript (ES6+)
React Router DOM
HTML5
CSS3
📂 Project Structure
text
src/
│
├── component/
│   ├── About.jsx
│   ├── Welcome.jsx
│   ├── Contact.jsx
│   ├── Home.jsx
│   ├── Services.jsx
│   ├── Error.jsx
│   └── Template.jsx
│
├── App.jsx
└── main.jsx

⚙️ Installation and Setup

Follow these steps to run the project locally.

1. Clone the repository

bash
git clone <your-repository-url>


2. Navigate to the project directory

bash
cd <project-folder>


3. Install dependencies

bash
npm install


4. Install React Router DOM

bash
npm install react-router-dom


5. Start the development server

bash
npm run dev


Open the local URL displayed in your terminal to view the application.

🌐 Application Routes
Route	Description
/	Home Page
/About	About Page
/Services	Services Page
/Contact	Contact Page
/Welcome/:userName	Dynamic Welcome Page
Other routes	Error Page
📚 Concepts Learned
Creating browser routers using createBrowserRouter().
Rendering routes using RouterProvider.
Implementing nested routes.
Using dynamic route parameters (:userName).
Creating reusable layout components.
Handling undefined routes with an error component.
Organizing a React application into reusable components.
🎯 Project Purpose

The main purpose of this project is to understand and practice React Router DOM, including nested routing, dynamic routing, shared layouts, and navigation between multiple pages in a React application.

👨‍💻 Author

Created as a learning project to explore React.js routing concepts.
