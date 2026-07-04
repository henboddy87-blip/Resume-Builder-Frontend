import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/authApi';
import { useAuth } from '../../contexts/AuthContext';
import apiClient from '../../api/apiClient'; // We can just use raw apiClient to avoid cyclic deps in authApi sometimes or use authApi.

const OAuthCallback: React.FC = () => {
  const { provider } = useParams<{ provider: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const code = searchParams.get('code');
        if (!code) {
          setError('No authorization code found.');
          return;
        }
        
        // POST to backend with code
        const response = await apiClient.post(`/auth/oauth/${provider}/callback`, { code });
        
        if (response.data.access_token && response.data.refresh_token) {
          await login(response.data.access_token, response.data.refresh_token);
          navigate('/dashboard');
        } else {
          setError('Authentication failed. Missing tokens.');
        }
      } catch (err: any) {
        console.error('OAuth Callback Error:', err);
        setError(err.response?.data?.detail || 'Authentication failed. Please try again.');
      }
    };

    handleCallback();
  }, [provider, searchParams, login, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full p-8 bg-white rounded-xl shadow-lg text-center">
        {error ? (
          <div>
            <div className="text-red-500 text-5xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Authentication Failed</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <button 
              onClick={() => navigate('/login')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Back to Login
            </button>
          </div>
        ) : (
          <div>
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <h2 className="text-xl font-bold text-gray-900">Authenticating...</h2>
            <p className="text-gray-500 mt-2">Please wait while we securely log you in.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OAuthCallback;
