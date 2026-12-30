import {
  Globe2,
  PackageCheck,
  Ship,
  ArrowRight,
  MapPin
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./GlobalTrade.css";

function GlobalTrade() {
  const { t } = useLanguage();

  const tradeSections = [
    {
      id: 1,
      title: "worldwideSourcingTitle",
      description: "worldwideSourcingDescription",
      icon: Globe2,
      tag: "globalSourcingTag",
      countries: ["indiaCountry", "chinaCountry", "germanyCountry", "usaCountry"]
    },
    {
      id: 2,
      title: "exportProductsTitle",
      description: "exportProductsDescription",
      icon: PackageCheck,
      tag: "exportMarketplaceTag",
      countries: [
        "electronicsTrade",
        "textilesTrade",
        "machineryTrade",
        "agricultureTrade"
      ]
    },
    {
      id: 3,
      title: "importProductsTitle",
      description: "importProductsDescription",
      icon: Ship,
      tag: "importMarketplaceTag",
      countries: [
        "industrialGoods",
        "consumerGoods",
        "rawMaterials",
        "technologyTrade"
      ]
    }
  ];

  return (
    <section className="global-trade-section">

      <div className="global-trade-container">

        <div className="global-trade-heading">

          <span>{t("globalTradeNetwork")}</span>

          <h2>
            {t("connectBusinessTo")}
            <span> {t("globalMarkets")}</span>
          </h2>

          <p>
            {t("globalTradeDescription")}
          </p>

        </div>

        <div className="global-trade-grid">

          {tradeSections.map((item) => {
            const Icon = item.icon;

            return (
              <div className="global-trade-card" key={item.id}>

                <div className="global-trade-card-top">

                  <div className="global-trade-icon">
                    <Icon size={27} />
                  </div>

                  <span>{t(item.tag)}</span>

                </div>

                <h3>{t(item.title)}</h3>

                <p>{t(item.description)}</p>

                <div className="global-trade-options">

                  {item.countries.map((value) => (
                    <span key={value}>
                      <MapPin size={13} />
                      {t(value)}
                    </span>
                  ))}

                </div>

                <a href="#featured-products">
                  {t("exploreProducts")}
                  <ArrowRight size={17} />
                </a>

              </div>
            );
          })}

        </div>

        <div className="global-trade-bottom">

          <div>
            <h3>{t("expandBusinessTitle")}</h3>

            <p>
              {t("expandBusinessDescription")}
            </p>
          </div>

          <a href="#featured-products">
            {t("startExploring")}
            <ArrowRight size={17} />
          </a>

        </div>

        <p className="global-trade-disclaimer">
          {t("globalTradeDisclaimer")}
        </p>

      </div>

    </section>
  );
}

export default GlobalTrade;