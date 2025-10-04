# One Coding Academy - Job Board Platform

A modern, full-stack job board platform built for One Coding Academy to connect students with employers. Features include job listings, application tracking, company dashboards, and admin approval workflows.

## 🚀 Features

### For Students
- **Browse Jobs**: Search and filter job opportunities by type, location, skills, and experience level
- **Apply to Jobs**: Submit applications with resume and cover letter through popup forms
- **Track Applications**: Monitor application status in real-time
- **View Certificates**: Access and display earned certifications
- **Profile Management**: Update skills, portfolio, and contact information

### For Companies
- **Post Jobs**: Create detailed job listings with requirements and benefits
- **Manage Applications**: Review, shortlist, and communicate with applicants
- **Track Applicants**: Monitor application pipeline and hiring metrics
- **Send Messages**: Contact candidates directly through the platform

### For Admins
- **Approve Jobs**: Review and approve/reject job postings before they go live
- **Manage Users**: Oversee platform users and activity
- **View Analytics**: Access platform statistics and metrics

## 🛠️ Tech Stack

### Backend
- **Framework**: Django 4.2.7
- **API**: Django REST Framework
- **Authentication**: JWT (djangorestframework-simplejwt)
- **Database**: MySQL
- **Email**: Django SMTP

### Frontend
- **Framework**: React 18.2.0
- **Routing**: React Router DOM 6.20.0
- **HTTP Client**: Axios
- **Styling**: Custom CSS with responsive design

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Python 3.8 or higher
- Node.js 16 or higher
- MySQL 8.0 or higher
- npm or yarn

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd workspace
```

### 2. Backend Setup

#### Create Virtual Environment

```bash
cd backend
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

#### Install Dependencies

```bash
pip install -r requirements.txt
```

#### Configure MySQL Database

Create a MySQL database:

```sql
CREATE DATABASE job_board_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### Environment Variables

Create a `.env` file in the `backend` directory:

```env
DB_NAME=job_board_db
DB_USER=root
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=3306

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=your_email@gmail.com
EMAIL_HOST_PASSWORD=your_app_password
DEFAULT_FROM_EMAIL=noreply@onecodingacademy.com
```

#### Run Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

#### Create Superuser

```bash
python manage.py createsuperuser
```

#### Run Development Server

```bash
python manage.py runserver
```

Backend will be available at: `http://localhost:8000`

### 3. Frontend Setup

#### Navigate to Frontend Directory

```bash
cd ../frontend
```

#### Install Dependencies

```bash
npm install
```

#### Environment Variables

Create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:8000/api
```

#### Start Development Server

```bash
npm start
```

Frontend will be available at: `http://localhost:3000`

## 📁 Project Structure

```
workspace/
├── backend/
│   ├── job_board/          # Django project settings
│   ├── accounts/           # User authentication & profiles
│   ├── jobs/               # Job listings & management
│   ├── applications/       # Job applications & tracking
│   ├── certificates/       # Student certificates & testimonials
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components (Navbar, Footer, etc.)
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context (Auth)
│   │   ├── services/       # API services
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env
│
└── README.md
```

## 🎨 Design

The platform uses a modern, professional design with the following color palette:
- **Primary Blue**: #0066FF
- **Primary Yellow**: #FFD700
- **Black**: #000000
- **White**: #FFFFFF
- **Gray Variants**: For text and backgrounds

## 🔐 Authentication

The platform uses JWT (JSON Web Tokens) for authentication:

1. **Registration**: Users register as either Students or Companies
2. **Login**: Credentials are exchanged for access and refresh tokens
3. **Protected Routes**: Token validation for accessing dashboards and features
4. **Token Refresh**: Automatic token refresh for seamless experience

## 📱 API Endpoints

### Authentication
- `POST /api/accounts/register/` - User registration
- `POST /api/accounts/login/` - User login
- `POST /api/accounts/logout/` - User logout
- `POST /api/accounts/token/refresh/` - Refresh access token
- `GET /api/accounts/profile/` - Get user profile
- `PATCH /api/accounts/profile/` - Update user profile

### Jobs
- `GET /api/jobs/` - List all approved jobs (with filters)
- `POST /api/jobs/` - Create job (Company only)
- `GET /api/jobs/{id}/` - Get job details
- `PATCH /api/jobs/{id}/` - Update job
- `DELETE /api/jobs/{id}/` - Delete job
- `GET /api/jobs/my-jobs/` - Company's jobs
- `GET /api/jobs/pending/` - Pending jobs (Admin only)
- `POST /api/jobs/{id}/approve/` - Approve/reject job (Admin only)

