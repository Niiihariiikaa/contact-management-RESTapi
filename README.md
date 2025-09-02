
---

# Contact Management REST API

A **backend-only REST API** built with **Node.js, Express, and MongoDB** that provides secure user authentication and full CRUD operations for managing contacts. The project demonstrates best practices for structuring APIs, handling authentication with **JWT**, hashing passwords with **bcryptjs**, and protecting routes with middleware.

---

# THIS PROJECT COVERS :

<img width="1892" height="1041" alt="Screenshot 2025-09-02 214019" src="https://github.com/user-attachments/assets/aa646a6a-1297-4c54-8a2f-efb96cb754fb" />
<img width="1919" height="1079" alt="Screenshot 2025-09-02 214045" src="https://github.com/user-attachments/assets/c3ddd51c-ba6e-40cf-817a-04ed7ad161c7" />


##  Features

* User Registration & Login with JWT Authentication
* Secure Password Hashing using **bcryptjs**
* Full CRUD Operations for Contacts (Create, Read, Update, Delete)
* Protected Routes accessible only by authenticated users
* Middleware for error handling and token validation
* MongoDB & Mongoose for database management

---

##  Tech Stack

* **Node.js** – JavaScript runtime
* **Express.js** – Web framework
* **MongoDB** – NoSQL database
* **Mongoose** – ODM for MongoDB
* **JWT (jsonwebtoken)** – Authentication
* **bcryptjs** – Password hashing

---

## 📂 Project Structure

```
├── controllers/        # Route controllers (business logic)
│   └── userController.js
│   └── contactController.js
├── middleware/         # Custom middlewares
│   └── errorHandler.js
│   └── validateTokenHandler.js
├── models/             # Mongoose models
│   └── userModel.js
│   └── contactModel.js
├── routes/             # API routes
│   └── userRoutes.js
│   └── contactRoutes.js
├── server.js           # Entry point of the application
├── .env                # Environment variables
└── package.json
```



## 📌 API Endpoints

### **Auth Routes**

| Method | Endpoint              | Description                | Access  |
| ------ | --------------------- | -------------------------- | ------- |
| POST   | `/api/users/register` | Register a new user        | Public  |
| POST   | `/api/users/login`    | Login and get JWT token    | Public  |
| GET    | `/api/users/current`  | Get current logged-in user | Private |

### **Contact Routes**

| Method | Endpoint            | Description              | Access  |
| ------ | ------------------- | ------------------------ | ------- |
| GET    | `/api/contacts`     | Get all contacts         | Private |
| POST   | `/api/contacts`     | Create new contact       | Private |
| GET    | `/api/contacts/:id` | Get single contact by ID | Private |
| PUT    | `/api/contacts/:id` | Update contact by ID     | Private |
| DELETE | `/api/contacts/:id` | Delete contact by ID     | Private |

---

##  Authentication

* Uses **JWT** for authentication.
* After login, include the token in the header for protected routes:

```http
Authorization: Bearer <your_jwt_token>
```

---

##  Testing

You can test the API using:

* **Thunder Client** (VS Code extension)
* **Postman**

---
