import React, { lazy } from 'react';

export const TOOL_COMPONENTS: Record<string, React.LazyExoticComponent<React.FC>> = {
  'quotation-generator': lazy(() =>
    import('./business/QuotationGenerator').then((m) => ({ default: m.QuotationGenerator })),
  ),
  'invoice-receipt-generator': lazy(() =>
    import('./business/InvoiceReceiptGenerator').then((m) => ({ default: m.InvoiceReceiptGenerator })),
  ),
  'business-profit-calculator': lazy(() =>
    import('./business/BusinessProfitCalculator').then((m) => ({ default: m.BusinessProfitCalculator })),
  ),
  'freelance-fee-calculator': lazy(() =>
    import('./business/FreelanceFeeCalculator').then((m) => ({ default: m.FreelanceFeeCalculator })),
  ),
  'salary-overtime-calculator': lazy(() =>
    import('./business/SalaryOvertimeCalculator').then((m) => ({ default: m.SalaryOvertimeCalculator })),
  ),
  'material-estimator': lazy(() =>
    import('./construction/MaterialEstimator').then((m) => ({ default: m.MaterialEstimator })),
  ),
  'renovation-budget-planner': lazy(() =>
    import('./construction/RenovationBudgetPlanner').then((m) => ({ default: m.RenovationBudgetPlanner })),
  ),
  'tile-flooring-calculator': lazy(() =>
    import('./construction/TileFlooringCalculator').then((m) => ({ default: m.TileFlooringCalculator })),
  ),
  'paint-coverage-calculator': lazy(() =>
    import('./construction/PaintCoverageCalculator').then((m) => ({ default: m.PaintCoverageCalculator })),
  ),
  'brand-color-generator': lazy(() =>
    import('./design/BrandColorGenerator').then((m) => ({ default: m.BrandColorGenerator })),
  ),
  'social-media-size-finder': lazy(() =>
    import('./design/SocialMediaSizeFinder').then((m) => ({ default: m.SocialMediaSizeFinder })),
  ),
  'font-pairing-generator': lazy(() =>
    import('./design/FontPairingGenerator').then((m) => ({ default: m.FontPairingGenerator })),
  ),
  'print-layout-calculator': lazy(() =>
    import('./design/PrintLayoutCalculator').then((m) => ({ default: m.PrintLayoutCalculator })),
  ),
  'product-pricing-calculator': lazy(() =>
    import('./marketing/ProductPricingCalculator').then((m) => ({ default: m.ProductPricingCalculator })),
  ),
  'promo-bundle-calculator': lazy(() =>
    import('./marketing/PromoBundleCalculator').then((m) => ({ default: m.PromoBundleCalculator })),
  ),
  'content-brief-generator': lazy(() =>
    import('./marketing/ContentBriefGenerator').then((m) => ({ default: m.ContentBriefGenerator })),
  ),
  'loan-simulator': lazy(() =>
    import('./daily/LoanSimulator').then((m) => ({ default: m.LoanSimulator })),
  ),
  'travel-cost-calculator': lazy(() =>
    import('./daily/TravelCostCalculator').then((m) => ({ default: m.TravelCostCalculator })),
  ),
  'event-budget-planner': lazy(() =>
    import('./daily/EventBudgetPlanner').then((m) => ({ default: m.EventBudgetPlanner })),
  ),
  'electricity-cost-calculator': lazy(() =>
    import('./daily/ElectricityCostCalculator').then((m) => ({ default: m.ElectricityCostCalculator })),
  ),
};
