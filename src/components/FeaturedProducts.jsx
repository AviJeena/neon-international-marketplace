import { useLanguage } from "../context/LanguageContext";
import { useState, useEffect } from "react";
import {
  Heart,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  ArrowRight,
  X,
  Search,
  SlidersHorizontal,
  RotateCcw,
  GitCompareArrows,
  FileText
} from "lucide-react";

import products from "../data/products";
import "./FeaturedProducts.css";

function FeaturedProducts() {
  const { t } = useLanguage();
  
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("neon-wishlist")) || [];
    } catch {
      return [];
    }
  });

  const [showWishlist, setShowWishlist] = useState(false);

  useEffect(() => {
    localStorage.setItem("neon-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // RECENTLY VIEWED - LOAD FROM LOCAL STORAGE
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("neon-recently-viewed")) || [];
    } catch {
      return [];
    }
  });

  // PRODUCT DETAILS MODAL
  const [selectedProduct, setSelectedProduct] = useState(null);

  // FILTER STATES
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [country, setCountry] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  // ENQUIRY MESSAGE
  const [message, setMessage] = useState("");

  // MULTI-CURRENCY SUPPORT
const [currency, setCurrency] = useState(
  localStorage.getItem("neon-currency") || "INR"
);

useEffect(() => {
  const updateCurrency = () => {
    setCurrency(
      localStorage.getItem("neon-currency") || "INR"
    );
  };

  window.addEventListener("currencyChanged", updateCurrency);

  return () => {
    window.removeEventListener("currencyChanged", updateCurrency);
  };
}, []);

// DEMO CONVERSION RATES (USD BASE)
const currencyRates = {
  USD: 1,
  INR: 83,
  EUR: 0.92,
  GBP: 0.79
};

// FORMAT CONVERTED PRODUCT PRICE
const formatPrice = (amount) => {
  const convertedAmount = amount * currencyRates[currency];

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
    maximumFractionDigits: 2
  }).format(convertedAmount);
};

