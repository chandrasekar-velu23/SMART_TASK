import { Navigate } from "react-router-dom";
// FIX: Correct import path (Removed 'Value' from the end)
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  // 1. Wait for auth check to finish (prevents flickering)
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="text-xl font-bold text-gray-500">Loading...</div>
      </div>
    );
  }

  // 2. If not logged in, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // 3. If logged in, show the protected page
  return children;
};

export default ProtectedRoute;
