
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";
import { useState } from "react";
import { SEO } from "../SEO/SEO";

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      await login(formData.email.trim(), formData.password);
      navigate("/admin", { replace: true });
    } catch (error) {
      console.error(error);
      setError(
        "No se pudo iniciar sesión. Verificá tus credenciales."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <SEO title="Iniciar sesión" />
      <h2>Iniciar sesión</h2>

      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Contraseña</label>
        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>

      <button
        className="btn bg-primary"
        type="submit"
        disabled={loading}
      >
        {loading ? "Ingresando..." : "Ingresar"}
      </button>

      {error && (
        <div className="login-error" role="alert">
          <p>{error}</p>
          <p>
            ¿No tenés una cuenta?{" "}
            <Link to="/register">Registrarse</Link>
          </p>
        </div>
      )}

      <p className="login-return">
        <Link to="/">Volver a la tienda</Link>
      </p>
    </form>
  );
};
