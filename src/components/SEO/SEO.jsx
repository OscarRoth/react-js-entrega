
import { Helmet } from "react-helmet-async";

export const SEO = ({
  title = "Tienda de calzado",
  description = "Reactiva, tienda online de calzado."
}) => {
  return (
    <Helmet>
      <html lang="es" />
      <title>{`${title} | Reactiva`}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
};
