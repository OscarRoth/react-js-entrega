
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../Login/Login.css";
import { SEO } from "../SEO/SEO";

export const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);

    try {
      await register(formData.email.trim(), formData.password);
      navigate("/admin", { replace: true });
    } catch (error) {
      console.error(error);

      if (error.code === "auth/email-already-in-use") {
        setError("El correo electrónico ya está registrado");
      } else {
        setError("No se pudo completar el registro");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <SEO title="Crear cuenta" />
      <h2>Crear cuenta</h2>

      <div className="form-group">
        <label>Correo electrónico</label>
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

      <div className="form-group">
        <label>Confirmar contraseña</label>
        <input
          type="password"
          name="confirmPassword"
          placeholder="Repetir contraseña"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />
      </div>

      {error && <p role="alert">{error}</p>}

      <button
        className="btn bg-primary"
        type="submit"
        disabled={loading}
      >
        {loading ? "Registrando..." : "Registrarse"}
      </button>

      <p>
        ¿Ya tenés una cuenta?{" "}
        <Link to="/admin/login">Iniciar sesión</Link>
      </p>

      <p>
        <Link to="/">Volver a la tienda</Link>
      </p>
    </form>
  );
};
