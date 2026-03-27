# SocialNetwork
SocialNetwork is a React-based project developed as part of an elective course in JavaScript/React. The goal of the project was to build a simple social platform while working with core React concepts such as components, state management, and user interaction.

![React](https://img.shields.io/badge/React-18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![CSS](https://img.shields.io/badge/CSS-3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

# Features
- **Global Feed:** Browse and discover posts from all users in real-time.
- **User Authentication:** Secure login and registration using JWT (JSON Web Tokens).
- **Post Management:** Create and delete your own posts.
- **Interactions:** Like and comment on posts to engage with other users.
- **Protected Routes:** Automatic redirection to login for unauthenticated users attempting to access the feed or profile.
- **Responsive Design:** Optimized for both desktop and mobile viewing.

# Architecture Overview

User → React Frontend → REST API → Database

- **Component-Based UI:** Built with reusable functional components.
- **State Management:** Managed via `AuthContext` for user sessions and React hooks (`useState`, `useEffect`) for local data.
- **Authentication:** JWT stored in `localStorage` for persistent sessions.
- **API Layer:** Centralized service module for handling `fetch` requests to the backend.

# Getting Started


# 1. Clone the second repository
git clone https://github.com/Jeppe-Knudsen/SocialNetwork.git
# Open the folder in your code editor

# 2. Install dependencies
# Open a terminal in the project folder and run:
npm install

# 3. Run the project
# Start the development server:
npm start
# Then open your browser at the address shown (usually http://localhost:3000)
