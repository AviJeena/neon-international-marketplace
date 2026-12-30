import {
  Truck,
  ShieldCheck,
  FileCheck,
  CreditCard,
  Ship,
  Headphones,
  ArrowRight
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./TradeServices.css";

function TradeServices() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Truck,
      title: "tradeLogistics",
      description: "tradeLogisticsDesc",
      tag: "tradeGlobalDelivery"
    },
    {
      icon: ShieldCheck,
      title: "tradeAssurance",
      description: "tradeAssuranceDesc",
      tag: "tradeBuyerProtection"
    },
    {
      icon: FileCheck,
      title: "tradeAssistance",
      description: "tradeAssistanceDesc",
      tag: "tradeDocumentation"
    },
    {
      icon: CreditCard,
      title: "tradePayments",
      description: "tradePaymentsDesc",
      tag: "tradePaymentSolutions"
    },
    {
      icon: Ship,
      title: "tradeFreight",
      description: "tradeFreightDesc",
      tag: "tradeCargoServices"
    },
    {
      icon: Headphones,
      title: "tradeSupport",
      description: "tradeSupportDesc",
      tag: "trade24Support"
    }
  ];

  return (
    <section className="trade-services-section" id="trade-services">
      <div className="trade-container">

        <div className="trade-heading">
          <span className="trade-tag">
            {t("tradeGlobalSolutions")}
          </span>

          <h2>{t("tradeHeading")}</h2>

          <p>{t("tradeIntroduction")}</p>
        </div>

        <div className="trade-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div className="trade-card" key={index}>
                <div className="trade-card-top">
                  <div className="trade-icon">
                    <Icon size={26} />
                  </div>

                  <span className="trade-service-tag">
                    {t(service.tag)}
                  </span>
                </div>

                <h3>{t(service.title)}</h3>

                <p>{t(service.description)}</p>

                <button
                  className="trade-learn-more"
                  onClick={() =>
                    alert(
                      `${t(service.title)} – ${t("tradeDemoInformation")}`
                    )
                  }
                >
                  {t("tradeLearnMore")}
                  <ArrowRight size={16} />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default TradeServices;