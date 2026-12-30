import {
  BrainCircuit,
  Search,
  Languages,
  Sparkles,
  Image,
  MessageSquare,
  ArrowRight,
  Zap
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./AIFeatures.css";

function AIFeatures() {
  const { t } = useLanguage();

  const aiFeatures = [
    {
      icon: BrainCircuit,
      title: "aiRecommendations",
      description: "aiRecommendationsDesc",
      tag: "aiSmartSuggestions"
    },
    {
      icon: Search,
      title: "aiIntelligentSearch",
      description: "aiIntelligentSearchDesc",
      tag: "aiSmartSearch"
    },
    {
      icon: Languages,
      title: "aiMultiLanguage",
      description: "aiMultiLanguageDesc",
      tag: "aiGlobalAccess"
    },
    {
      icon: Image,
      title: "aiVisualDiscovery",
      description: "aiVisualDiscoveryDesc",
      tag: "aiImageDiscovery"
    },
    {
      icon: MessageSquare,
      title: "aiTradeAssistant",
      description: "aiTradeAssistantDesc",
      tag: "aiAssistantTag"
    },
    {
      icon: Sparkles,
      title: "aiSourcingInsights",
      description: "aiSourcingInsightsDesc",
      tag: "aiSmartInsights"
    }
  ];

  return (
    <section className="ai-features-section" id="ai-features">
      <div className="ai-container">

        <div className="ai-heading">
          <span className="ai-tag">
            {t("aiSmarterTrade")}
          </span>

          <h2>{t("aiHeading")}</h2>

          <p>{t("aiIntroduction")}</p>
        </div>

        <div className="ai-content">

          <div className="ai-intro">
            <div className="ai-intro-icon">
              <BrainCircuit size={34} />
              <span>
                <Zap size={15} />
              </span>
            </div>

            <h3>{t("aiIntroHeading")}</h3>

            <p>{t("aiIntroDescription")}</p>

            <div className="ai-intro-points">
              <div>
                <Sparkles size={17} />
                {t("aiPersonalizedDiscovery")}
              </div>

              <div>
                <Search size={17} />
                {t("aiFasterExploration")}
              </div>

              <div>
                <Languages size={17} />
                {t("aiGlobalAccess")}
              </div>
            </div>

            <button
              className="ai-explore-btn"
              onClick={() =>
                alert(t("aiDemoAlert"))
              }
            >
              {t("aiExploreButton")}
              <ArrowRight size={17} />
            </button>
          </div>

          <div className="ai-grid">
            {aiFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div className="ai-card" key={index}>
                  <div className="ai-card-top">
                    <div className="ai-icon">
                      <Icon size={23} />
                    </div>

                    <span>{t(feature.tag)}</span>
                  </div>

                  <h3>{t(feature.title)}</h3>

                  <p>{t(feature.description)}</p>

                  <ArrowRight
                    className="ai-card-arrow"
                    size={18}
                  />
                </div>
              );
            })}
          </div>

        </div>

        <div className="ai-disclaimer">
          <Sparkles size={16} />
          {t("aiDisclaimer")}
        </div>

      </div>
    </section>
  );
}

export default AIFeatures;