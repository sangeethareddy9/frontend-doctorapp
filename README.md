# Doctor Management System

A React-based Doctor Management System that allows users to view, add, update, search, filter, and delete doctor records. The application uses React Router for navigation and Axios for API communication.

## Features

- View doctors list
- Add new doctors
- Update doctor details
- Delete doctors
- Search doctors by name
- Filter doctors by specialization
- View doctor details page
- Protected route for Add Doctor page
- Responsive and user-friendly UI
- Weather component using OpenWeather API

## Technologies Used

- React.js
- React Router DOM
- Axios
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite

## Project Structure

```text
src
│
├── components
│   ├── Adddoctor.jsx
│   ├── Doctorcard.jsx
│   ├── Doctordetails.jsx
│   ├── Footer.jsx
│   ├── Home.jsx
│   ├── Navbar.jsx
│   ├── Section.jsx
│   ├── Weather.jsx
│   └── styles.css
│
├── App.jsx
├── main.jsx
├── index.css
└── App.css
```

## Installation

### Clone the Repository

```bash
git clone https://github.com/sangeethareddy9/frontend-doctorapp.git
```

### Navigate to Project Folder

```bash
cd frontend-doctorapp
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

## API Endpoints

### Get Doctors

```http
GET https://doc-back.onrender.com/doctors
```

### Add Doctor

```http
POST https://doc-back.onrender.com/doctors
```

### Update Doctor

```http
PUT https://doc-back.onrender.com/doctors/:id
```

### Delete Doctor

```http
DELETE https://doc-back.onrender.com/doctors/:id
```

## Sample Doctors

| Name | Gender | Specialization |
|--------|----------|---------------|
| Sangeetha | Female | Heart |
| Vidhya | Female | Bones |
| Deekshith | Male | Muscles |
| Varshini | Female | Heart |
| Ravi | Male | Bones |

## Learning Outcomes

Through this project, I learned:

- React Components
- React Hooks (useState, useEffect)
- React Router
- API Integration using Axios
- CRUD Operations
- Conditional Rendering
- Form Handling
- State Management
- Responsive UI Design

## Future Enhancements

- Authentication System
- JWT Login
- Admin Dashboard
- Doctor Appointment Booking
- Dark Mode
- Advanced Search Filters

## Author

**Sangeetha Reddy**

GitHub: https://github.com/sangeethareddy9
