import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "./FAQ.css";

function FAQ() {
  const { t } = useLanguage();

  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = [
    {
      question: "faqQuestion1",
      answer: "faqAnswer1"
    },
    {
      question: "faqQuestion2",
      answer: "faqAnswer2"
    },
    {
      question: "faqQuestion3",
      answer: "faqAnswer3"
    },
    {
      question: "faqQuestion4",
      answer: "faqAnswer4"
    },
    {
      question: "faqQuestion5",
      answer: "faqAnswer5"
    },
    {
      question: "faqQuestion6",
      answer: "faqAnswer6"
    },
    {
      question: "faqQuestion7",
      answer: "faqAnswer7"
    },
    {
      question: "faqQuestion8",
      answer: "faqAnswer8"
    },
    {
      question: "faqQuestion9",
      answer: "faqAnswer9"
    },
    {
      question: "faqQuestion10",
      answer: "faqAnswer10"
    }
  ];

  return (
    <section className="faq-section" id="faq-section">
      <div className="faq-container">

        <div className="faq-heading">
          <span className="faq-tag">
            {t("faqHelpCenter")}
          </span>

          <h2>{t("faqHeading")}</h2>

          <p>{t("faqIntroduction")}</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              className={`faq-item ${
                activeIndex === index ? "active" : ""
              }`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() =>
                  setActiveIndex(
                    activeIndex === index ? null : index
                  )
                }
                aria-expanded={activeIndex === index}
              >
                <span>{t(faq.question)}</span>

                <ChevronDown
                  size={20}
                  className="faq-icon"
                />
              </button>

              {activeIndex === index && (
                <div className="faq-answer">
                  <p>{t(faq.answer)}</p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;