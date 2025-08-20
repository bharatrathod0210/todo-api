# Todo List RESTful API

A comprehensive RESTful API for managing todo items with user authentication, built with Node.js, Express.js, and MongoDB.

## Features

- **User Authentication**: JWT-based authentication with registration, login, and logout
- **Todo Management**: Full CRUD operations for todo items
- **User Authorization**: Users can only access their own todos
- **Data Validation**: Comprehensive input validation and sanitization
- **Error Handling**: Centralized error handling with meaningful error messages
- **Request Logging**: Middleware for logging all incoming requests
- **Pagination**: Support for paginated todo lists
- **Filtering**: Filter todos by status and priority
- **Statistics**: Get todo completion statistics

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator
- **Password Hashing**: bcryptjs
- **Environment Variables**: dotenv

## Project Structure

\`\`\`
todo-api/
├── controllers/
│   ├── authController.js      # Authentication logic
│   └── todoController.js      # Todo CRUD operations
├── middleware/
│   ├── auth.js               # JWT authentication middleware
│   ├── errorHandler.js       # Global error handling
│   ├── requestLogger.js      # Request logging middleware
│   └── validation.js         # Input validation rules
├── models/
│   ├── User.js              # User schema and model
│   └── Todo.js              # Todo schema and model
├── routes/
│   ├── authRoutes.js        # Authentication routes
│   └── todoRoutes.js        # Todo routes
├── .env                     # Environment variables
├── server.js               # Main server file
├── package.json           # Dependencies and scripts
└── README.md             # Project documentation
\`\`\`

## Installation and Setup

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd todo-api
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   \`\`\`env
   MONGODB_URI=mongodb://localhost:27017/todoapp
   JWT_SECRET=your_super_secret_jwt_key_here
   PORT=5000
   NODE_ENV=development
   \`\`\`

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Run the application**
   \`\`\`bash
   # Development mode with nodemon
   npm run dev
   
   # Production mode
   npm start
   \`\`\`

## API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/profile` | Get user profile | Yes |
| POST | `/api/auth/logout` | Logout user | Yes |

### Todo Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/todos` | Create new todo | Yes |
| GET | `/api/todos` | Get all user todos | Yes |
| GET | `/api/todos/:id` | Get specific todo | Yes |
| PUT | `/api/todos/:id` | Update specific todo | Yes |
| DELETE | `/api/todos/:id` | Delete specific todo | Yes |
| GET | `/api/todos/stats` | Get todo statistics | Yes |

## API Usage Examples

### 1. User Registration
\`\`\`bash
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
\`\`\`

### 2. User Login
\`\`\`bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}
\`\`\`

### 3. Create Todo
\`\`\`bash
POST /api/todos
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive README and API docs",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59.000Z"
}
\`\`\`

### 4. Get All Todos (with filtering and pagination)
\`\`\`bash
GET /api/todos?status=incomplete&priority=high&page=1&limit=10
Authorization: Bearer <your-jwt-token>
\`\`\`

### 5. Update Todo
\`\`\`bash
PUT /api/todos/:id
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "status": "completed",
  "description": "Updated description"
}
\`\`\`

### 6. Delete Todo
\`\`\`bash
DELETE /api/todos/:id
Authorization: Bearer <your-jwt-token>
\`\`\`

## Response Format

All API responses follow this consistent format:

\`\`\`json
{
  "success": true/false,
  "message": "Descriptive message",
  "data": {
    // Response data here
  },
  "errors": [
    // Validation errors (if any)
  ]
}
\`\`\`

## Authentication

This API uses JWT (JSON Web Tokens) for authentication. After successful login or registration, you'll receive a token that must be included in the Authorization header for protected routes:

\`\`\`
Authorization: Bearer <your-jwt-token>
\`\`\`

## Data Models

### User Model
\`\`\`javascript
{
  username: String (required, unique, 3-30 chars),
  email: String (required, unique, valid email),
  password: String (required, min 6 chars, hashed),
  createdAt: Date,
  updatedAt: Date
}
\`\`\`

### Todo Model
\`\`\`javascript
{
  title: String (required, max 100 chars),
  description: String (optional, max 500 chars),
  status: String (enum: ['incomplete', 'completed']),
  priority: String (enum: ['low', 'medium', 'high']),
  dueDate: Date (optional),
  userId: ObjectId (required, ref to User),
  createdAt: Date,
  updatedAt: Date,
  completedAt: Date
}
\`\`\`

## Error Handling

The API includes comprehensive error handling for:
- Validation errors
- Authentication errors
- Authorization errors
- Database errors
- Server errors

## Testing the API

You can test the API using tools like:
- **Postman**: Import the endpoints and test manually
- **cURL**: Use command line to test endpoints
- **Thunder Client**: VS Code extension for API testing

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Input validation and sanitization
- CORS enabled
- Error message sanitization
- User data isolation (users can only access their own todos)

## Development Notes

- The API follows RESTful conventions
- Uses MVC (Model-View-Controller) architecture
- Implements proper error handling and logging
- Includes input validation for all endpoints
- Supports pagination and filtering for better performance
- Uses MongoDB indexes for optimized queries

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
