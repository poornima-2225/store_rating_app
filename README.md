Store Rating App

A full-stack Store Rating Application that allows users to rate and review stores, while admins can manage and monitor store ratings. This project demonstrates user authentication, role-based access, and a responsive interface for seamless user interaction.

📌 Features

User Authentication: Sign up, login, and logout functionality.

Role-Based Access: Separate dashboards and functionalities for users and admins.

Store Rating: Users can rate stores on a scale and leave reviews.

Admin Management: Admins can view all ratings, approve or remove inappropriate reviews, and manage stores.

Responsive Design: Works seamlessly across desktop and mobile devices.

Real-Time Updates: Ratings and reviews update dynamically without page reloads.

💻 Tech Stack

Frontend: HTML, CSS, JavaScript

Backend: Node.js, Express.js

Database: MySQL

Development Tools: Nodemon for automatic server restart, dotenv for environment management

Optional: Axios for API calls

📝 Project Structure
store-rating-app/
├─ backend/             # Backend code (Node.js, Express)
│  ├─ config/           # Database configuration
│  ├─ controllers/      # Request handlers
│  ├─ routes/           # API routes
│  ├─ models/           # Database models
│  └─ server.js         # Main server file
├─ frontend/            # Frontend code (HTML, CSS, JS)
│  └─ index.html
└─ README.md

🚀 How to Run Locally

Clone the repository:

git clone <your-repo-url>
cd store-rating-app/backend


Install backend dependencies:

npm install


Set up your .env file:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=store_rating_db
PORT=5000


Run the server with Nodemon:

npm run dev


Open frontend/index.html in your browser to use the app.

🎥 Video Solution

https://drive.google.com/file/d/1Kc6vnB1umezNwH5FcdI9eqfmTEZOCw9w/view?usp=sharing

The video demonstrates:

User registration and login

Rating a store and submitting reviews

Admin reviewing and managing ratings

Dynamic updates and role-based access
