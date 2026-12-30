import { useState } from "react";
import {
  Globe,
  Mail,
  MapPin,
  ArrowRight
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./Footer.css";

function Footer() {
  const { t } = useLanguage();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim() || !email.includes("@")) {
      setMessage(t("footerInvalidEmail"));
      return;
    }

    setMessage(t("footerSubscribeSuccess"));
    setEmail("");
  };

  return (
    <footer className="neon-footer" id="footer">

      <div className="footer-container">

        <div className="footer-main">

          <div className="footer-about">
            <div className="footer-logo">
              <Globe size={27} />
              <span>NEON</span>
            </div>

            <p>{t("footerAbout")}</p>

            <div className="footer-socials">
              <span aria-label="Facebook">f</span>
              <span aria-label="Instagram">◎</span>
              <span aria-label="LinkedIn">in</span>
              <span aria-label="Twitter">𝕏</span>
            </div>
          </div>

          <div className="footer-column">
            <h4>{t("footerForBuyers")}</h4>
            <a href="#featured-products">{t("footerExploreProducts")}</a>
            <a href="#supplier-section">{t("footerFindSuppliers")}</a>
            <a href="#rfq-section">{t("footerRequestQuote")}</a>
            <a href="#featured-products">{t("footerProductCategories")}</a>
          </div>

          <div className="footer-column">
            <h4>{t("footerForSuppliers")}</h4>
            <a href="#business-engagement">{t("footerSellOnNeon")}</a>
            <a href="#dashboard-section">{t("footerSupplierDashboard")}</a>
            <a href="#business-engagement">{t("footerBusinessOpportunities")}</a>
            <a href="#trade-services">{t("footerTradeServices")}</a>
          </div>

          <div className="footer-column">
            <h4>{t("footerCompany")}</h4>
            <a href="#trust-section">{t("footerAboutNeon")}</a>
            <a href="#ai-features">{t("footerSmartDiscovery")}</a>
            <a href="#dashboard-section">{t("footerBusinessDashboard")}</a>
            <a href="#footer">{t("footerHelpSupport")}</a>
          </div>

        </div>

        <div className="footer-newsletter">
          <div>
            <h3>{t("footerNewsletterHeading")}</h3>
            <p>{t("footerNewsletterDescription")}</p>
          </div>

          <form onSubmit={handleSubscribe}>
            <div className="footer-input">
              <Mail size={18} />

              <input
                type="email"
                placeholder={t("footerEmailPlaceholder")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button type="submit">
              {t("footerSubscribe")}
              <ArrowRight size={16} />
            </button>
          </form>

          {message && (
            <span className="footer-message" role="status">
              {message}
            </span>
          )}
        </div>

        <div className="footer-contact">
          <span>
            <Mail size={15} />
            {t("footerContactComingSoon")}
          </span>

          <span>
            <MapPin size={15} />
            {t("footerMarketplaceDemo")}
          </span>
        </div>

        <div className="footer-bottom">
          <p>{t("footerCopyright")}</p>

          <div className="footer-policies">
            <span>{t("footerPrivacyPolicy")}</span>
            <span>{t("footerTermsService")}</span>
            <span>{t("footerCookiePolicy")}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;