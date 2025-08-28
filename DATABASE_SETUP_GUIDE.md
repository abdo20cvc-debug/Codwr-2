# Real Estate Management System - Database Integration Guide

## Overview
This guide will help you migrate your Real Estate Management System from localStorage to a MySQL database with a Node.js backend API.

## Prerequisites

### 1. Software Requirements
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MySQL Server** (v8.0 or higher) - [Download](https://dev.mysql.com/downloads/mysql/)
- **Git** (optional) - [Download](https://git-scm.com/)

### 2. MySQL Installation
1. Download and install MySQL Server
2. During installation, remember your root password
3. Start MySQL service
4. Open MySQL Command Line or MySQL Workbench

## Setup Instructions

### Step 1: Database Setup

1. **Start MySQL Service**
   ```bash
   # Windows (as Administrator)
   net start mysql
   
   # macOS/Linux
   sudo systemctl start mysql
   ```

2. **Configure Database Connection**
   - Open `backend/.env` file
   - Update database credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=real_estate_management
   DB_USER=root
   DB_PASSWORD=your_mysql_password_here
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

4. **Create Database and Tables**
   ```bash
   npm run setup-db
   ```

### Step 2: Backend Server Setup

1. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```

2. **Verify Backend is Running**
   - Open browser and go to: `http://localhost:5000/api/health`
   - You should see: `{"status":"OK","message":"Real Estate Management API is running"}`

### Step 3: Frontend Integration

1. **Install Frontend Dependencies** (if not already installed)
   ```bash
   cd ..
   npm install axios
   ```

2. **Update Environment Variables**
   Create `.env` file in the root directory:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

3. **Switch to Database Context**
   In your `src/App.jsx`, replace the import:
   ```javascript
   // Change from:
   import { PropertyProvider } from './context/PropertyContext';
   
   // To:
   import { PropertyProvider } from './context/PropertyContextAPI';
   ```

4. **Start Frontend Server**
   ```bash
   npm run dev
   ```

### Step 4: Data Migration (Optional)

If you have existing data in localStorage, you can create a migration script:

1. **Export Data from Browser**
   - Open browser console on your app
   - Run these commands to export data:
   ```javascript
   // Export all localStorage data
   const data = {
     properties: JSON.parse(localStorage.getItem('properties') || '[]'),
     tenants: JSON.parse(localStorage.getItem('tenants') || '[]'),
     owners: JSON.parse(localStorage.getItem('owners') || '[]'),
     // ... other data
   };
   console.log(JSON.stringify(data, null, 2));
   ```

2. **Import Data via API**
   - Use the API endpoints to recreate your data
   - Start with properties, then owners, then tenants (which will auto-generate payments)

## API Endpoints Overview

### Properties
- `GET /api/properties` - Get all properties
- `POST /api/properties` - Create property
- `PUT /api/properties/:id` - Update property
- `DELETE /api/properties/:id` - Delete property

### Tenants
- `GET /api/tenants` - Get all tenants
- `POST /api/tenants` - Create tenant (auto-generates payments)
- `PUT /api/tenants/:id` - Update tenant
- `DELETE /api/tenants/:id` - Delete tenant

### Payments
- `GET /api/payments` - Get all payments
- `GET /api/payments/property/:id` - Get property payments
- `PUT /api/payments/:id` - Update payment
- `GET /api/payments/overdue` - Get overdue payments

### Others
- `GET /api/health` - Health check
- `GET /api/dashboard/stats` - Dashboard statistics

## Database Features

### 1. Automatic Payment Generation
- When you create a tenant, payment schedule is automatically generated
- Based on contract type (monthly/yearly) and number of payments

### 2. Automatic Banking Transactions
- Payment updates automatically create banking transaction records
- Expense additions automatically create banking transaction records

### 3. Owner Distributions
- When payments are made, they're automatically distributed to property owners
- Based on ownership percentages

### 4. Data Integrity
- Foreign key constraints ensure data consistency
- Cascading deletes prevent orphaned records
- Input validation on all endpoints

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   ```
   Error: ER_ACCESS_DENIED_ERROR
   ```
   **Solution**: Check MySQL credentials in `.env` file

2. **Port Already in Use**
   ```
   Error: listen EADDRINUSE :::5000
   ```
   **Solution**: Change PORT in `.env` or stop other services using port 5000

3. **CORS Error**
   ```
   Access to fetch blocked by CORS policy
   ```
   **Solution**: Ensure `FRONTEND_URL` in backend `.env` matches your frontend URL

4. **MySQL Service Not Started**
   ```
   Error: connect ECONNREFUSED 127.0.0.1:3306
   ```
   **Solution**: Start MySQL service

### Database Reset
To reset the database completely:
```bash
cd backend
mysql -u root -p
DROP DATABASE real_estate_management;
npm run setup-db
```

## Performance Optimization

### 1. Database Indexes
The schema includes optimized indexes for:
- Property searches
- Payment queries by date
- Tenant lookups
- Financial calculations

### 2. Connection Pooling
Backend uses connection pooling for efficient database connections

### 3. Query Optimization
- Prepared statements for security and performance
- Efficient joins for related data
- Pagination support (can be added to endpoints)

## Security Features

### 1. Input Validation
- All endpoints validate input data
- SQL injection prevention through prepared statements

### 2. Rate Limiting
- API rate limiting to prevent abuse
- CORS configuration for security

### 3. Error Handling
- Comprehensive error handling
- No sensitive data exposure in error messages

## Next Steps

1. **Authentication** - Add user authentication system
2. **File Uploads** - Implement file upload for payment attachments
3. **Backup System** - Set up automated database backups
4. **Monitoring** - Add logging and monitoring
5. **Production Deployment** - Deploy to production server

## Support

For issues or questions:
1. Check the console logs in both frontend and backend
2. Verify database connection
3. Ensure all dependencies are installed
4. Check that all services are running on correct ports

## File Structure After Setup

```
real-estate-management/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── routes/
│   │   ├── properties.js
│   │   ├── tenants.js
│   │   ├── payments.js
│   │   └── ...
│   ├── scripts/
│   │   └── setup-database.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── database/
│   └── schema.sql
├── src/
│   ├── services/
│   │   └── api.js
│   ├── context/
│   │   ├── PropertyContext.jsx (original)
│   │   └── PropertyContextAPI.jsx (new)
│   └── ...
├── .env
└── package.json
```