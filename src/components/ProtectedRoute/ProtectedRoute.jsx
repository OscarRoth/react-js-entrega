import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Spinner } from "../Spinner/Spinner";

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <Spinner message="Verificando sesión..." />;// 🔥 CLAVE: esperamos a saber si hay usuario autenticado antes de redirigir

  if (!user) return <Navigate to="/admin/login" />;

  return children;
};