### Applications
- `POST /api/applications/apply/` - Submit application (Student only)
- `GET /api/applications/my-applications/` - Student's applications
- `GET /api/applications/company-applications/` - Company's received applications
- `GET /api/applications/{id}/` - Get application details
- `PATCH /api/applications/{id}/update-status/` - Update application status (Company only)
- `POST /api/applications/{id}/withdraw/` - Withdraw application (Student only)

### Certificates
- `GET /api/certificates/my-certificates/` - Student's certificates
- `GET /api/certificates/testimonials/` - Public testimonials
- `POST /api/certificates/testimonials/create/` - Create testimonial (Student only)

## 🚀 Deployment

### Backend Deployment

1. Set `DEBUG = False` in `settings.py`
2. Configure `ALLOWED_HOSTS`
3. Set up production database
4. Collect static files: `python manage.py collectstatic`
5. Use a production WSGI server (Gunicorn, uWSGI)
6. Configure reverse proxy (Nginx, Apache)

### Frontend Deployment

1. Build production bundle: `npm run build`
2. Serve static files using a web server
3. Update `REACT_APP_API_URL` to production backend URL

## 🧪 Testing

### Backend Tests
```bash
cd backend
python manage.py test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📧 Email Configuration

For email notifications (application status updates, etc.), configure SMTP settings in the backend `.env` file:

For Gmail, you'll need to:
1. Enable 2-factor authentication
2. Generate an App Password
3. Use the App Password in `EMAIL_HOST_PASSWORD`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is proprietary software owned by One Coding Academy.

## 📞 Support

For support, email support@onecodingacademy.com or visit our website.

## 🎯 Roadmap

### Upcoming Features
- [ ] Real-time notifications using WebSockets
- [ ] Advanced analytics dashboard
- [ ] Video interview scheduling
- [ ] Skill assessment tests
- [ ] Resume parsing and matching
- [ ] Mobile app (iOS & Android)
- [ ] Multi-language support
- [ ] Payment integration for premium features

## 👥 Default Users

After running migrations and creating a superuser, you can create test accounts:

### Admin Account
- Username: admin
- Password: (set during `createsuperuser`)
- User Type: admin

### Test Student Account (via registration)
- User Type: student

### Test Company Account (via registration)
- User Type: company

## 🔍 Key Features Explained

### Job Approval Workflow
1. Company posts a job
2. Job status: "Pending"
3. Admin reviews and approves/rejects
4. If approved, job appears in public listings
5. If rejected, company receives feedback

### Application Process
1. Student browses jobs
2. Clicks "Apply Now"
3. Fills application form (cover letter + resume)
4. Company receives notification
5. Company reviews and updates status
6. Student receives status update notification

### Search & Filter
Jobs can be filtered by:
- Job type (Full-time, Part-time, Contract, etc.)
- Experience level (Entry, Intermediate, Senior, Lead)
- Location
- Skills required
- Salary range
- Keywords in title/description

## 🎓 Certificate Management

Students can:
- View all earned certificates
- Share certificate IDs for verification
- Display certificates on profile

Admins can:
- Issue certificates
- Verify certificate authenticity
- Track program completions

## 🌟 Best Practices

### Security
- All passwords are hashed using Django's built-in system
- JWT tokens expire and require refresh
- CORS configured for specific origins
- SQL injection protection via ORM
- XSS protection enabled
- CSRF tokens for forms

### Performance
- Database indexing on frequently queried fields
- Pagination for large result sets
- Efficient query optimization
- Static file caching
- API response compression

### Code Quality
- Clean, modular code structure
- Component reusability
- Consistent naming conventions
- Comprehensive error handling
- Input validation on both frontend and backend

## 💡 Tips

1. **Development**: Use different terminals for backend and frontend servers
2. **Database**: Backup regularly during development
3. **Environment Variables**: Never commit `.env` files to version control
4. **API Testing**: Use tools like Postman or Thunder Client
5. **Debugging**: Enable Django Debug Toolbar for backend debugging

## 📚 Additional Resources

- [Django Documentation](https://docs.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [React Documentation](https://react.dev/)
- [MySQL Documentation](https://dev.mysql.com/doc/)

---

Built with ❤️ by One Coding Academy
