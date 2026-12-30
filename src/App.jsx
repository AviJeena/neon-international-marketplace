import { LanguageProvider } from "./context/LanguageContext";
import FAQ from "./components/FAQ";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategorySection from "./components/CategorySection";
import FeaturedProducts from "./components/FeaturedProducts";
import SupplierSection from "./components/SupplierSection";
import RFQSection from "./components/RFQSection";
import IndustryCollections from "./components/IndustryCollections";
import TradeServices from "./components/TradeServices";
import TrustSection from "./components/TrustSection";
import AIFeatures from "./components/AIFeatures";
import BusinessEngagement from "./components/BusinessEngagement";
import DashboardIntegration from "./components/DashboardIntegration";
import Footer from "./components/Footer";
import ProductHighlights from "./components/ProductHighlights";
import GlobalTrade from "./components/GlobalTrade";
import ProductCollections from "./components/ProductCollections";
function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <Hero />
      <CategorySection />
      <FeaturedProducts />
      <ProductHighlights />
      <GlobalTrade />
      <ProductCollections />
      <SupplierSection />
      <RFQSection />
      <IndustryCollections />
      <TradeServices />
      <TrustSection />
      <AIFeatures />
      <BusinessEngagement />
      <DashboardIntegration />
      <FAQ />
      <Footer />
      
    </LanguageProvider>
  );
}

export default App;