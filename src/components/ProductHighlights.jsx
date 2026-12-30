import {
  Flame,
  TrendingUp,
  Sparkles,
  Clock,
  ArrowRight
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import products from "../data/products";
import "./ProductHighlights.css";

function ProductHighlights() {
  const { t } = useLanguage();

  const popularProducts = [products[0], products[2], products[5]];
  const trendingProducts = [products[1], products[4], products[0]];
  const newArrivals = [products[5], products[3], products[2]];
  const recommendedProducts = [products[4], products[1], products[3]];

  const sections = [
    {
      id: "popular-products",
      title: "popularProductsTitle",
      subtitle: "popularProductsSubtitle",
      label: "popularLabel",
      icon: Flame,
      items: popularProducts
    },
    {
      id: "trending-products",
      title: "trendingProductsTitle",
      subtitle: "trendingProductsSubtitle",
      label: "trendingLabel",
      icon: TrendingUp,
      items: trendingProducts
    },
    {
      id: "new-arrivals",
      title: "newArrivalsTitle",
      subtitle: "newArrivalsSubtitle",
      label: "newLabel",
      icon: Sparkles,
      items: newArrivals
    },
    {
      id: "recommended-products",
      title: "recommendedProductsTitle",
      subtitle: "recommendedProductsSubtitle",
      label: "recommendedLabel",
      icon: Clock,
      items: recommendedProducts
    }
  ];

  return (
    <section className="product-highlights">

      <div className="highlights-container">

        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <div
              className="highlight-group"
              id={section.id}
              key={section.id}
            >

              <div className="highlight-heading">

                <div className="highlight-heading-left">

                  <div className="highlight-icon">
                    <Icon size={23} />
                  </div>

                  <div>
                    <span className="highlight-label">
                      {t(section.label)}
                    </span>

                    <h2>{t(section.title)}</h2>

                    <p>{t(section.subtitle)}</p>
                  </div>

                </div>

                <a
                  href="#featured-products"
                  className="highlight-view-all"
                >
                  {t("viewAll")}
                  <ArrowRight size={17} />
                </a>

              </div>

              <div className="highlight-grid">

                {section.items.map((product) => (

                  <div className="highlight-card" key={product.id}>

                    <div className="highlight-image">
                      <img
                        src={product.image}
                        alt={product.name}
                      />

                      <span>{t(section.label)}</span>
                    </div>

                    <div className="highlight-content">

                      <small>{t(product.category)}</small>

                      <h3>{product.name}</h3>

                      <p className="highlight-description">
                        {product.description}
                      </p>

                      <div className="highlight-price">
                        {product.price}
                      </div>

                      <div className="highlight-details">
                        <span>
                          {t("moqLabel")}: {product.moq}
                        </span>

                        <span>{t(product.country)}</span>
                      </div>

                      <div className="highlight-supplier">
                        {product.supplier}
                      </div>

                      <a href="#featured-products">
                        {t("exploreProduct")}
                        <ArrowRight size={15} />
                      </a>

                    </div>

                  </div>

                ))}

              </div>

            </div>
          );
        })}

        <p className="highlights-disclaimer">
          {t("highlightsDisclaimer")}
        </p>

      </div>

    </section>
  );
}

export default ProductHighlights;