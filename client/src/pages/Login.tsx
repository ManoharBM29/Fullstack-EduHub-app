import React from 'react';
import LoginForm from '../components/LoginForm';

const Login: React.FC = () => {
  const handleLogin = (apiKey: string) => {
    console.log('Logged in with API key:', apiKey);
    // The actual login logic is handled in the LoginForm component
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <LoginForm onLogin={handleLogin} />
      </div>
    </div>
  );
};

export default Login;