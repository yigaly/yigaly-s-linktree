import "../css/cover.css";
import config from "../config";
const basePath = import.meta.env.BASE_URL || "/";

function CoverContainer() {
  const coverImage = config.perfil.mainImage
    ? "/images/profile.gif"
    : "/images/cover-image.jpg";

  return (
    <div className="cover-container">
      <img
        src={`${basePath}${coverImage}`}
        alt="Cover"
        className="cover-image"
      />
    </div>
  );
}

export default CoverContainer;
