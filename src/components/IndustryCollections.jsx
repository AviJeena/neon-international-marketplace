import {
  Cpu,
  Shirt,
  Factory,
  Sofa,
  Sprout,
  HeartPulse,
  Car,
  Package,
  ArrowRight
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./IndustryCollections.css";

function IndustryCollections() {
  const { t } = useLanguage();

  const collections = [
    {
      title: "industryElectronics",
      description: "industryElectronicsDesc",
      count: "1,250+",
      icon: Cpu
    },
    {
      title: "industryTextiles",
      description: "industryTextilesDesc",
      count: "980+",
      icon: Shirt
    },
    {
      title: "industryMachinery",
      description: "industryMachineryDesc",
      count: "760+",
      icon: Factory
    },
    {
      title: "industryFurniture",
      description: "industryFurnitureDesc",
      count: "640+",
      icon: Sofa
    },
    {
      title: "industryAgriculture",
      description: "industryAgricultureDesc",
      count: "890+",
      icon: Sprout
    },
    {
      title: "industryHealthcare",
      description: "industryHealthcareDesc",
      count: "520+",
      icon: HeartPulse
    },
    {
      title: "industryAutomotive",
      description: "industryAutomotiveDesc",
      count: "710+",
      icon: Car
    },
    {
      title: "industryPackaging",
      description: "industryPackagingDesc",
      count: "450+",
      icon: Package
    }
  ];

  return (
    <section className="industry-collections">
      <div className="industry-container">

        <div className="industry-heading">
          <div>
            <span className="industry-tag">
              {t("industryExploreTag")}
            </span>

            <h2>{t("industryHeading")}</h2>

            <p>{t("industryIntroduction")}</p>
          </div>

          <button className="industry-view-all">
            {t("industryExploreAll")}
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="industry-grid">
          {collections.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="industry-card" key={index}>
                <div className="industry-icon">
                  <Icon size={27} />
                </div>

                <h3>{t(item.title)}</h3>

                <p>{t(item.description)}</p>

                <div className="industry-card-bottom">
                  <span>
                    {item.count} {t("industryProducts")}
                  </span>

                  <ArrowRight size={18} />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default IndustryCollections;