// FORMAT PRODUCT PRICE RANGE
const formatPriceRange = (product) => {
  return `${formatPrice(product.minPrice)} - ${formatPrice(product.maxPrice)}`;
};
  // PRODUCT COMPARISON
  const [compareList, setCompareList] = useState([]);
  const [showComparison, setShowComparison] = useState(false);

  // TOGGLE WISHLIST
  const toggleWishlist = (id) => {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // OPEN PRODUCT AND SAVE TO RECENTLY VIEWED
  const openProduct = (product) => {
    setSelectedProduct(product);
    setMessage("");

    setRecentlyViewed((previous) => {
      const updated = [
        product.id,
        ...previous.filter((id) => id !== product.id)
      ].slice(0, 4);

      localStorage.setItem(
        "neon-recently-viewed",
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  // ENQUIRY
  const handleInquiry = (product) => {
    openProduct(product);
  };

  // GENERATE PRODUCT DATA SHEET
const handleDownloadDataSheet = (product) => {
  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    alert(t("allowPopups"));
    return;
  }

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>${product.name} - NEON Product Data Sheet</title>

      <style>
        body {
          font-family: Arial, sans-serif;
          padding: 40px;
          color: #26364d;
          background: white;
        }

        .header {
          border-bottom: 3px solid #f58200;
          padding-bottom: 15px;
          margin-bottom: 25px;
        }

        .brand {
          color: #f58200;
          font-size: 28px;
          font-weight: bold;
        }

        h1 {
          font-size: 25px;
          color: #17243a;
        }

        h2 {
          font-size: 17px;
          color: #e97800;
          margin-top: 28px;
          border-bottom: 1px solid #eeeeee;
          padding-bottom: 8px;
        }

        p {
          line-height: 1.6;
          font-size: 14px;
        }

        .details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .item {
          padding: 12px;
          background: #f7f8fa;
          border-radius: 6px;
        }

        .label {
          display: block;
          color: #7b8492;
          font-size: 12px;
          margin-bottom: 5px;
        }

        .value {
          font-weight: bold;
          font-size: 14px;
        }

        .notice {
          margin-top: 30px;
          padding: 15px;
          background: #fff5e8;
          font-size: 12px;
          line-height: 1.6;
        }

        @media print {
          body {
            padding: 15px;
          }
        }
      </style>
    </head>

    <body>

      <div class="header">
        <div class="brand">NEON</div>
        <p>${t("marketplaceName")}</p>
        <h1>${product.name}</h1>
        <p>${product.description}</p>
      </div>

      <h2>${t("productInformation")}</h2>

      <div class="details">
        <div class="item">
          <span class="label">${t("category")}</span>
          <span class="value">${product.category}</span>
        </div>

        <div class="item">
          <span class="label">${t("indicativePrice")}</span>
          <span class="value">${formatPriceRange(product)}</span>
        </div>

        <div class="item">
          <span class="label">${t("minimumOrderQuantity")}</span>
          <span class="value">${product.moq}</span>
        </div>

        <div class="item">
          <span class="label">${t("supplier")}</span>
          <span class="value">${product.supplier}</span>
        </div>

        <div class="item">
          <span class="label">${t("country")}</span>
          <span class="value">${product.country}</span>
        </div>

        <div class="item">
          <span class="label">${t("supplierStatus")}</span>
          <span class="value">
            ${product.verified ? t("demoVerifiedStatus") : t("notVerified")}
          </span>
        </div>
      </div>

      <h2>${t("technicalSpecifications")}</h2>
      <p>${product.specifications}</p>

      <h2>${t("certificationsCompliance")}</h2>
      <p>${product.certifications}</p>
      <p>${product.compliance}</p>

      <h2>${t("packagingCustomization")}</h2>
      <p>${product.packaging}</p>

      <h2>${t("productAvailability")}</h2>
      <p>${product.availability}</p>

      <div class="notice">
        <strong>${t("importantNotice")}</strong>
        This is a demonstration product data sheet generated
        using sample marketplace data. Prices are indicative.
        Certifications, specifications, supplier information
        and availability have not been independently verified.
        Contact the supplier for confirmed product details.
      </div>

      <script>
        window.onload = function() {
          window.print();
        };
      <\/script>

    </body>
    </html>
  `);

  printWindow.document.close();
};

  // FILTER PRODUCTS
  const filteredProducts = products
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.supplier.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      const matchesCountry =
        country === "All" || product.country === country;

      const matchesVerified =
        !verifiedOnly || product.verified;

      const matchesWishlist =
        !showWishlist || wishlist.includes(product.id);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesCountry &&
        matchesVerified &&
        matchesWishlist
      );
    })
    .sort((a, b) => {
      if (sortOrder === "low-high") {
        return a.minPrice - b.minPrice;
      }

      if (sortOrder === "high-low") {
        return b.minPrice - a.minPrice;
      }

      return 0;
    });

  // RESET FILTERS
  const resetFilters = () => {
    setSearchTerm("");
    setCategory("All");
    setCountry("All");
    setSortOrder("default");
    setVerifiedOnly(false);
    setShowWishlist(false);
  };

  // ADD OR REMOVE PRODUCT FROM COMPARISON
  const toggleCompare = (product) => {
    setCompareList((previous) => {
      if (previous.includes(product.id)) {
        return previous.filter((id) => id !== product.id);
      }

      if (previous.length >= 3) {
        alert(t("maxCompareLimit"));
        return previous;
      }

      return [...previous, product.id];
    });
  };

  // GET PRODUCTS SELECTED FOR COMPARISON
  const comparisonProducts = compareList
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  return (
    <section id="featured-products" className="featured-section">

      <div className="featured-container">

        {/* SECTION HEADING */}
<div className="featured-heading">

  <div>
    <span className="section-label">{t("trendingOnNeon")}</span>

    <h2>{t("featuredProducts")}</h2>

    <p>
      {t("featuredDescription")}
    </p>
  </div>

          <button
            className="featured-view-all"
            onClick={resetFilters}
          >
            {t("exploreAllProducts")}
            <ArrowRight size={17} />
          </button>

        </div>

        {/* PRODUCT FILTERS */}
        <div className="product-filter-panel">

          <div className="filter-title">
            <SlidersHorizontal size={19} />
            <span>{t("findYourProducts")}</span>
          </div>

          <div className="filter-controls">

  <div className="filter-search">
    <Search size={18} />

    <input
      type="text"
      placeholder={t("searchProductsSuppliers")}
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </div>

  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
  >
    <option value="All">{t("allCategories")}</option>
    <option value="Electronics">{t("electronics")}</option>
    <option value="Textiles">{t("textiles")}</option>
    <option value="Machinery">{t("machinery")}</option>
    <option value="Furniture">{t("furniture")}</option>
    <option value="Agriculture">{t("agriculture")}</option>
    <option value="Healthcare">{t("healthcare")}</option>
  </select>

  <select
    value={country}
    onChange={(e) => setCountry(e.target.value)}
  >
    <option value="All">{t("allCountries")}</option>
    <option value="India">India</option>
    <option value="China">China</option>
    <option value="Germany">Germany</option>
    <option value="Vietnam">Vietnam</option>
    <option value="USA">USA</option>
  </select>

  <select
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
  >
    <option value="default">{t("sortBy")}</option>
    <option value="low-high">{t("priceLowHigh")}</option>
    <option value="high-low">{t("priceHighLow")}</option>
  </select>

  <button
    className={`verified-filter ${verifiedOnly ? "selected" : ""}`}
    onClick={() => setVerifiedOnly(!verifiedOnly)}
  >
    <ShieldCheck size={16} />
    {t("verifiedOnly")}
  </button>

  <button
    className="reset-filter"
    onClick={resetFilters}
    title={t("resetFilters")}
  >
    <RotateCcw size={16} />
    {t("reset")}
  </button>

</div>

        </div>

        {/* RESULTS HEADING */}
        <div className="results-heading">

          <p>
            {t("showing")} <strong>{filteredProducts.length}</strong> {t("products")}
          </p>

          <div className="wishlist-filter-actions">

            <span>
              {wishlist.length} {t("wishlistItems")}
            </span>

            <button
              className={showWishlist ? "wishlist-active" : ""}
              onClick={() => setShowWishlist(!showWishlist)}
              aria-label={showWishlist ? t("showAllProducts") : t("myWishlist")}
              title={showWishlist ? t("showAllProducts") : t("myWishlist")}
            >
              <Heart size={15} />
              {showWishlist ? t("showAllProducts") : t("myWishlist")}
            </button>

          </div>

        </div>

        {/* PRODUCT GRID */}
        <div className="featured-grid">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => (

              <div className="product-card" key={product.id}>

                <div className="product-image-container">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />

                  <span className="product-badge">
                    {t("featured")}
                  </span>

                  <button
  className={`wishlist-button ${
    wishlist.includes(product.id) ? "wishlisted" : ""
  }`}
  onClick={() => toggleWishlist(product.id)}
  aria-label={
    wishlist.includes(product.id)
      ? t("removeFromWishlist")
      : t("addToWishlist")
  }
  title={
    wishlist.includes(product.id)
      ? t("removeFromWishlist")
      : t("addToWishlist")
  }
>
  <Heart
    size={19}
    fill={
      wishlist.includes(product.id)
        ? "currentColor"
        : "none"
    }
  />
</button>

                </div>

                <div className="product-info">

                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <div className="product-price">
                    {formatPriceRange(product)}
                    <span> / {t("unit")}</span>
                  </div>

                  <div className="product-detail">
                    <span>{t("minimumOrder")}</span>
                    <strong>{product.moq}</strong>
                  </div>

                  <div className="product-supplier">

                    <ShieldCheck size={15} />

                    <span>{product.supplier}</span>

                    {product.verified && (
                      <span className="verified-tag">{t("verified")}</span>
                    )}

                  </div>

                  <div className="product-country">
                    <MapPin size={14} />
                    {product.country}
                  </div>

                  <div className="product-actions">

                    <button
                      className="details-button"
                      onClick={() => openProduct(product)}
                    >
                      {t("viewDetails")}
                    </button>

                    <button
                      className={`compare-button ${
                        compareList.includes(product.id)
                          ? "compare-selected"
                          : ""
                      }`}
                      onClick={() => toggleCompare(product)}
                    >
                      <GitCompareArrows size={14} />
                      {compareList.includes(product.id)
                        ? t("selected")
                         : t("compare")}
                    </button>

                    <button
                      className="inquiry-button"
                      onClick={() => handleInquiry(product)}
                    >
                      <ShoppingBag size={15} />
                      {t("enquire")}
                    </button>

                  </div>

                </div>

              </div>

            ))

          ) : (

            <div className="no-products">

              <Search size={35} />

              <h3>
                {showWishlist
                  ? t("emptyWishlist")
                  : t("noProductsFound")}
              </h3>

              <p>
                {showWishlist
                  ? t("emptyWishlistDescription")
                  : t("changeSearchFilters")}
              </p>

              <button onClick={resetFilters}>
                {t("clearAllFilters")}
              </button>

            </div>

          )}

        </div>

        {/* RECENTLY VIEWED PRODUCTS */}
        {recentlyViewed.length > 0 && (

          <div className="recently-viewed-section">

            <div className="recent-heading">
              <div>
                <span className="section-label">{t("yourActivity")}</span>
                <h2>{t("recentlyViewed")}</h2>
              </div>
            </div>

            <div className="recent-products-grid">

              {recentlyViewed.map((id) => {

                const product = products.find(
                  (item) => item.id === id
                );

                if (!product) return null;

                return (

                  <div
                    className="recent-product-card"
                    key={product.id}
                    onClick={() => openProduct(product)}
                  >

                    <img
                      src={product.image}
                      alt={product.name}
                    />

                    <div>
                      <h4>{product.name}</h4>
                      <span>{formatPriceRange(product)}</span>
                    </div>

                  </div>

                );
              })}

            </div>

          </div>

        )}

        {/* COMPARISON BAR */}
        {compareList.length > 0 && (

          <div className="comparison-bar">

            <div>
              <strong>
                {compareList.length} {t("productsSelected")}
              </strong>

              <span>
                {t("chooseThreeToCompare")}
              </span>
            </div>

            <button
              onClick={() => setShowComparison(true)}
              disabled={compareList.length < 2}
            >
              <GitCompareArrows size={16} />
              {t("compareNow")}
            </button>

            <button
              className="clear-compare"
              onClick={() => setCompareList([])}
            >
              {t("clear")}
            </button>

          </div>

        )}

      </div>

      {/* PRODUCT DETAILS MODAL */}
      {selectedProduct && (

        <div
          className="product-modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >

          <div
            className="product-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
            >
              <X size={21} />
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div className="modal-content">

              <span className="product-category">
                {selectedProduct.category}
              </span>

              <h2>{selectedProduct.name}</h2>

              <p>{selectedProduct.description}</p>

              <h3>{formatPriceRange(selectedProduct)}</h3>

              <div className="modal-details">

  <h3>{t("productInformation")}</h3>

  <div className="specification-grid">

    <div className="specification-item">
      <span>{t("productCategory")}</span>
      <strong>{selectedProduct.category}</strong>
    </div>

    <div className="specification-item">
      <span>{t("indicativePrice")}</span>
      <strong>{formatPriceRange(selectedProduct)}</strong>
    </div>

    <div className="specification-item">
      <span>{t("minimumOrderQuantity")}</span>
      <strong>{selectedProduct.moq}</strong>
    </div>

    <div className="specification-item">
      <span>{t("supplier")}</span>
      <strong>{selectedProduct.supplier}</strong>
    </div>

    <div className="specification-item">
      <span>{t("countryOfOrigin")}</span>
      <strong>{selectedProduct.country}</strong>
    </div>

    <div className="specification-item">
      <span>{t("supplierStatus")}</span>
      <strong>
        {selectedProduct.verified
          ? t("demoVerifiedStatus")
          : t("notVerified")}
      </strong>
    </div>

  </div>

  <div className="additional-product-information">

    <h4>{t("technicalSpecifications")}</h4>
  <p>{selectedProduct.specifications}</p>

    <h4>{t("certificationsCompliance")}</h4>
  <p>{selectedProduct.certifications}</p>
  <p>{selectedProduct.compliance}</p>
   <h4>{t("packagingCustomization")}</h4>
  <p>{selectedProduct.packaging}</p>

   <h4>{t("productAvailability")}</h4>
  <p>{selectedProduct.availability}</p>

  </div>

</div>

<button
  className="data-sheet-button"
  onClick={() => handleDownloadDataSheet(selectedProduct)}
>
  <FileText size={16} />
  {t("downloadProductDataSheet")}
</button>

              <button
                className="inquiry-button modal-inquiry"
                onClick={() =>
                  setMessage(
                    `${t("enquiryRequestInitiated")} ${selectedProduct.name}`
                  )
                }
              >
                Send Enquiry
              </button>

              {message && (
                <div className="inquiry-message">
                  {message}
                </div>
              )}

            </div>

          </div>

        </div>

      )}

      {/* PRODUCT COMPARISON MODAL */}
      {showComparison && (

        <div
          className="comparison-modal-overlay"
          onClick={() => setShowComparison(false)}
        >

          <div
            className="comparison-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="comparison-modal-heading">

              <div>
                <span className="section-label">{t("productDiscovery")}</span>
                <h2>{t("compareProducts")}</h2>
              </div>

              <button
                className="modal-close"
                onClick={() => setShowComparison(false)}
              >
                <X size={21} />
              </button>

            </div>

            <div className="comparison-table-wrapper">

              <table className="comparison-table">

                <thead>
                  <tr>
                    <th>{t("productDetails")}</th>

                    {comparisonProducts.map((product) => (
                      <th key={product.id}>
                        {product.name}
                      </th>
                    ))}

                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>{t("category")}</td>
                    {comparisonProducts.map((product) => (
                      <td key={product.id}>{product.category}</td>
                    ))}
                  </tr>

                  <tr>
  <td>{t("price")}</td>
  {comparisonProducts.map((product) => (
    <td key={product.id}>
      {formatPriceRange(product)}
    </td>
  ))}
</tr>

                  <tr>
                    <td>{t("minimumOrder")}</td>
                    {comparisonProducts.map((product) => (
                      <td key={product.id}>{product.moq}</td>
                    ))}
                  </tr>

                  <tr>
                    <td>{t("supplier")}</td>
                    {comparisonProducts.map((product) => (
                      <td key={product.id}>{product.supplier}</td>
                    ))}
                  </tr>

                  <tr>
                    <td>{t("country")}</td>
                    {comparisonProducts.map((product) => (
                      <td key={product.id}>{product.country}</td>
                    ))}
                  </tr>

                  <tr>
                    <td>{t("verifiedSupplier")}</td>
                    {comparisonProducts.map((product) => (
                      <td key={product.id}>
                        {product.verified ? t("yes") : t("no")}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td>Action</td>

                    {comparisonProducts.map((product) => (
                      <td key={product.id}>
                        <button
                          className="remove-compare"
                          onClick={() => toggleCompare(product)}
                        >
                          {t("remove")}
                        </button>
                      </td>
                    ))}

                  </tr>

                </tbody>

              </table>

            </div>

            <div className="comparison-modal-footer">

              <span>
                {t("demoComparisonNotice")}
              </span>

              <button
                onClick={() => setShowComparison(false)}
              >
                {t("done")}
              </button>

            </div>

          </div>

        </div>

      )}

    </section>
  );
}

export default FeaturedProducts;