import { server } from './server';

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`🚀 EduHub server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV}`);
  console.log(`🔑 Admin API Key: ${process.env.ADMIN_API_KEY ? 'Set' : 'Not set'}`);
});