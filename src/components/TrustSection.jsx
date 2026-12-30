import {
  ShieldCheck,
  Globe2,
  Users,
  BadgeCheck,
  Headset,
  TrendingUp,
  Award,
  Lock
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./TrustSection.css";

function TrustSection() {
  const { t } = useLanguage();

  const trustFeatures = [
    {
      icon: ShieldCheck,
      title: "trustSecureTrade",
      description: "trustSecureTradeDesc"
    },
    {
      icon: BadgeCheck,
      title: "trustVerifiedSuppliers",
      description: "trustVerifiedSuppliersDesc"
    },
    {
      icon: Globe2,
      title: "trustGlobalNetwork",
      description: "trustGlobalNetworkDesc"
    },
    {
      icon: Headset,
      title: "trustBusinessSupport",
      description: "trustBusinessSupportDesc"
    }
  ];

  const statistics = [
    {
      icon: Users,
      value: "10K+",
      label: "trustRegisteredBusinesses"
    },
    {
      icon: Globe2,
      value: "50+",
      label: "trustCountriesRepresented"
    },
    {
      icon: TrendingUp,
      value: "25K+",
      label: "trustProductListings"
    },
    {
      icon: Award,
      value: "100+",
      label: "trustIndustryCategories"
    }
  ];

  return (
    <section className="trust-section" id="trust-section">
      <div className="trust-container">

        <div className="trust-heading">
          <span className="trust-tag">
            {t("trustWhyChoose")}
          </span>

          <h2>{t("trustHeading")}</h2>

          <p>{t("trustIntroduction")}</p>
        </div>

        <div className="trust-features">
          {trustFeatures.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div className="trust-feature-card" key={index}>
                <div className="trust-feature-icon">
                  <Icon size={27} />
                </div>

                <h3>{t(feature.title)}</h3>

                <p>{t(feature.description)}</p>
              </div>
            );
          })}
        </div>

        <div className="trust-statistics">
          {statistics.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div className="trust-stat-card" key={index}>
                <Icon size={25} />

                <h3>{stat.value}</h3>

                <p>{t(stat.label)}</p>
              </div>
            );
          })}
        </div>

        <div className="trust-banner">
          <div className="trust-banner-icon">
            <Lock size={28} />
          </div>

          <div>
            <h3>{t("trustBannerHeading")}</h3>

            <p>{t("trustBannerDescription")}</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default TrustSection;