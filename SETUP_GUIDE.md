# 🚀 PRODIGY_FS_02 Setup Guide

## Quick Start (5 minutes)

### Step 1: Database Setup
1. Open MySQL Workbench or MySQL Command Line
2. Execute the SQL script:
   ```bash
   mysql -u root -p < database/employee_management.sql
   ```
3. Verify database is created:
   ```sql
   USE employee_management;
   SELECT * FROM users;
   ```

### Step 2: Backend Setup
```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Verify .env file (should already exist)
cat .env

# Start the server
npm run dev
# Should see: "Server running on port 5000"
```

### Step 3: Frontend Setup (New Terminal)
```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Verify .env file (should already exist)
cat .env

# Start the development server
npm run dev
# Should see: "Local: http://localhost:3000"
```

### Step 4: Login
1. Open browser to `http://localhost:3000`
2. Use demo credentials:
   - **Email**: admin@test.com
   - **Password**: password123
3. You should see the Dashboard

## 📋 What Each Page Does

### Login Page
- Register new admin accounts
- Login with existing credentials
- JWT token management

### Dashboard
- View key statistics:
  - Total Employees
  - Active Employees
  - Department Count
  - On Leave Count
- Recent employees list
- Department overview

### Employees Page
- View all employees in table format
- Search by name or email
- Filter by department
- Filter by status
- Pagination (10 per page)
- Edit individual records
- Delete records

### Add Employee
- Form to create new employee
- Validation for all fields
- Auto-populated status (Active)
- Redirect to employees list on success

### Edit Employee
- Update existing employee details
- Pre-filled form with current data
- Same validation as add form
- Redirect on success

## 🔧 Common Issues & Solutions

### Issue: "Cannot connect to database"
**Solution:**
```bash
# Check if MySQL is running
# Windows: Services > MySQL
# Mac: System Preferences > MySQL
# Linux: sudo systemctl status mysql

# Verify credentials in server/.env
DB_USER=root
DB_PASSWORD=password
DB_HOST=localhost
```

### Issue: "Port 5000 already in use"
**Solution:**
```bash
# Change port in server/.env
PORT=5001

# Or kill the process using port 5000
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000
```

### Issue: "Module not found errors"
**Solution:**
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: "CORS error in console"
**Solution:**
```bash
# Check client/.env
VITE_API_URL=http://localhost:5000/api

# Make sure both servers are running
```

## 📊 Database Schema

### Users Table
- id (Primary Key)
- username (Unique)
- email (Unique, Email format)
- password (Hashed with bcryptjs)
- role (admin, manager, user)
- timestamps

### Employees Table
- id (Primary Key)
- firstName, lastName
- email (Unique)
- phone
- department
- position
- salary (Optional)
- joinDate
- status (Active, Inactive, On Leave)
- timestamps

## 🔐 Security Checklist

Before production:
- [ ] Change JWT_SECRET in server/.env
- [ ] Update DB credentials
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Enable input sanitization
- [ ] Add logging
- [ ] Setup backup strategy

## 📱 Available Features

✅ User Authentication (Register/Login)
✅ JWT Token Management
✅ Protected Routes
✅ CRUD Operations
✅ Search & Filtering
✅ Pagination
✅ Form Validation
✅ Error Handling
✅ Toast Notifications
✅ Responsive Design
✅ Dashboard Statistics
✅ Status Management

## 🎯 Next Steps

1. **Customize** - Modify colors, add more fields
2. **Deploy** - Use Vercel (frontend), Heroku (backend)
3. **Test** - Add unit and integration tests
4. **Monitor** - Setup error tracking (Sentry)
5. **Scale** - Add Redis caching, optimize queries

## 💡 Pro Tips

1. **API Testing** - Use Postman to test endpoints
2. **Local Storage** - Check browser DevTools > Application > LocalStorage
3. **Network** - Monitor Network tab for API calls
4. **Console** - Check browser console for errors

## 🆘 Need Help?

- Check README.md for comprehensive documentation
- Review error messages in console/terminal
- Check network requests in DevTools
- Review the database with MySQL Workbench

## ✅ Verification Checklist

After setup, verify:
- [ ] MySQL service running
- [ ] Backend server running on port 5000
- [ ] Frontend app running on port 3000
- [ ] Can login with admin@test.com / password123
- [ ] Dashboard loads with statistics
- [ ] Can view employees list
- [ ] Can add new employee
- [ ] Can edit employee
- [ ] Can delete employee
- [ ] Search and filters work
- [ ] Logout works

---

**Setup Complete! Happy Building! 🎉**
