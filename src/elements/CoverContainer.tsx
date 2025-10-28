import "../css/cover.css";
import config from "../config";

function CoverContainer() {
  const coverImage = config.perfil.mainImage
    ? "/images/profile.gif"
    : "/images/cover-image.jpg";

  return (
    <div className="cover-container">
      <img src={coverImage} alt="Cover" className="cover-image" />
    </div>
  );
}

export default CoverContainer;
