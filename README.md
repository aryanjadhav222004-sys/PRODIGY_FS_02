# PRODIGY_FS_02 - Employee Management System

A secure, full-stack web application for managing employee records with CRUD operations, authentication, and role-based access control.

## 📋 Project Features

- **Authentication**: JWT-based authentication with secure password hashing (bcryptjs)
- **CRUD Operations**: Create, Read, Update, Delete employee records
- **Dashboard**: Real-time statistics and employee overview
- **Search & Filter**: Advanced search with department and status filtering
- **Responsive Design**: Mobile-friendly UI built with Tailwind CSS
- **Form Validation**: Client-side validation with Zod and server-side validation
- **Security**: CORS, Helmet, input validation, and JWT protection
- **Database**: MySQL with Sequelize ORM for data persistence

## 🛠️ Tech Stack

### Frontend
- **React 18.2** (Vite)
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **React Toastify** - Toast notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL 8.0** - Relational database
- **Sequelize ORM** - Database ORM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
PRODIGY_FS_02/
├── client/                      # React Frontend
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/              # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Employees.jsx
│   │   │   ├── AddEmployee.jsx
│   │   │   └── EditEmployee.jsx
│   │   ├── services/           # API calls
│   │   │   └── api.js
│   │   ├── context/            # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── styles/             # CSS files
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env
│
├── server/                      # Node.js Backend
│   ├── config/
│   │   └── db.js              # Database configuration
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   └── employeeController.js # Employee CRUD logic
│   ├── middleware/
│   │   └── auth.js            # JWT verification
│   ├── models/
│   │   ├── User.js            # User model
│   │   └── Employee.js        # Employee model
│   ├── routes/
│   │   ├── authRoutes.js      # Auth endpoints
│   │   └── employeeRoutes.js  # Employee endpoints
│   ├── utils/
│   │   └── validators.js      # Validation functions
│   ├── server.js              # Express app setup
│   ├── package.json
│   └── .env
│
├── database/
│   └── employee_management.sql # Database schema
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MySQL 8.0 or higher
- npm or yarn

### Backend Setup

1. **Navigate to server directory**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables** (`.env` file already created)
   ```
   PORT=5000
   DB_NAME=employee_management
   DB_USER=root
   DB_PASSWORD=password
   DB_HOST=localhost
   DB_PORT=3306
   JWT_SECRET=your_jwt_secret_key_change_this_in_production
   NODE_ENV=development
   ```

4. **Setup Database**
   - Open MySQL and run the SQL script:
   ```bash
   mysql -u root -p < ../database/employee_management.sql
   ```

5. **Start the server**
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables** (`.env` file already created)
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Client will run on `http://localhost:3000`

## 🔐 Demo Credentials

After running the SQL script, use these credentials to login:
- **Email**: admin@test.com
- **Password**: password123

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Employees (Protected Routes)
- `GET /api/employees` - Get all employees (with search & filter)
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee
- `GET /api/employees/stats` - Get dashboard statistics

## 🎨 Color Palette

- **Primary**: #2563EB (Blue)
- **Sidebar**: #1E293B (Dark Slate)
- **Accent**: #06B6D4 (Cyan)
- **Success**: #22C55E (Green)
- **Danger**: #EF4444 (Red)
- **Background**: #F8FAFC (Light Gray)

## 🔒 Security Features

1. **Password Security**: Passwords hashed with bcryptjs (10 rounds)
2. **JWT Authentication**: Secure token-based authentication
3. **CORS**: Protected against cross-origin attacks
4. **Helmet**: Security headers implementation
5. **Input Validation**: Both client and server-side validation
6. **Protected Routes**: Unauthorized access prevention
7. **Email Uniqueness**: Duplicate email prevention

## 📝 Form Validation

### Login & Registration
- Email: Valid email format
- Password: Minimum 6 characters
- Confirm Password: Must match password field

### Employee Form
- First Name & Last Name: 2-50 characters
- Email: Valid email format (unique)
- Phone: 10-15 digits
- Department: Required selection
- Position: Required field
- Join Date: Required date
- Salary: Optional decimal value
- Status: Active/Inactive/On Leave

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📦 Building for Production

### Frontend
```bash
cd client
npm run build
```

### Backend
Ensure environment variables are set for production:
```
JWT_SECRET=your_strong_secret_key
NODE_ENV=production
```

## 🐛 Troubleshooting

1. **Database Connection Error**
   - Verify MySQL is running
   - Check database credentials in `.env`
   - Ensure database is created

2. **Port Already in Use**
   - Change PORT in server `.env`
   - Change port in vite.config.js for frontend

3. **CORS Errors**
   - Verify API_URL in client `.env`
   - Check CORS configuration in server.js

4. **Authentication Issues**
   - Clear browser localStorage
   - Check JWT_SECRET is set
   - Verify token is being sent with requests

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 👨‍💻 Contributing

Contributions are welcome! Please feel free to submit pull requests.

## 📞 Support

For issues or questions, please create an issue in the repository.

---

**Happy Coding! 🎉**
