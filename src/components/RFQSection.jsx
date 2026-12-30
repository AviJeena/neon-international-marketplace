import { useState } from "react";
import {
  FileText,
  Package,
  MapPin,
  Send,
  CheckCircle,
  ShieldCheck,
  X
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./RFQSection.css";

function RFQSection() {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    product: "",
    purchaseType: "Bulk Purchase",
    sourcingPreference: "Any Country",
    tradeRequirements: "",
    hsCode: "",
    incoterm: "FOB",
    shippingMethod: "Sea Freight",
    customsDocumentation: "",
    paymentMethod: "To Be Discussed",
    qualityRequirements: "",
    buyerName: "",
    buyerEmail: "",
    companyName: "",
    buyerPhone: "",
    category: "",
    quantity: "",
    unit: "Pieces",
    targetPrice: "",
    country: "",
    deliveryLocation: "",
    description: ""
  });

  const [documentFiles, setDocumentFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ""
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.product.trim()) {
      newErrors.product = t("rfqErrorProduct");
    }

    if (!formData.category) {
      newErrors.category = t("rfqErrorCategory");
    }

    if (!formData.quantity || Number(formData.quantity) <= 0) {
      newErrors.quantity = t("rfqErrorQuantity");
    }

    if (formData.targetPrice && Number(formData.targetPrice) < 0) {
      newErrors.targetPrice = t("rfqErrorPrice");
    }

    if (!formData.country.trim()) {
      newErrors.country = t("rfqErrorCountry");
    }

    if (!formData.deliveryLocation.trim()) {
      newErrors.deliveryLocation = t("rfqErrorLocation");
    }

    if (!formData.description.trim()) {
      newErrors.description = t("rfqErrorDescription");
    }

    if (!formData.buyerName.trim()) {
      newErrors.buyerName = t("rfqErrorBuyerName");
    }

    if (!formData.buyerEmail.trim()) {
      newErrors.buyerEmail = t("rfqErrorEmail");
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.buyerEmail)
    ) {
      newErrors.buyerEmail = t("rfqErrorValidEmail");
    }

    if (!formData.buyerPhone.trim()) {
      newErrors.buyerPhone = t("rfqErrorPhone");
    } else if (!/^[+]?[\d\s()-]{7,20}$/.test(formData.buyerPhone)) {
      newErrors.buyerPhone = t("rfqErrorValidPhone");
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Frontend demonstration only.
    // No data is sent to a server.
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      product: "",
      purchaseType: "Bulk Purchase",
      sourcingPreference: "Any Country",
      tradeRequirements: "",
      hsCode: "",
      incoterm: "FOB",
      shippingMethod: "Sea Freight",
      customsDocumentation: "",
      paymentMethod: "To Be Discussed",
      qualityRequirements: "",
      buyerName: "",
      buyerEmail: "",
      companyName: "",
      buyerPhone: "",
      category: "",
      quantity: "",
      unit: "Pieces",
      targetPrice: "",
      country: "",
      deliveryLocation: "",
      description: ""
    });

    setErrors({});
    setSubmitted(false);
    setDocumentFiles([]);
  };

  const categories = [
    ["Electronics", "rfqElectronics"],
    ["Textiles", "rfqTextiles"],
    ["Machinery", "rfqMachinery"],
    ["Furniture", "rfqFurniture"],
    ["Agriculture", "rfqAgriculture"],
    ["Healthcare", "rfqHealthcare"],
    ["Automotive", "rfqAutomotive"],
    ["Packaging", "rfqPackaging"]
  ];

  const units = [
    "Pieces",
    "Units",
    "Kilograms",
    "Tons",
    "Meters",
    "Sets",
    "Boxes",
    "Litres"
  ];

  const unitLabels = {
    Pieces: "rfqPieces",
    Units: "rfqUnits",
    Kilograms: "rfqKilograms",
    Tons: "rfqTons",
    Meters: "rfqMeters",
    Sets: "rfqSets",
    Boxes: "rfqBoxes",
    Litres: "rfqLitres"
  };

  const categoryLabels = {
    Electronics: "rfqElectronics",
    Textiles: "rfqTextiles",
    Machinery: "rfqMachinery",
    Furniture: "rfqFurniture",
    Agriculture: "rfqAgriculture",
    Healthcare: "rfqHealthcare",
    Automotive: "rfqAutomotive",
    Packaging: "rfqPackaging"
  };

  return (
    <section className="rfq-section" id="rfq-section">
      <div className="rfq-container">

        {/* LEFT INFORMATION PANEL */}

        <div className="rfq-information">

          <span className="section-label">
            {t("rfqBuyerSolutions")}
          </span>

          <h2>
            {t("rfqRequestFor")}
            <span> {t("rfqQuotation")}</span>
          </h2>

          <p>{t("rfqIntroduction")}</p>

          <div className="rfq-benefits">

            <div>
              <span className="rfq-benefit-icon">
                <Package size={21} />
              </span>

              <div>
                <h4>{t("rfqDetailedRequirements")}</h4>
                <p>{t("rfqDetailedDescription")}</p>
              </div>
            </div>

            <div>
              <span className="rfq-benefit-icon">
                <MapPin size={21} />
              </span>

              <div>
                <h4>{t("rfqGlobalSourcing")}</h4>
                <p>{t("rfqGlobalDescription")}</p>
              </div>
            </div>

            <div>
              <span className="rfq-benefit-icon">
                <ShieldCheck size={21} />
              </span>

              <div>
                <h4>{t("rfqOrganizedEnquiries")}</h4>
                <p>{t("rfqOrganizedDescription")}</p>
              </div>
            </div>

          </div>

          <div className="rfq-note">
            <FileText size={19} />
            <span>{t("rfqNote")}</span>
          </div>

        </div>

        {/* RFQ FORM */}

        <div className="rfq-form-card">

          {!submitted ? (
            <>

              <div className="rfq-form-heading">
                <div>
                  <h3>{t("rfqFormHeading")}</h3>
                  <p>{t("rfqFormSubheading")}</p>
                </div>

                <FileText size={25} />
              </div>

              <form onSubmit={handleSubmit} noValidate>

                {/* PRODUCT NAME */}

                <div className="rfq-field">
                  <label>
                    {t("rfqProductName")} <span>*</span>
                  </label>

                  <input
                    type="text"
                    name="product"
                    placeholder={t("rfqProductPlaceholder")}
                    value={formData.product}
                    onChange={handleChange}
                  />

                  {errors.product && <small>{errors.product}</small>}
                </div>

                {/* PURCHASE TYPE */}

                <div className="rfq-field">
                  <label>{t("rfqPurchaseType")}</label>

                  <select
                    name="purchaseType"
                    value={formData.purchaseType}
                    onChange={handleChange}
                  >
                    <option value="Bulk Purchase">{t("rfqBulkPurchase")}</option>
                    <option value="Regular Purchase">{t("rfqRegularPurchase")}</option>
                    <option value="Recurring Order">{t("rfqRecurringOrder")}</option>
                    <option value="Sample Order">{t("rfqSampleOrder")}</option>
                  </select>
                </div>

                {/* SOURCING PREFERENCE */}

                <div className="rfq-field">
                  <label>{t("rfqSourcingPreference")}</label>

                  <select
                    name="sourcingPreference"
                    value={formData.sourcingPreference}
                    onChange={handleChange}
                  >
                    <option value="Any Country">{t("rfqAnyCountry")}</option>
                    <option value="India">{t("indiaCountry")}</option>
                    <option value="China">{t("chinaCountry")}</option>
                    <option value="USA">{t("usaCountry")}</option>
                    <option value="Germany">{t("germanyCountry")}</option>
                    <option value="Vietnam">{t("vietnamCountry")}</option>
                    <option value="Other Countries">{t("rfqOtherCountries")}</option>
                  </select>
                </div>

                {/* INTERNATIONAL TRADE REQUIREMENTS */}

                <div className="rfq-field">
                  <label>{t("rfqTradeRequirements")}</label>

                  <textarea
                    name="tradeRequirements"
                    rows="3"
                    placeholder={t("rfqTradePlaceholder")}
                    value={formData.tradeRequirements}
                    onChange={handleChange}
                  />
                </div>

                {/* HS CODE */}

                <div className="rfq-field">
                  <label>{t("rfqHSCode")}</label>

                  <input
                    type="text"
                    name="hsCode"
                    placeholder={t("rfqHSPlaceholder")}
                    value={formData.hsCode}
                    onChange={handleChange}
                  />

                  <small>{t("rfqHSDescription")}</small>
                </div>

                {/* INCOTERMS */}

                <div className="rfq-field">
                  <label>{t("rfqIncoterm")}</label>

                  <select
                    name="incoterm"
                    value={formData.incoterm}
                    onChange={handleChange}
                  >
                    <option value="EXW">EXW - Ex Works</option>
                    <option value="FCA">FCA - Free Carrier</option>
                    <option value="FOB">FOB - Free on Board</option>
                    <option value="CFR">CFR - Cost and Freight</option>
                    <option value="CIF">CIF - Cost, Insurance and Freight</option>
                    <option value="CPT">CPT - Carriage Paid To</option>
                    <option value="CIP">CIP - Carriage and Insurance Paid To</option>
                    <option value="DAP">DAP - Delivered at Place</option>
                    <option value="DPU">DPU - Delivered at Place Unloaded</option>
                    <option value="DDP">DDP - Delivered Duty Paid</option>
                  </select>
                </div>

                {/* SHIPPING METHOD */}

                <div className="rfq-field">
                  <label>{t("rfqShippingMethod")}</label>

                  <select
                    name="shippingMethod"
                    value={formData.shippingMethod}
                    onChange={handleChange}
                  >
                    <option value="Sea Freight">{t("rfqSeaFreight")}</option>
                    <option value="Air Freight">{t("rfqAirFreight")}</option>
                    <option value="Road Transport">{t("rfqRoadTransport")}</option>
                    <option value="Rail Freight">{t("rfqRailFreight")}</option>
                    <option value="Express Courier">{t("rfqExpressCourier")}</option>
                    <option value="Not Decided">{t("rfqNotDecided")}</option>
                  </select>
                </div>

                {/* CUSTOMS & DOCUMENTATION */}

                <div className="rfq-field">
                  <label>{t("rfqCustomsDocumentation")}</label>

                  <textarea
                    name="customsDocumentation"
                    rows="3"
                    placeholder={t("rfqCustomsPlaceholder")}
                    value={formData.customsDocumentation}
                    onChange={handleChange}
                  />
                </div>

                {/* PAYMENT METHOD */}

                <div className="rfq-field">
                  <label>{t("rfqPaymentMethod")}</label>

                  <select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                  >
                    <option value="To Be Discussed">{t("rfqToDiscuss")}</option>
                    <option value="Bank Transfer (T/T)">{t("rfqBankTransfer")}</option>
                    <option value="Letter of Credit (L/C)">{t("rfqLetterCredit")}</option>
                    <option value="Documentary Collection">{t("rfqDocumentaryCollection")}</option>
                    <option value="Cash in Advance">{t("rfqCashAdvance")}</option>
                    <option value="Open Account">{t("rfqOpenAccount")}</option>
                    <option value="Escrow">{t("rfqEscrow")}</option>
                  </select>
                </div>

                {/* QUALITY REQUIREMENTS */}

                <div className="rfq-field">
                  <label>{t("rfqQualityRequirements")}</label>

                  <textarea
                    name="qualityRequirements"
                    rows="3"
                    placeholder={t("rfqQualityPlaceholder")}
                    value={formData.qualityRequirements}
                    onChange={handleChange}
                  />
                </div>

                {/* DOCUMENT UPLOAD */}

                <div className="rfq-field">
                  <label>{t("rfqUploadDocuments")}</label>

                  <input
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                    onChange={(e) =>
                      setDocumentFiles(Array.from(e.target.files))
                    }
                  />

                  <small>{t("rfqUploadDescription")}</small>

                  {documentFiles.length > 0 && (
                    <div className="rfq-uploaded-files">
                      <strong>{t("rfqSelectedDocuments")}</strong>

                      {documentFiles.map((file, index) => (
                        <div
                          key={`${file.name}-${index}`}
                          className="rfq-file-item"
                        >
                          <span>📄 {file.name}</span>

                          <button
                            type="button"
                            onClick={() =>
                              setDocumentFiles((prev) =>
                                prev.filter((_, i) => i !== index)
                              )
                            }
                            aria-label={`${t("rfqRemove")} ${file.name}`}
                          >
                            <X size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* BUYER CONTACT INFORMATION */}

                <div className="rfq-field">
                  <label>
                    {t("rfqBuyerName")} <span>*</span>
                  </label>

                  <input
                    type="text"
                    name="buyerName"
                    placeholder={t("rfqBuyerNamePlaceholder")}
                    value={formData.buyerName}
                    onChange={handleChange}
                  />

                  {errors.buyerName && (
                    <small className="rfq-error">{errors.buyerName}</small>
                  )}
                </div>

                <div className="rfq-field">
                  <label>
                    {t("rfqBusinessEmail")} <span>*</span>
                  </label>

                  <input
                    type="email"
                    name="buyerEmail"
                    placeholder={t("rfqEmailPlaceholder")}
                    value={formData.buyerEmail}
                    onChange={handleChange}
                  />

                  {errors.buyerEmail && (
                    <small className="rfq-error">{errors.buyerEmail}</small>
                  )}
                </div>

                <div className="rfq-field">
                  <label>{t("rfqCompanyName")}</label>

                  <input
                    type="text"
                    name="companyName"
                    placeholder={t("rfqCompanyPlaceholder")}
                    value={formData.companyName}
                    onChange={handleChange}
                  />
                </div>

                <div className="rfq-field">
                  <label>
                    {t("rfqPhoneNumber")} <span>*</span>
                  </label>

                  <input
                    type="tel"
                    name="buyerPhone"
                    placeholder={t("rfqPhonePlaceholder")}
                    value={formData.buyerPhone}
                    onChange={handleChange}
                  />

                  {errors.buyerPhone && (
                    <small className="rfq-error">{errors.buyerPhone}</small>
                  )}
                </div>

                {/* CATEGORY */}

                <div className="rfq-field">
                  <label>
                    {t("rfqProductCategory")} <span>*</span>
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="">{t("rfqSelectCategory")}</option>

                    {categories.map(([value, key]) => (
                      <option key={value} value={value}>
                        {t(key)}
                      </option>
                    ))}
                  </select>

                  {errors.category && <small>{errors.category}</small>}
                </div>

                {/* QUANTITY AND UNIT */}

                <div className="rfq-two-columns">

                  <div className="rfq-field">
                    <label>
                      {t("rfqRequiredQuantity")} <span>*</span>
                    </label>

                    <input
                      type="number"
                      name="quantity"
                      min="1"
                      placeholder={t("rfqQuantityPlaceholder")}
                      value={formData.quantity}
                      onChange={handleChange}
                    />

                    {errors.quantity && <small>{errors.quantity}</small>}
                  </div>

                  <div className="rfq-field">
                    <label>{t("rfqUnit")}</label>

                    <select
                      name="unit"
                      value={formData.unit}
                      onChange={handleChange}
                    >
                      {units.map((unit) => (
                        <option key={unit} value={unit}>
                          {t(unitLabels[unit])}
                        </option>
                      ))}
                    </select>
                  </div>

                </div>

                {/* TARGET PRICE */}

                <div className="rfq-field">
                  <label>{t("rfqTargetPrice")}</label>

                  <input
                    type="number"
                    name="targetPrice"
                    min="0"
                    placeholder={t("rfqOptional")}
                    value={formData.targetPrice}
                    onChange={handleChange}
                  />

                  {errors.targetPrice && <small>{errors.targetPrice}</small>}
                </div>

                {/* COUNTRY */}

                <div className="rfq-field">
                  <label>
                    {t("rfqYourCountry")} <span>*</span>
                  </label>

                  <input
                    type="text"
                    name="country"
                    placeholder={t("rfqCountryPlaceholder")}
                    value={formData.country}
                    onChange={handleChange}
                  />

                  {errors.country && <small>{errors.country}</small>}
                </div>

                {/* DELIVERY LOCATION */}

                <div className="rfq-field">
                  <label>
                    {t("rfqDeliveryLocation")} <span>*</span>
                  </label>

                  <input
                    type="text"
                    name="deliveryLocation"
                    placeholder={t("rfqLocationPlaceholder")}
                    value={formData.deliveryLocation}
                    onChange={handleChange}
                  />

                  {errors.deliveryLocation && (
                    <small>{errors.deliveryLocation}</small>
                  )}
                </div>

                {/* DESCRIPTION */}

                <div className="rfq-field">
                  <label>
                    {t("rfqProductRequirements")} <span>*</span>
                  </label>

                  <textarea
                    name="description"
                    rows="4"
                    placeholder={t("rfqDescriptionPlaceholder")}
                    value={formData.description}
                    onChange={handleChange}
                  />

                  {errors.description && <small>{errors.description}</small>}
                </div>

                <button
                  type="submit"
                  className="rfq-submit-button"
                >
                  {t("rfqSubmitRequest")}
                  <Send size={17} />
                </button>

                <p className="rfq-form-disclaimer">
                  {t("rfqFormDisclaimer")}
                </p>

              </form>
            </>
          ) : (

            /* SUCCESS MESSAGE */

            <div className="rfq-success">

              <div className="rfq-success-icon">
                <CheckCircle size={45} />
              </div>

              <span className="section-label">
                {t("rfqRequestCreated")}
              </span>

              <h3>{t("rfqSuccessHeading")}</h3>

              <p>{t("rfqSuccessDescription")}</p>

              <div className="rfq-success-details">

                <div>
                  <span>{t("rfqPurchaseType")}</span>
                  <strong>
                    {t(
                      {
                        "Bulk Purchase": "rfqBulkPurchase",
                        "Regular Purchase": "rfqRegularPurchase",
                        "Recurring Order": "rfqRecurringOrder",
                        "Sample Order": "rfqSampleOrder"
                      }[formData.purchaseType]
                    )}
                  </strong>
                </div>

                <div>
                  <span>{t("rfqSourcingPreference")}</span>
                  <strong>
                    {t(
                      {
                        "Any Country": "rfqAnyCountry",
                        India: "indiaCountry",
                        China: "chinaCountry",
                        USA: "usaCountry",
                        Germany: "germanyCountry",
                        Vietnam: "vietnamCountry",
                        "Other Countries": "rfqOtherCountries"
                      }[formData.sourcingPreference]
                    )}
                  </strong>
                </div>

                <div>
                  <span>{t("rfqTradeRequirements")}</span>
                  <strong>
                    {formData.tradeRequirements.trim() || t("rfqNotSpecified")}
                  </strong>
                </div>

                <div>
                  <span>{t("rfqHSCode")}</span>
                  <strong>{formData.hsCode.trim() || t("rfqNotProvided")}</strong>
                </div>

                <div>
                  <span>{t("rfqIncoterm")}</span>
                  <strong>{formData.incoterm}</strong>
                </div>

                <div>
                  <span>{t("rfqShippingMethod")}</span>
                  <strong>
                    {t(
                      {
                        "Sea Freight": "rfqSeaFreight",
                        "Air Freight": "rfqAirFreight",
                        "Road Transport": "rfqRoadTransport",
                        "Rail Freight": "rfqRailFreight",
                        "Express Courier": "rfqExpressCourier",
                        "Not Decided": "rfqNotDecided"
                      }[formData.shippingMethod]
                    )}
                  </strong>
                </div>

                <div>
                  <span>{t("rfqCustomsDocumentation")}</span>
                  <strong>
                    {formData.customsDocumentation.trim() || t("rfqNotSpecified")}
                  </strong>
                </div>

                <div>
                  <span>{t("rfqPaymentMethod")}</span>
                  <strong>
                    {t(
                      {
                        "To Be Discussed": "rfqToDiscuss",
                        "Bank Transfer (T/T)": "rfqBankTransfer",
                        "Letter of Credit (L/C)": "rfqLetterCredit",
                        "Documentary Collection": "rfqDocumentaryCollection",
                        "Cash in Advance": "rfqCashAdvance",
                        "Open Account": "rfqOpenAccount",
                        Escrow: "rfqEscrow"
                      }[formData.paymentMethod]
                    )}
                  </strong>
                </div>

                <div>
                  <span>{t("rfqQualityRequirements")}</span>
                  <strong>
                    {formData.qualityRequirements.trim() || t("rfqNotSpecified")}
                  </strong>
                </div>

                <div>
                  <span>{t("rfqBuyerName")}</span>
                  <strong>{formData.buyerName}</strong>
                </div>

                <div>
                  <span>{t("rfqBusinessEmail")}</span>
                  <strong>{formData.buyerEmail}</strong>
                </div>

                <div>
                  <span>{t("rfqCompanyName")}</span>
                  <strong>{formData.companyName.trim() || t("rfqNotProvided")}</strong>
                </div>

                <div>
                  <span>{t("rfqPhoneNumber")}</span>
                  <strong>{formData.buyerPhone}</strong>
                </div>

                <div>
                  <span>{t("rfqProductName")}</span>
                  <strong>{formData.product}</strong>
                </div>

                <div>
                  <span>{t("rfqProductCategory")}</span>
                  <strong>
                    {t(categoryLabels[formData.category])}
                  </strong>
                </div>

                <div>
                  <span>{t("rfqRequiredQuantity")}</span>
                  <strong>
                    {formData.quantity} {t(unitLabels[formData.unit])}
                  </strong>
                </div>

                <div>
                  <span>{t("rfqYourCountry")}</span>
                  <strong>{formData.country}</strong>
                </div>

                <div>
                  <span>{t("rfqDeliveryLocation")}</span>
                  <strong>{formData.deliveryLocation}</strong>
                </div>

                {formData.targetPrice && (
                  <div>
                    <span>{t("rfqTargetPrice")}</span>
                    <strong>${formData.targetPrice}</strong>
                  </div>
                )}

                <div>
                  <span>{t("rfqSupportingDocuments")}</span>
                  <strong>
                    {documentFiles.length > 0
                      ? documentFiles.map((file) => file.name).join(", ")
                      : t("rfqNoDocuments")}
                  </strong>
                </div>

              </div>

              <p className="rfq-demo-notice">
                {t("rfqDemoNotice")}
              </p>

              <button
                className="rfq-submit-button"
                onClick={resetForm}
              >
                {t("rfqCreateAnother")}
                <X size={17} />
              </button>

            </div>
          )}

        </div>
      </div>
    </section>
  );
}

export default RFQSection;