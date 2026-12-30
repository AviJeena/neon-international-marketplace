import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

import {
  ShoppingCart,
  UserRound,
  Globe,
  ChevronDown,
  Menu
} from "lucide-react";

import "./Navbar.css";

function Navbar() {
  const { language, changeLanguage, t } = useLanguage();
  const [currency, setCurrency] = useState(
    localStorage.getItem("neon-currency") || "INR"
  );

  const handleCurrencyChange = (event) => {
    const selectedCurrency = event.target.value;

    setCurrency(selectedCurrency);

    localStorage.setItem("neon-currency", selectedCurrency);

    window.dispatchEvent(new Event("currencyChanged"));
  };

  return (
    <>
      <div className="top-navbar">
        <div className="nav-container">

          <div className="brand">
            <span className="brand-icon">N</span>
            <span>NEON</span>
          </div>

          <div className="nav-right">

            <div className="nav-option">
              <Globe size={16} />

              <select
  className="language-select"
  value={language}
  onChange={(e) => changeLanguage(e.target.value)}
>
  <option value="en">English</option>
  <option value="hi">हिन्दी</option>
  <option value="fr">Français</option>
  <option value="es">Español</option>
</select>

<span>-</span>

              <select
                className="currency-select"
                value={currency}
                onChange={handleCurrencyChange}
              >
                <option value="INR">INR ₹</option>
                <option value="USD">USD $</option>
                <option value="EUR">EUR €</option>
                <option value="GBP">GBP £</option>
              </select>

              <ChevronDown size={14} />
            </div>

            <div className="nav-option">
              <ShoppingCart size={19} />
              <span>{t("cart")}</span>
            </div>

            <div className="nav-option">
              <UserRound size={18} />
              <span>{t("signIn")}</span>
            </div>

            <button className="create-account">
              {t("createAccount")}
            </button>

            <Menu className="mobile-menu" size={25} />

          </div>
        </div>
      </div>

      <div className="secondary-navbar">
        <div className="nav-container">

          <div className="secondary-left">
            <span>{t("allCategories")}</span>
            <span>{t("verifiedManufacturers")}</span>
            <span>{t("dropshipping")}</span>
          </div>

          <div className="secondary-right">
            <span>{t("about")}</span>
            <span>{t("help")}</span>
            <span>{t("getQuote")}</span>
            <span>{t("sell")}</span>
          </div>

        </div>
      </div>
    </>
  );
}

export default Navbar;