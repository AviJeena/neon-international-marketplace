import { useState } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  FileText,
  Clock,
  GitCompareArrows,
  ClipboardList,
  Boxes,
  MessageSquare,
  Receipt
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./DashboardIntegration.css";

function DashboardIntegration() {
  const { t } = useLanguage();

  const [activeTab, setActiveTab] = useState("buyer");

  const savedProducts = JSON.parse(
    localStorage.getItem("neon-wishlist") || "[]"
  );

  const recentlyViewed = JSON.parse(
    localStorage.getItem("neon-recently-viewed") || "[]"
  );

  const buyerItems = [
    {
      icon: ShoppingBag,
      title: "dashboardSavedProducts",
      value: savedProducts.length,
      description: "dashboardSavedProductsDesc"
    },
    {
      icon: FileText,
      title: "dashboardSubmittedEnquiries",
      value: "02",
      description: "dashboardSubmittedEnquiriesDesc"
    },
    {
      icon: Clock,
      title: "dashboardPendingQuotations",
      value: "01",
      description: "dashboardPendingQuotationsDesc"
    },
    {
      icon: GitCompareArrows,
      title: "dashboardRecentlyViewed",
      value: recentlyViewed.length,
      description: "dashboardRecentlyViewedDesc"
    }
  ];

  const supplierItems = [
    {
      icon: Package,
      title: "dashboardProductListings",
      value: "12",
      description: "dashboardProductListingsDesc"
    },
    {
      icon: Boxes,
      title: "dashboardInventoryItems",
      value: "08",
      description: "dashboardInventoryItemsDesc"
    },
    {
      icon: MessageSquare,
      title: "dashboardBuyerEnquiries",
      value: "05",
      description: "dashboardBuyerEnquiriesDesc"
    },
    {
      icon: Receipt,
      title: "dashboardQuotationRequests",
      value: "03",
      description: "dashboardQuotationRequestsDesc"
    }
  ];

  const items = activeTab === "buyer" ? buyerItems : supplierItems;

  return (
    <section className="dashboard-section" id="dashboard-section">
      <div className="dashboard-container">

        <div className="dashboard-heading">
          <span className="dashboard-tag">
            {t("dashboardBusinessManagement")}
          </span>

          <h2>{t("dashboardHeading")}</h2>

          <p>{t("dashboardIntroduction")}</p>
        </div>

        <div className="dashboard-panel">

          <div className="dashboard-top">
            <div className="dashboard-title">
              <LayoutDashboard size={23} />

              <div>
                <h3>{t("dashboardTitle")}</h3>
                <span>{t("dashboardOverview")}</span>
              </div>
            </div>

            <div className="dashboard-tabs">
              <button
                className={activeTab === "buyer" ? "active" : ""}
                onClick={() => setActiveTab("buyer")}
              >
                {t("dashboardBuyerTab")}
              </button>

              <button
                className={activeTab === "supplier" ? "active" : ""}
                onClick={() => setActiveTab("supplier")}
              >
                {t("dashboardSupplierTab")}
              </button>
            </div>
          </div>

          <div className="dashboard-grid">
            {items.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="dashboard-card" key={index}>
                  <div className="dashboard-card-icon">
                    <Icon size={22} />
                  </div>

                  <h4>{t(item.title)}</h4>

                  <strong>{item.value}</strong>

                  <p>{t(item.description)}</p>
                </div>
              );
            })}
          </div>

          <div className="dashboard-note">
            <ClipboardList size={18} />

            <span>{t("dashboardDemoNote")}</span>
          </div>

        </div>
      </div>
    </section>
  );
}

export default DashboardIntegration;