
import "./Spinner.css";

export const Spinner = ({ message = "Cargando..." }) => {
  return (
    <div className="loading-container" role="status">
      <div className="loading-spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
};
