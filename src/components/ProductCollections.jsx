import {
  Factory,
  Sprout,
  Cpu,
  Car,
  HeartPulse,
  ShoppingBag,
  ArrowRight
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import products from "../data/products";
import "./ProductCollections.css";

function ProductCollections() {
  const { t } = useLanguage();

  const collections = [
    {
      id: 1,
      title: "industrialCollectionTitle",
      description: "industrialCollectionDescription",
      icon: Factory,
      productIds: [3, 1],
      tag: "industrialTag"
    },
    {
      id: 2,
      title: "agricultureCollectionTitle",
      description: "agricultureCollectionDescription",
      icon: Sprout,
      productIds: [5],
      tag: "agricultureTag"
    },
    {
      id: 3,
      title: "electronicsCollectionTitle",
      description: "electronicsCollectionDescription",
      icon: Cpu,
      productIds: [1, 6],
      tag: "technologyTag"
    },
    {
      id: 4,
      title: "automotiveCollectionTitle",
      description: "automotiveCollectionDescription",
      icon: Car,
      productIds: [],
      tag: "automotiveTag"
    },
    {
      id: 5,
      title: "healthcareCollectionTitle",
      description: "healthcareCollectionDescription",
      icon: HeartPulse,
      productIds: [6],
      tag: "healthcareTag"
    },
    {
      id: 6,
      title: "consumerCollectionTitle",
      description: "consumerCollectionDescription",
      icon: ShoppingBag,
      productIds: [2, 4],
      tag: "lifestyleTag"
    }
  ];

  return (
    <section className="product-collections-section">

      <div className="product-collections-container">

        <div className="product-collections-heading">
          <span>{t("exploreProductIndustries")}</span>

          <h2>
            {t("productsAcross")}
            <span> {t("globalIndustries")}</span>
          </h2>

          <p>
            {t("productCollectionsDescription")}
          </p>
        </div>

        <div className="product-collections-grid">

          {collections.map((collection) => {
            const Icon = collection.icon;

            const collectionProducts = products.filter((product) =>
              collection.productIds.includes(product.id)
            );

            return (
              <div
                className="product-collection-card"
                key={collection.id}
              >

                <div className="product-collection-top">

                  <div className="product-collection-icon">
                    <Icon size={25} />
                  </div>

                  <span>{t(collection.tag)}</span>

                </div>

                <h3>{t(collection.title)}</h3>

                <p>{t(collection.description)}</p>

                <div className="collection-products">

                  {collectionProducts.length > 0 ? (
                    collectionProducts.map((product) => (
                      <div
                        className="collection-product"
                        key={product.id}
                      >

                        <img
                          src={product.image}
                          alt={product.name}
                        />

                        <div>
                          <strong>{product.name}</strong>
                          <small>{product.price}</small>
                        </div>

                      </div>
                    ))
                  ) : (
                    <div className="collection-empty">
                      {t("productListingsComingSoon")}
                    </div>
                  )}

                </div>

                <a href="#featured-products">
                  {t("exploreCollection")}
                  <ArrowRight size={16} />
                </a>

              </div>
            );
          })}

        </div>

        <p className="collections-disclaimer">
          {t("collectionsDisclaimer")}
        </p>

      </div>

    </section>
  );
}

export default ProductCollections;