import { useState } from "react";
import {
  ShieldCheck,
  MapPin,
  Package,
  ArrowRight,
  Search,
  X,
  Building2,
  Globe
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./SupplierSection.css";

const suppliers = [
  {
    id: 1,
    name: "Global Tech Industries",
    country: "China",
    location: "Shenzhen, China",
    category: "Electronics",
    products: 128,
    experience: 12,
    verified: true,
    initials: "GT",
    description: "supplierDescription1"
  },
  {
    id: 2,
    name: "Bharat Textile Exports",
    country: "India",
    location: "Surat, India",
    category: "Textiles",
    products: 86,
    experience: 18,
    verified: true,
    initials: "BT",
    description: "supplierDescription2"
  },
  {
    id: 3,
    name: "Precision Machine Works",
    country: "Germany",
    location: "Berlin, Germany",
    category: "Machinery",
    products: 54,
    experience: 20,
    verified: true,
    initials: "PM",
    description: "supplierDescription3"
  },
  {
    id: 4,
    name: "Modern Living Furniture",
    country: "Vietnam",
    location: "Ho Chi Minh City, Vietnam",
    category: "Furniture",
    products: 72,
    experience: 9,
    verified: false,
    initials: "ML",
    description: "supplierDescription4"
  },
  {
    id: 5,
    name: "Agro Natural Suppliers",
    country: "India",
    location: "Dehradun, India",
    category: "Agriculture",
    products: 95,
    experience: 15,
    verified: true,
    initials: "AN",
    description: "supplierDescription5"
  },
  {
    id: 6,
    name: "MedCare International",
    country: "USA",
    location: "New York, USA",
    category: "Healthcare",
    products: 43,
    experience: 11,
    verified: true,
    initials: "MC",
    description: "supplierDescription6"
  }
];

function SupplierSection() {
  const { t } = useLanguage();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState(null);

  const filteredSuppliers = suppliers.filter((supplier) => {
    const matchesSearch =
      supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCountry =
      selectedCountry === "All" ||
      supplier.country === selectedCountry;

    const matchesVerified =
      !verifiedOnly || supplier.verified;

    return matchesSearch && matchesCountry && matchesVerified;
  });

  const categoryTranslations = {
    Electronics: "electronics",
    Textiles: "textiles",
    Machinery: "machinery",
    Furniture: "furniture",
    Agriculture: "agriculture",
    Healthcare: "healthcare"
  };

  const countryTranslations = {
    India: "indiaCountry",
    China: "chinaCountry",
    Germany: "germanyCountry",
    Vietnam: "vietnamCountry",
    USA: "usaCountry"
  };

  return (
    <section className="supplier-section" id="supplier-section">

      <div className="supplier-container">

        <div className="supplier-heading">

          <div>
            <span className="section-label">
              {t("trustedBusinessPartners")}
            </span>

            <h2>{t("discoverGlobalSuppliers")}</h2>

            <p>
              {t("supplierSectionDescription")}
            </p>
          </div>

          <div className="supplier-trust">
            <ShieldCheck size={20} />
            <span>{t("trustedSupplierNetwork")}</span>
          </div>

        </div>

        <div className="supplier-filter-panel">

          <div className="supplier-search">

            <Search size={18} />

            <input
              type="text"
              placeholder={t("searchSuppliersPlaceholder")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

          </div>

          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
          >
            <option value="All">{t("allCountries")}</option>
            <option value="India">{t("indiaCountry")}</option>
            <option value="China">{t("chinaCountry")}</option>
            <option value="Germany">{t("germanyCountry")}</option>
            <option value="Vietnam">{t("vietnamCountry")}</option>
            <option value="USA">{t("usaCountry")}</option>
          </select>

          <button
            className={`supplier-verified-filter ${
              verifiedOnly ? "active" : ""
            }`}
            onClick={() => setVerifiedOnly(!verifiedOnly)}
          >
            <ShieldCheck size={16} />
            {t("verifiedSuppliers")}
          </button>

        </div>

        <div className="supplier-results-heading">

          <p>
            {t("showing")}{" "}
            <strong>{filteredSuppliers.length}</strong>{" "}
            {t("suppliers")}
          </p>

          <span>{t("exploreBusinessPartners")}</span>

        </div>

        <div className="supplier-grid">

          {filteredSuppliers.length > 0 ? (

            filteredSuppliers.map((supplier) => (

              <div className="supplier-card" key={supplier.id}>

                <div className="supplier-card-top">

                  <div className="supplier-avatar">
                    {supplier.initials}
                  </div>

                  {supplier.verified && (
                    <span className="supplier-verified-badge">
                      <ShieldCheck size={14} />
                      {t("verified")}
                    </span>
                  )}

                </div>

                <h3>{supplier.name}</h3>

                <div className="supplier-location">
                  <MapPin size={15} />
                  {supplier.location}
                </div>

                <div className="supplier-category">
                  {t(categoryTranslations[supplier.category])}
                </div>

                <div className="supplier-stats">

                  <div>
                    <Package size={17} />

                    <span>
                      <strong>{supplier.products}</strong>
                      {t("products")}
                    </span>
                  </div>

                  <div>
                    <Building2 size={17} />

                    <span>
                      <strong>{supplier.experience} {t("years")}</strong>
                      {t("experience")}
                    </span>
                  </div>

                </div>

                <button
                  className="supplier-profile-button"
                  onClick={() => setSelectedSupplier(supplier)}
                >
                  {t("viewSupplierProfile")}
                  <ArrowRight size={16} />
                </button>

              </div>

            ))

          ) : (

            <div className="supplier-empty">

              <Search size={35} />

              <h3>{t("noSuppliersFound")}</h3>

              <p>{t("supplierSearchEmptyDescription")}</p>

              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCountry("All");
                  setVerifiedOnly(false);
                }}
              >
                {t("clearFilters")}
              </button>

            </div>

          )}

        </div>

      </div>

      {selectedSupplier && (

        <div
          className="supplier-modal-overlay"
          onClick={() => setSelectedSupplier(null)}
        >

          <div
            className="supplier-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="supplier-modal-close"
              onClick={() => setSelectedSupplier(null)}
            >
              <X size={21} />
            </button>

            <div className="supplier-modal-avatar">
              {selectedSupplier.initials}
            </div>

            <h2>{selectedSupplier.name}</h2>

            {selectedSupplier.verified && (
              <span className="supplier-modal-verified">
                <ShieldCheck size={15} />
                {t("verifiedSupplierDemo")}
              </span>
            )}

            <p className="supplier-modal-location">
              <MapPin size={16} />
              {selectedSupplier.location}
            </p>

            <p className="supplier-modal-description">
              {t(selectedSupplier.description)}
            </p>

            <div className="supplier-modal-details">

              <div>
                <Package size={19} />
                <span>{t("products")}</span>
                <strong>{selectedSupplier.products}</strong>
              </div>

              <div>
                <Building2 size={19} />
                <span>{t("experience")}</span>
                <strong>
                  {selectedSupplier.experience} {t("years")}
                </strong>
              </div>

              <div>
                <Globe size={19} />
                <span>{t("industry")}</span>
                <strong>
                  {t(categoryTranslations[selectedSupplier.category])}
                </strong>
              </div>

            </div>

            <button
              className="supplier-contact-button"
              onClick={() =>
                alert(
                  `${t("contactRequestInitiated")} ${selectedSupplier.name}. ${t("frontendDemoNotice")}`
                )
              }
            >
              {t("contactSupplier")}
              <ArrowRight size={16} />
            </button>

          </div>

        </div>

      )}

    </section>
  );
}

export default SupplierSection;