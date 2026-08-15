// Featured projects. `screenshots` point at placeholder assets generated
// with the project's own accent color — swap in real screenshots at the
// same paths/aspect ratio (16:10) when available.
export const projects = [
  {
    id: "buyease",
    name: "BuyEase",
    tagline: "E-Commerce Platform",
    file: "BuyEase.jsx",
    description:
      "Designed and developed a full-stack e-commerce platform that enables seamless online shopping workflows, including product discovery, cart management, checkout, order tracking, and administrative operations.Built with a scalable architecture separating customer-facing storefront features from admin management workflows, supporting efficient catalog handling, inventory control, and sales operations.",
    features: [
      "Product catalog with categories, variants, and search/filtering",
      "Cart, checkout, and order management with status tracking",
      "Role-based admin panel for inventory, pricing, and order fulfillment",
      "Secure authentication with password reset and session handling",
      "RESTful API layer decoupling the storefront from backend logic",
      "Optimized MySQL queries and indexing for catalog browsing at scale",
    ],
    technologies: ["Laravel", "React.js", "MySQL", "REST API", "Tailwind CSS"],
    screenshots: [
      { label: "Storefront", accent: "laravel" },
      { label: "Admin Dashboard", accent: "react" },
    ],
    github: "https://github.com/ASHIF1208/buyease",
    demo: null,
  },
  {
    id: "jewellery-pms",
    name: "Jewellery PMS",
    tagline: "Product Management System",
    file: "JewelleryPMS.jsx",
    description:
      "A specialized product management system for jewellery businesses, handling fine-grained attributes like metal type, purity, weight-based pricing, and making charges — with real-time price recalculation as gold/silver rates change.",
    features: [
      "Dynamic pricing engine based on live metal rate, weight, and making charges",
      "Attribute-rich product model (metal type, purity, gemstone, category)",
      "Bulk product import/export via Excel with validation",
      "Stock and SKU management across multiple showroom locations",
      "Role-based access for showroom staff vs. back-office admins",
      "Audit trail for price and stock changes",
    ],
    technologies: ["Laravel", "MySQL", "JavaScript", "Excel Import/Export"],
    screenshots: [
      { label: "Product Catalog", accent: "amber" },
      { label: "Pricing Engine", accent: "laravel" },
    ],
    github: "https://github.com/ASHIF1208/jewellery-product-management",
    demo: null,
  },
  {
    id: "purchase-invoice",
    name: "Purchase Invoice Manager",
    tagline: "Laravel Purchase Invoice Management System",
    file: "PurchaseInvoice.jsx",
    description:
      "An internal system for managing supplier purchase invoices end-to-end — from purchase order creation through invoice matching, approvals, and payment status — replacing a manual, spreadsheet-driven workflow.",
    features: [
      "Purchase order → invoice → payment lifecycle with status tracking",
      "Supplier and item master data management",
      "Auto-calculated taxes, discounts, and invoice totals",
      "PDF invoice generation and printable purchase summaries",
      "Approval workflow with role-based permissions",
      "Dashboard reporting on outstanding payments and purchase trends",
    ],
    technologies: ["Laravel", "MySQL", "REST API", "PDF Generation"],
    screenshots: [
      { label: "Invoice List", accent: "react" },
      { label: "Invoice Detail", accent: "amber" },
    ],
    github: "https://github.com/ASHIF1208/purchase-invoice-laravel",
    demo: null,
  },
];
