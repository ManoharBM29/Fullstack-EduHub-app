EduHub - Educational Platform
A modern, dynamic educational platform built with React, Node.js, and PostgreSQL. Features a complete admin interface for non-technical users to manage content.

https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600&q=80

🚀 Features
🎓 Dynamic Course Catalog - Browse and search courses with detailed pages

👨‍💼 Admin Content Management - Intuitive admin panel for non-technical users

🖼️ Media Library - Upload and manage images via URLs

📱 Fully Responsive - Works perfectly on desktop, tablet, and mobile

🔐 API Key Authentication - Secure admin access

💾 LocalStorage Fallback - Works offline when backend is unavailable

🐳 Docker Support - Easy deployment with containers

📊 PostgreSQL with Prisma - Robust database management

🛠️ Tech Stack
Frontend
React 18 with TypeScript

Vite for fast development

Tailwind CSS for styling

React Router for navigation

Backend
Node.js with Express.js

TypeScript for type safety

PostgreSQL database (SQLite for development)

Prisma ORM for database management

Deployment
Docker containerization

nginx for static file serving

PM2 for process management

📦 Quick Start
Prerequisites
Node.js 18+

PostgreSQL (or SQLite for development)

npm or yarn

Local Development
Clone the repository

bash
git clone https://github.com/YOUR_USERNAME/EduHub.git
cd EduHub
Setup Backend

bash
cd server
cp .env.example .env
# Edit .env with your database credentials
npm install
npx prisma generate
npx prisma migrate dev
npm run prisma:seed
npm run dev
Setup Frontend (new terminal)

bash
cd client
npm install
npm run dev
Access the Application

Frontend: http://localhost:5173

Backend API: http://localhost:3001

Admin Login: Use API key from .env file

Docker Development
bash
cd server
docker-compose up --build
🔑 API Key Setup
Default Admin Access
API Key: eduhub_admin_key_2024 (set in .env)

Admin URL: http://localhost:5173/login

Using the Admin Panel
Navigate to /login

Enter your API key

Manage courses, sections, media, and messages

All changes appear instantly on the website

📚 Project Structure
text
EduHub/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   └── types/         # TypeScript definitions
│   └── public/            # Static assets
├── server/                # Node.js backend
│   ├── src/
│   │   ├── controllers/   # Route controllers
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Authentication middleware
│   │   └── prisma/        # Database schema and migrations
│   └── Dockerfile         # Container configuration
└── docker-compose.yml     # Multi-container setup
🎯 API Endpoints
Public Endpoints (No authentication required)
GET /api/public/site - Get all site data

GET /api/public/courses - List all courses

GET /api/public/courses/:slug - Get course details

POST /api/public/contact - Submit contact form

Admin Endpoints (Require x-api-key header)
GET/POST/PUT/DELETE /api/admin/sections - Manage page sections

GET/POST/PUT/DELETE /api/admin/courses - Manage courses

GET/POST/DELETE /api/admin/media - Manage media library

GET/DELETE /api/admin/messages - Manage contact messages

🗃️ Database Models
AdminKey - API key management

Section - Page sections and content

Course - Course catalog with details

Media - Image and media storage

ContactMessage - Contact form submissions

🎨 Admin Features
Course Management
Create, edit, and delete courses

Upload course images via URLs

Set instructors and categories

Rich text content editing

Content Management
Dynamic page sections

Hero banners and feature sections

Custom ordering and visibility

HTML/Markdown content support

Media Library
URL-based image uploads

Image preview and management

Support for Unsplash and other sources

🔧 Configuration
Environment Variables
Server (.env)

env
DATABASE_URL="postgresql://username:password@localhost:5432/eduhub"
ADMIN_API_KEY="your_secret_key_here"
PORT=3001
NODE_ENV=development
Client (.env)

env
VITE_API_URL=http://localhost:3001/api
🐳 Docker Deployment
Production Deployment
bash
cd server
docker-compose -f docker-compose.prod.yml up -d
Development with Docker
bash
cd server
docker-compose up --build
🚀 Deployment
Manual Deployment
Build the frontend: cd client && npm run build

Deploy backend with PM2: pm2 start dist/index.js

Configure nginx for static files

Using Deployment Script
bash
chmod +x deploy.sh
./deploy.sh
🧪 Testing
Postman Collection
Import Postman_collection_EduHub.json to test all API endpoints.

Local Testing
bash
# Test backend
curl http://localhost:3001/health

# Test admin endpoint
curl -H "x-api-key: your_key" http://localhost:3001/api/admin/courses
📱 Responsive Design
Mobile-first approach

Tailwind CSS utility classes

Flexible grid system

Touch-friendly interfaces

🔒 Security Features
API key authentication for admin endpoints

CORS configuration

Input validation and sanitization

SQL injection prevention with Prisma

Environment variable protection

🌟 Key Benefits
For Educators
No technical knowledge required to manage content

Instant updates without deployment

Rich media support with easy image uploads

Student engagement with modern UI/UX

For Developers
Full-stack TypeScript for type safety

Prisma ORM for database management

Modular architecture for easy maintenance

Comprehensive documentation

🐛 Troubleshooting
Common Issues
Database Connection Error

bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Reset database
npx prisma migrate reset
CORS Errors

Ensure frontend URL is in CORS whitelist

Check server CORS configuration

API Key Issues

Verify ADMIN_API_KEY in environment variables

Check x-api-key header is being sent

Getting Help
Check browser console for errors

Review server logs for API issues

Verify environment variables are set

Ensure database migrations have run

🤝 Contributing
Fork the repository

Create a feature branch: git checkout -b feature/amazing-feature

Commit your changes: git commit -m 'Add amazing feature'

Push to the branch: git push origin feature/amazing-feature

Open a pull request

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

🙏 Acknowledgments
Unsplash for placeholder images

Tailwind CSS for utility-first styling

Prisma for database management

Vite for fast development builds

📞 Support
If you have any questions or need help with setup, please open an issue on GitHub.

Built with ❤️ using modern web technologies

React • TypeScript • Node.js • PostgreSQL • Tailwind CSS

🎯 Live Demo
Check out the live demo: [Coming Soon]

📊 Project Status
✅ Complete Features

Dynamic course catalog

Admin content management

Responsive design

API key authentication

Database integration

Docker support

🔧 In Progress

User authentication system

Student enrollment

Payment integration

Video streaming

Progressive Web App

<div align="center">
⭐ Star this repo if you find it helpful!

</div>
