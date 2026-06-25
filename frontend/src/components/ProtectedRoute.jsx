import { useState } from 'react';
import Login from './Login';

function ProtectedRoute({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

  if (!isAuthenticated) {
    return <Login onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return children;
}

export default ProtectedRoute;