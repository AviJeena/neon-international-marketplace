import {
  Cpu,
  Shirt,
  Factory,
  Armchair,
  Sprout,
  HeartPulse,
  Car,
  Package,
  FlaskConical,
  HardHat,
  House,
  Sparkles,
  Dumbbell,
  BookOpen,
  Sun,
  Gem,
  ArrowRight
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./CategorySection.css";

const categories = [
  {
    name: "electronicsCategory",
    description: "electronicsDescription",
    icon: Cpu
  },
  {
    name: "textilesCategory",
    description: "textilesDescription",
    icon: Shirt
  },
  {
    name: "machineryCategory",
    description: "machineryDescription",
    icon: Factory
  },
  {
    name: "furnitureCategory",
    description: "furnitureDescription",
    icon: Armchair
  },
  {
    name: "agricultureCategory",
    description: "agricultureDescription",
    icon: Sprout
  },
  {
    name: "healthcareCategory",
    description: "healthcareDescription",
    icon: HeartPulse
  },
  {
    name: "automotiveCategory",
    description: "automotiveDescription",
    icon: Car
  },
  {
    name: "packagingCategory",
    description: "packagingDescription",
    icon: Package
  },
  {
    name: "chemicalsCategory",
    description: "chemicalsDescription",
    icon: FlaskConical
  },
  {
    name: "constructionCategory",
    description: "constructionDescription",
    icon: HardHat
  },
  {
    name: "homeAppliancesCategory",
    description: "homeAppliancesDescription",
    icon: House
  },
  {
    name: "beautyCategory",
    description: "beautyDescription",
    icon: Sparkles
  },
  {
    name: "sportsCategory",
    description: "sportsDescription",
    icon: Dumbbell
  },
  {
    name: "officeCategory",
    description: "officeDescription",
    icon: BookOpen
  },
  {
    name: "renewableEnergyCategory",
    description: "renewableEnergyDescription",
    icon: Sun
  },
  {
    name: "metalsCategory",
    description: "metalsDescription",
    icon: Gem
  }
];

function CategorySection() {
  const { t } = useLanguage();

  return (
    <section className="category-section" id="product-categories">

      <div className="category-container">

        <div className="section-heading">
          <div>
            <span className="section-label">
              {t("exploreMarketplace")}
            </span>

            <h2>{t("exploreProductsCategory")}</h2>

            <p>
              {t("categorySectionDescription")}
            </p>
          </div>

          <button
            className="view-all-button"
            onClick={() =>
              document.getElementById("product-categories")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            {t("viewAllCategories")}
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="category-grid">

          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <div className="category-card" key={index}>

                <div className="category-icon">
                  <Icon size={27} strokeWidth={1.7} />
                </div>

                <h3>{t(category.name)}</h3>

                <p>{t(category.description)}</p>

                <div className="category-card-bottom">
                  <span>{t("exploreCategory")}</span>
                  <ArrowRight size={17} />
                </div>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default CategorySection;