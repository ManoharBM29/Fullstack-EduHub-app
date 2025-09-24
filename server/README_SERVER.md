# EduHub Server

Node.js/Express backend API for the EduHub educational platform.

## Development

```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Seed the database
npm run prisma:seed

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start