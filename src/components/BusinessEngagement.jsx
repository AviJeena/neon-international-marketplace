import {
  Store,
  ShoppingCart,
  Globe2,
  TrendingUp,
  ShieldCheck,
  Users,
  ArrowRight,
  CheckCircle
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./BusinessEngagement.css";

function BusinessEngagement() {
  const { t } = useLanguage();

  return (
    <section className="business-engagement" id="business-engagement">
      <div className="engagement-container">

        <div className="engagement-heading">
          <span className="engagement-tag">
            {t("engagementTag")}
          </span>

          <h2>{t("engagementHeading")}</h2>

          <p>{t("engagementIntroduction")}</p>
        </div>

        <div className="engagement-grid">

          {/* Buyer Card */}

          <div className="engagement-card buyer-card">
            <div className="engagement-card-icon">
              <ShoppingCart size={30} />
            </div>

            <span className="engagement-label">
              {t("engagementForBuyers")}
            </span>

            <h3>{t("engagementBuyerHeading")}</h3>

            <p>{t("engagementBuyerDescription")}</p>

            <div className="engagement-benefits">
              <div>
                <CheckCircle size={17} />
                {t("engagementBuyerBenefit1")}
              </div>

              <div>
                <CheckCircle size={17} />
                {t("engagementBuyerBenefit2")}
              </div>

              <div>
                <CheckCircle size={17} />
                {t("engagementBuyerBenefit3")}
              </div>
            </div>

            <button
              className="engagement-btn buyer-btn"
              onClick={() =>
                document
                  .getElementById("featured-products")
                  ?.scrollIntoView({
                    behavior: "smooth"
                  })
              }
            >
              {t("engagementExploreProducts")}
              <ArrowRight size={17} />
            </button>
          </div>

          {/* Supplier Card */}

          <div className="engagement-card supplier-card">
            <div className="engagement-card-icon">
              <Store size={30} />
            </div>

            <span className="engagement-label">
              {t("engagementForSuppliers")}
            </span>

            <h3>{t("engagementSupplierHeading")}</h3>

            <p>{t("engagementSupplierDescription")}</p>

            <div className="engagement-benefits">
              <div>
                <CheckCircle size={17} />
                {t("engagementSupplierBenefit1")}
              </div>

              <div>
                <CheckCircle size={17} />
                {t("engagementSupplierBenefit2")}
              </div>

              <div>
                <CheckCircle size={17} />
                {t("engagementSupplierBenefit3")}
              </div>
            </div>

            <button
              className="engagement-btn supplier-btn"
              onClick={() =>
                alert(t("engagementSupplierAlert"))
              }
            >
              {t("engagementBecomeSupplier")}
              <ArrowRight size={17} />
            </button>
          </div>

        </div>

        <div className="engagement-bottom">

          <div>
            <Globe2 size={24} />
            <span>{t("engagementGlobalConnections")}</span>
          </div>

          <div>
            <Users size={24} />
            <span>{t("engagementBuyerSupplierNetwork")}</span>
          </div>

          <div>
            <ShieldCheck size={24} />
            <span>{t("engagementTrustMarketplace")}</span>
          </div>

          <div>
            <TrendingUp size={24} />
            <span>{t("engagementGrowthOpportunities")}</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default BusinessEngagement;