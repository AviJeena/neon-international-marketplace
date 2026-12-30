# NEON International Marketplace

NEON International Marketplace is a modern, responsive B2B export and import marketplace frontend designed to help buyers explore products, discover suppliers, and submit sourcing enquiries.

The platform demonstrates an international trading environment with product discovery, supplier information, business engagement tools, and multilingual support.

## Features

- Responsive design for desktop, tablet, and mobile devices.
- Product browsing and category exploration.
- Product search and filtering.
- Product wishlist functionality.
- Product comparison.
- Multiple currency display options.
- Multilingual interface.
- Supplier discovery and filtering.
- Request for Quotation (RFQ) form with validation.
- Industry-specific product collections.
- International trade services section.
- Interactive FAQ accordion.
- Dashboard integration demonstration.
- Newsletter form validation.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Lucide React
- Framer Motion
- React Context API
- Browser LocalStorage

## Installation and Setup

### 1. Clone the repository

```bash
git clone <your-repository-link>
```

### 2. Navigate to the project directory

```bash
cd neon-marketplace
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## Project Structure

```text
neon-marketplace/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── CategorySection.jsx
│   │   ├── FeaturedProducts.jsx
│   │   ├── ProductHighlights.jsx
│   │   ├── GlobalTrade.jsx
│   │   ├── ProductCollections.jsx
│   │   ├── SupplierSection.jsx
│   │   ├── RFQSection.jsx
│   │   ├── IndustryCollections.jsx
│   │   ├── TradeServices.jsx
│   │   ├── TrustSection.jsx
│   │   ├── AIFeatures.jsx
│   │   ├── BusinessEngagement.jsx
│   │   ├── DashboardIntegration.jsx
│   │   ├── FAQ.jsx
│   │   └── Footer.jsx
│   │
│   ├── context/
│   │   └── LanguageContext.jsx
│   │
│   ├── data/
│   │   └── products.js
│   │
│   ├── App.jsx
│   ├── App.css
│   └── index.css
│
├── package.json
└── README.md
```

## Project Purpose

The purpose of NEON International Marketplace is to demonstrate how a B2B trading platform can provide an organized digital experience for product discovery, supplier exploration, and international sourcing enquiries.

## Current Limitations

This version is a frontend demonstration.

- RFQ submissions are not connected to a backend.
- Newsletter subscriptions are not sent to an email service.
- Supplier verification information is demonstration data.
- Currency conversion uses predefined rates rather than live exchange rates.
- Product and supplier information is sample data.

## Future Scope

- Backend integration using Node.js and Express.js.
- MongoDB database integration.
- User authentication and authorization.
- Real supplier registration and verification.
- Live currency exchange rate API.
- Functional RFQ management system.
- Payment gateway integration.
- Real-time enquiry notifications.
- Admin dashboard.

## License

This project is developed for educational and demonstration purposes.