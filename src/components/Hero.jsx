import { useLanguage } from "../context/LanguageContext";
import { useState } from "react";

import {
  Search,
  Camera,
  Upload,
  Sparkles,
  Globe2
} from "lucide-react";

import "./Hero.css";

function Hero() {
  const { t } = useLanguage();

  const [activeTab, setActiveTab] = useState("Products");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchMessage, setSearchMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const tabs = [
    { label: "Products", key: "products" },
    { label: "Manufacturers", key: "manufacturers" },
    { label: "Worldwide", key: "worldwide" }
  ];

  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchQuery.trim()) {
      setSearchMessage(t("searchError"));
      return;
    }

    setSearchMessage(
      `${t("searching")} ${t(activeTab.toLowerCase())} "${searchQuery}"...`
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setSelectedFile(file.name);
      setSearchMessage(`${t("imageSelected")} ${file.name}`);
    }
  };

  return (
    <section className="hero-section">

      <div className="hero-background-pattern"></div>

      <div className="hero-content">

        <div className="hero-badge">
          <Sparkles size={15} />
          <span>{t("heroBadge")}</span>
        </div>

        <h1>
          {t("heroTitle")}
          <br />
          <span>{t("heroSubtitle")}</span>
        </h1>

        <p className="hero-description">
          {t("heroDescription")}
        </p>

        <div className="hero-search-container">

          <div className="search-tabs">

            {tabs.map((tab) => (
              <button
                key={tab.key}
                className={`search-tab ${
                  activeTab === tab.label ? "active" : ""
                }`}
                onClick={() => {
                  setActiveTab(tab.label);
                  setSearchMessage("");
                }}
              >
                {t(tab.key)}
              </button>
            ))}

            <div className="ai-mode">
              <Sparkles size={15} />
              {t("aiMode")}
            </div>

          </div>

          <form className="hero-search-box" onSubmit={handleSearch}>

            <Search className="search-icon" size={22} />

            <input
              type="text"
              placeholder={`${t("search")} ${t(activeTab.toLowerCase())}...`}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchMessage("");
              }}
            />

            <label
              className="upload-button"
              title={t("imageSearch")}
            >
              <Camera size={19} />
              <span>{t("imageSearch")}</span>

              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                hidden
              />
            </label>

            <button
              type="submit"
              className="hero-search-button"
            >
              <Search size={18} />
              {t("search")}
            </button>

          </form>

          {searchMessage && (
            <div className="search-message">
              {searchMessage}
            </div>
          )}

          {selectedFile && (
            <div className="selected-file">
              <Upload size={14} />
              {selectedFile}
            </div>
          )}

          <div className="popular-searches">

            <span>{t("popular")}</span>

            <button
              type="button"
              onClick={() => setSearchQuery(t("solarPanels"))}
            >
              {t("solarPanels")}
            </button>

            <button
              type="button"
              onClick={() => setSearchQuery(t("industrialMachinery"))}
            >
              {t("industrialMachinery")}
            </button>

            <button
              type="button"
              onClick={() => setSearchQuery(t("textiles"))}
            >
              {t("textiles")}
            </button>

            <button
              type="button"
              onClick={() => setSearchQuery(t("electronics"))}
            >
              {t("electronics")}
            </button>

          </div>

        </div>

        <div className="hero-trust">

          <div>
            <Globe2 size={19} />
            <span>{t("globalSuppliers")}</span>
          </div>

          <div>
            <Sparkles size={19} />
            <span>{t("smartDiscovery")}</span>
          </div>

          <div>
            <Upload size={19} />
            <span>{t("easySourcing")}</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;