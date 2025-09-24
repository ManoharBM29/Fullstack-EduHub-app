import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface LoginFormProps {
  onLogin: (apiKey: string) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [apiKey, setApiKey] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!apiKey.trim()) {
      setError('Please enter your API key');
      return;
    }

    // Simple validation - in real app, you'd verify with backend
    if (apiKey.length < 10) {
      setError('Invalid API key format');
      return;
    }

    try {
      localStorage.setItem('eduhub_api_key', apiKey);
      onLogin(apiKey);
      navigate('/admin');
    } catch (err) {
      setError('Login failed. Please check your API key.');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Admin Login</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700 mb-2">
            API Key
          </label>
          <input
            id="apiKey"
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Enter your admin API key"
            className="input-field"
          />
        </div>

        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-md">
            {error}
          </div>
        )}

        <button type="submit" className="btn-primary w-full">
          Login to Admin Panel
        </button>
      </form>

      <div className="mt-6 p-4 bg-gray-50 rounded-md">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Where to find your API key?</h3>
        <p className="text-sm text-gray-600">
          Your API key should be provided by the system administrator. It's typically found in the server environment variables or configuration files.
        </p>
      </div>
    </div>
  );
};

export default LoginForm;