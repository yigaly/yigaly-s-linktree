import "../css/containers.css";
import promoData from "../data/PromoData";
import SoundButton from "./SoundButton";

function PromoItem({ promo }: { promo: (typeof promoData)[number] }) {
  return (
    <SoundButton>
      <a
        href={promo.link}
        target="_blank"
        rel="noopener noreferrer"
        className="promo-container"
      >
        <img src={promo.cover} alt={promo.name} className="promo-cover" />
        <img
          src={promo.logo}
          alt={`${promo.name} logo`}
          className="promo-container-logo"
        />
      </a>
    </SoundButton>
  );
}

function PromoContainer() {
  return (
    <div className="central-container promo-list ">
      {promoData.map((promo) => (
        <PromoItem key={promo.id} promo={promo} />
      ))}
    </div>
  );
}

export default PromoContainer;
