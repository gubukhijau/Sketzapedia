import React from 'react';
import {
  ArrowRightLeft,
  Calculator,
  Car,
  FileSpreadsheet,
  FileText,
  HardHat,
  Home,
  Layers,
  LayoutTemplate,
  PaintBucket,
  Palette,
  PartyPopper,
  Percent,
  Receipt,
  Scissors,
  Smartphone,
  Sparkles,
  Tag,
  TrendingUp,
  Type,
  Wallet,
  Zap,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  'quotation-generator': FileText,
  'invoice-receipt-generator': Receipt,
  'business-profit-calculator': TrendingUp,
  'freelance-fee-calculator': Wallet,
  'salary-overtime-calculator': Calculator,
  'material-estimator': HardHat,
  'renovation-budget-planner': Home,
  'tile-flooring-calculator': Layers,
  'paint-coverage-calculator': PaintBucket,
  'brand-color-generator': Palette,
  'social-media-size-finder': Smartphone,
  'font-pairing-generator': Type,
  'print-layout-calculator': Scissors,
  'product-pricing-calculator': Tag,
  'promo-bundle-calculator': Percent,
  'content-brief-generator': LayoutTemplate,
  'loan-simulator': ArrowRightLeft,
  'travel-cost-calculator': Car,
  'event-budget-planner': PartyPopper,
  'electricity-cost-calculator': Zap,
};

export const ToolIcon: React.FC<{ slug: string; className?: string }> = ({
  slug,
  className = 'h-5 w-5',
}) => {
  const Icon = ICON_MAP[slug] || FileSpreadsheet;
  return <Icon className={className} strokeWidth={1.75} />;
};

export const CategoryIcon: React.FC<{ slug: string; className?: string }> = ({
  slug,
  className = 'h-5 w-5',
}) => {
  switch (slug) {
    case 'bisnis-produktivitas':
      return <TrendingUp className={className} strokeWidth={1.75} />;
    case 'konstruksi-properti':
      return <HardHat className={className} strokeWidth={1.75} />;
    case 'desain-kreatif':
      return <Palette className={className} strokeWidth={1.75} />;
    case 'marketing-konten':
      return <Tag className={className} strokeWidth={1.75} />;
    case 'kehidupan-keuangan':
      return <Zap className={className} strokeWidth={1.75} />;
    default:
      return <Sparkles className={className} strokeWidth={1.75} />;
  }
};
