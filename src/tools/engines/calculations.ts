import { clampNonNegative } from '../../lib/format';

// 01 & 02: Document totals (Quotation, Invoice, Receipt)
export interface DocItemInput {
  id: string;
  description: string;
  qty: number;
  unit: string;
  unitPrice: number;
}

export function calcDocumentTotals(
  items: DocItemInput[],
  discountPercent: number,
  taxPercent: number,
  additionalCost: number,
  paidAmount = 0,
) {
  const subtotal = items.reduce(
    (sum, item) => sum + clampNonNegative(item.qty) * clampNonNegative(item.unitPrice),
    0,
  );
  const discPct = Math.min(100, clampNonNegative(discountPercent));
  const discountAmount = subtotal * (discPct / 100);
  const dpp = Math.max(0, subtotal - discountAmount);
  const taxAmount = dpp * (clampNonNegative(taxPercent) / 100);
  const extra = clampNonNegative(additionalCost);
  const grandTotal = dpp + taxAmount + extra;
  const remaining = Math.max(0, grandTotal - clampNonNegative(paidAmount));
  return { subtotal, discountAmount, dpp, taxAmount, additionalCost: extra, grandTotal, remaining };
}

// 03: Business Profit Calculator
export function calcBusinessProfit(
  hppPerUnit: number,
  sellingPrice: number,
  monthlyUnits: number,
  monthlyOpex: number,
) {
  const hpp = clampNonNegative(hppPerUnit);
  const price = clampNonNegative(sellingPrice);
  const units = clampNonNegative(monthlyUnits);
  const opex = clampNonNegative(monthlyOpex);

  const revenue = price * units;
  const totalHpp = hpp * units;
  const grossProfitPerUnit = price - hpp;
  const grossProfit = revenue - totalHpp;
  const netProfit = grossProfit - opex;
  const grossMarginPct = revenue > 0 ? (grossProfit / revenue) * 100 : 0;
  const netMarginPct = revenue > 0 ? (netProfit / revenue) * 100 : 0;
  const bepUnits = grossProfitPerUnit > 0 ? Math.ceil(opex / grossProfitPerUnit) : null;
  const bepRevenue = bepUnits !== null ? bepUnits * price : null;

  return {
    revenue,
    totalHpp,
    grossProfitPerUnit,
    grossProfit,
    netProfit,
    grossMarginPct,
    netMarginPct,
    bepUnits,
    bepRevenue,
  };
}

// 04: Freelance Fee Calculator
export function calcFreelanceFee(
  desiredMonthlyIncome: number,
  monthlyOpsCost: number,
  billableHoursPerWeek: number,
  projectHours: number,
  complexityMultiplier: number,
  revisionBufferPct: number,
) {
  const monthlyHours = Math.max(4, clampNonNegative(billableHoursPerWeek) * 4);
  const baseHourlyRate = (clampNonNegative(desiredMonthlyIncome) + clampNonNegative(monthlyOpsCost)) / monthlyHours;
  const baseProjectFee = baseHourlyRate * clampNonNegative(projectHours);
  const complexityFee = baseProjectFee * Math.max(0.5, complexityMultiplier);
  const bufferAmount = complexityFee * (clampNonNegative(revisionBufferPct) / 100);
  const recommendedFee = Math.round((complexityFee + bufferAmount) / 10000) * 10000;
  const negotiationFloor = Math.round((complexityFee * 0.95) / 10000) * 10000;
  const negotiationStart = Math.round((recommendedFee * 1.15) / 10000) * 10000;
  return {
    monthlyHours,
    baseHourlyRate,
    baseProjectFee,
    complexityFee,
    bufferAmount,
    recommendedFee,
    negotiationFloor,
    negotiationStart,
  };
}

// 05: Salary & Overtime Calculator
export function calcSalaryOvertime(
  basicSalary: number,
  allowances: number,
  deductions: number,
  weekdayOtHours: number,
  holidayOtHours: number,
  hourlyDivisor = 173,
  weekdayFirstMult = 1.5,
  weekdayNextMult = 2.0,
  holidayMult = 2.0,
) {
  const basic = clampNonNegative(basicSalary);
  const divisor = Math.max(1, clampNonNegative(hourlyDivisor));
  const hourlyRate = basic / divisor;

  const wdHours = clampNonNegative(weekdayOtHours);
  const wdFirst = Math.min(1, wdHours);
  const wdNext = Math.max(0, wdHours - 1);
  const weekdayOvertimePay = hourlyRate * (wdFirst * weekdayFirstMult + wdNext * weekdayNextMult);

  const hdHours = clampNonNegative(holidayOtHours);
  const holidayOvertimePay = hourlyRate * hdHours * holidayMult;

  const totalOvertime = weekdayOvertimePay + holidayOvertimePay;
  const grossPay = basic + clampNonNegative(allowances) + totalOvertime;
  const takeHomePay = Math.max(0, grossPay - clampNonNegative(deductions));

  return {
    hourlyRate,
    weekdayOvertimePay,
    holidayOvertimePay,
    totalOvertime,
    grossPay,
    takeHomePay,
  };
}

// 06: Material Estimator
export type ConstructionWorkType = 'bata_merah' | 'hebel' | 'plesteran' | 'acian' | 'cor_beton';

export interface MaterialCoeff {
  cementKg: number;
  sandM3: number;
  unitCount: number; // brick or pcs per m2
  gravelM3: number;
  unitLabel: string;
  basisUnit: 'm²' | 'm³';
}

export const DEFAULT_MATERIAL_COEFFS: Record<ConstructionWorkType, MaterialCoeff> = {
  bata_merah: { cementKg: 11.5, sandM3: 0.043, unitCount: 70, gravelM3: 0, unitLabel: 'biji bata merah', basisUnit: 'm²' },
  hebel: { cementKg: 4.5, sandM3: 0.0, unitCount: 8.5, gravelM3: 0, unitLabel: 'biji hebel (60×20)', basisUnit: 'm²' },
  plesteran: { cementKg: 6.24, sandM3: 0.024, unitCount: 0, gravelM3: 0, unitLabel: '', basisUnit: 'm²' },
  acian: { cementKg: 3.25, sandM3: 0, unitCount: 0, gravelM3: 0, unitLabel: '', basisUnit: 'm²' },
  cor_beton: { cementKg: 326, sandM3: 0.54, unitCount: 0, gravelM3: 0.76, unitLabel: '', basisUnit: 'm³' },
};

export function calcMaterialEstimation(
  workType: ConstructionWorkType,
  length: number,
  widthOrHeight: number,
  thicknessCm: number,
  wastePct: number,
  bagWeightKg: 40 | 50,
  customCoeff: MaterialCoeff,
) {
  const netArea = clampNonNegative(length) * clampNonNegative(widthOrHeight);
  const netBasis = workType === 'cor_beton' ? netArea * (clampNonNegative(thicknessCm) / 100) : netArea;
  const grossBasis = netBasis * (1 + clampNonNegative(wastePct) / 100);

  const cementKg = grossBasis * clampNonNegative(customCoeff.cementKg);
  const cementBags = Math.ceil(cementKg / bagWeightKg);
  const sandM3 = grossBasis * clampNonNegative(customCoeff.sandM3);
  const gravelM3 = grossBasis * clampNonNegative(customCoeff.gravelM3);
  const unitsNeeded = Math.ceil(grossBasis * clampNonNegative(customCoeff.unitCount));

  return { netBasis, grossBasis, cementKg, cementBags, sandM3, gravelM3, unitsNeeded };
}

// 08: Tile & Flooring Calculator
export function calcTileFlooring(
  roomLengthM: number,
  roomWidthM: number,
  tileLengthCm: number,
  tileWidthCm: number,
  pcsPerBox: number,
  pricePerBox: number,
  allowancePct: number,
) {
  const roomArea = clampNonNegative(roomLengthM) * clampNonNegative(roomWidthM);
  const areaWithAllowance = roomArea * (1 + clampNonNegative(allowancePct) / 100);
  const tileArea = (Math.max(1, tileLengthCm) / 100) * (Math.max(1, tileWidthCm) / 100);
  const exactTiles = areaWithAllowance / tileArea;
  const totalTiles = Math.ceil(exactTiles);
  const safePcs = Math.max(1, Math.floor(pcsPerBox));
  const totalBoxes = Math.ceil(totalTiles / safePcs);
  const estimatedCost = totalBoxes * clampNonNegative(pricePerBox);
  const boxCoverageM2 = tileArea * safePcs;

  return {
    roomArea,
    areaWithAllowance,
    tileArea,
    totalTiles,
    totalBoxes,
    estimatedCost,
    boxCoverageM2,
  };
}

// 09: Paint Coverage Calculator
export function calcPaintCoverage(
  walls: { length: number; height: number }[],
  deductionArea: number,
  coverageM2PerLiter: number,
  coats: number,
  pricePerLiter: number,
) {
  const grossWallArea = walls.reduce(
    (sum, w) => sum + clampNonNegative(w.length) * clampNonNegative(w.height),
    0,
  );
  const netArea = Math.max(0, grossWallArea - clampNonNegative(deductionArea));
  const totalCoatArea = netArea * Math.max(1, coats);
  const safeCov = Math.max(1, coverageM2PerLiter);
  const requiredLiters = totalCoatArea / safeCov;
  const roundedLiters = Math.ceil(requiredLiters * 10) / 10;
  const gallons25L = Math.ceil(requiredLiters / 2.5);
  const pails20L = Math.floor(requiredLiters / 20);
  const remainingAfterPail = Math.max(0, requiredLiters - pails20L * 20);
  const additionalGallons = remainingAfterPail > 0 ? Math.ceil(remainingAfterPail / 2.5) : 0;
  const estimatedCost = Math.ceil(requiredLiters) * clampNonNegative(pricePerLiter);

  return {
    grossWallArea,
    netArea,
    totalCoatArea,
    requiredLiters: roundedLiters,
    gallons25L,
    pails20L,
    additionalGallons,
    estimatedCost,
  };
}

// 10: Brand Color Helpers
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
    }
    h *= 60;
  }
  return { h, s: s * 100, l: l * 100 };
}

export function hslToHex(h: number, s: number, l: number): string {
  const hn = ((h % 360) + 360) % 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = ln - c / 2;
  let r = 0, g = 0, b = 0;
  if (hn < 60) [r, g, b] = [c, x, 0];
  else if (hn < 120) [r, g, b] = [x, c, 0];
  else if (hn < 180) [r, g, b] = [0, c, x];
  else if (hn < 240) [r, g, b] = [0, x, c];
  else if (hn < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
}

export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const chan = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2];
}

export function contrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

// 13: Print Layout Calculator
export function calcPrintLayout(
  widthMm: number,
  heightMm: number,
  bleedMm: number,
  safeMarginMm: number,
  dpi: number,
  sheetWidthMm: number,
  sheetHeightMm: number,
) {
  const w = Math.max(1, widthMm);
  const h = Math.max(1, heightMm);
  const bleed = clampNonNegative(bleedMm);
  const safe = clampNonNegative(safeMarginMm);
  const totalW = w + bleed * 2;
  const totalH = h + bleed * 2;
  const safeW = Math.max(0, w - safe * 2);
  const safeH = Math.max(0, h - safe * 2);
  const pxW = Math.round((totalW / 25.4) * dpi);
  const pxH = Math.round((totalH / 25.4) * dpi);

  const countNormal = Math.floor(sheetWidthMm / totalW) * Math.floor(sheetHeightMm / totalH);
  const countRotated = Math.floor(sheetWidthMm / totalH) * Math.floor(sheetHeightMm / totalW);
  const itemsPerSheet = Math.max(countNormal, countRotated);
  const orientation = countRotated > countNormal ? 'Diputar 90°' : 'Normal';

  return { totalW, totalH, safeW, safeH, pxW, pxH, itemsPerSheet, orientation };
}

// 14: Product Pricing Calculator
export function calcProductPricing(
  capitalCost: number,
  packagingCost: number,
  shippingSubsidy: number,
  marketplaceFeePct: number,
  affiliateFeePct: number,
  targetMode: 'margin' | 'nominal',
  targetValue: number,
) {
  const baseCost = clampNonNegative(capitalCost) + clampNonNegative(packagingCost) + clampNonNegative(shippingSubsidy);
  const feePct = clampNonNegative(marketplaceFeePct) + clampNonNegative(affiliateFeePct);

  let recommendedPrice = 0;
  let valid = true;
  if (targetMode === 'margin') {
    const denom = 1 - (feePct + clampNonNegative(targetValue)) / 100;
    if (denom <= 0.02) {
      valid = false;
    } else {
      recommendedPrice = baseCost / denom;
    }
  } else {
    const denom = 1 - feePct / 100;
    if (denom <= 0.02) {
      valid = false;
    } else {
      recommendedPrice = (baseCost + clampNonNegative(targetValue)) / denom;
    }
  }

  const roundedPrice = valid ? Math.ceil(recommendedPrice / 100) * 100 : 0;
  const marketplaceFeeRp = roundedPrice * (clampNonNegative(marketplaceFeePct) / 100);
  const affiliateFeeRp = roundedPrice * (clampNonNegative(affiliateFeePct) / 100);
  const netProfit = roundedPrice - baseCost - marketplaceFeeRp - affiliateFeeRp;
  const actualMarginPct = roundedPrice > 0 ? (netProfit / roundedPrice) * 100 : 0;

  return {
    valid,
    baseCost,
    recommendedPrice: roundedPrice,
    marketplaceFeeRp,
    affiliateFeeRp,
    netProfit,
    actualMarginPct,
  };
}

// 15: Promo & Bundle Calculator
export function calcPromoBundle(
  normalPrice: number,
  hppPerUnit: number,
  bundleQty: number,
  discountType: 'percent' | 'nominal',
  discountValue: number,
  bonusCost: number,
) {
  const qty = Math.max(1, Math.floor(bundleQty));
  const normalBundleTotal = clampNonNegative(normalPrice) * qty;
  const totalHpp = clampNonNegative(hppPerUnit) * qty + clampNonNegative(bonusCost);
  const discountAmount =
    discountType === 'percent'
      ? normalBundleTotal * (Math.min(100, clampNonNegative(discountValue)) / 100)
      : Math.min(normalBundleTotal, clampNonNegative(discountValue));
  const promoPrice = Math.max(0, normalBundleTotal - discountAmount);
  const normalProfit = normalBundleTotal - clampNonNegative(hppPerUnit) * qty;
  const promoProfit = promoPrice - totalHpp;
  const promoMarginPct = promoPrice > 0 ? (promoProfit / promoPrice) * 100 : 0;
  const volumeMultiplierNeeded = promoProfit > 0 && normalProfit > 0 ? normalProfit / promoProfit : null;

  return {
    normalBundleTotal,
    discountAmount,
    promoPrice,
    pricePerUnitPromo: promoPrice / qty,
    normalProfit,
    promoProfit,
    promoMarginPct,
    volumeMultiplierNeeded,
  };
}

// 17: Loan Simulator
export type LoanMethod = 'flat' | 'efektif' | 'anuitas';

export interface LoanScheduleRow {
  month: number;
  principalPart: number;
  interestPart: number;
  payment: number;
  remainingBalance: number;
}

export function calcLoanSimulation(
  principal: number,
  annualRatePct: number,
  tenorMonths: number,
  method: LoanMethod,
) {
  const P = clampNonNegative(principal);
  const n = Math.max(1, Math.min(360, Math.floor(tenorMonths)));
  const rMonth = clampNonNegative(annualRatePct) / 100 / 12;

  const schedule: LoanScheduleRow[] = [];
  let balance = P;
  let totalInterest = 0;

  if (method === 'flat') {
    const monthlyPrincipal = P / n;
    const monthlyInterest = P * rMonth;
    for (let m = 1; m <= n; m++) {
      balance = Math.max(0, balance - monthlyPrincipal);
      totalInterest += monthlyInterest;
      schedule.push({
        month: m,
        principalPart: monthlyPrincipal,
        interestPart: monthlyInterest,
        payment: monthlyPrincipal + monthlyInterest,
        remainingBalance: m === n ? 0 : balance,
      });
    }
  } else if (method === 'efektif') {
    const monthlyPrincipal = P / n;
    for (let m = 1; m <= n; m++) {
      const interest = balance * rMonth;
      balance = Math.max(0, balance - monthlyPrincipal);
      totalInterest += interest;
      schedule.push({
        month: m,
        principalPart: monthlyPrincipal,
        interestPart: interest,
        payment: monthlyPrincipal + interest,
        remainingBalance: m === n ? 0 : balance,
      });
    }
  } else {
    const annuity =
      rMonth === 0 ? P / n : (P * rMonth * Math.pow(1 + rMonth, n)) / (Math.pow(1 + rMonth, n) - 1);
    for (let m = 1; m <= n; m++) {
      const interest = balance * rMonth;
      const principalPart = m === n ? balance : annuity - interest;
      balance = Math.max(0, balance - principalPart);
      totalInterest += interest;
      schedule.push({
        month: m,
        principalPart,
        interestPart: interest,
        payment: principalPart + interest,
        remainingBalance: m === n ? 0 : balance,
      });
    }
  }

  return {
    firstMonthPayment: schedule[0]?.payment ?? 0,
    lastMonthPayment: schedule[schedule.length - 1]?.payment ?? 0,
    totalInterest,
    totalRepayment: P + totalInterest,
    schedule,
  };
}

// 18: Travel Cost Calculator
export function calcTravelCost(
  distanceKm: number,
  roundTrip: boolean,
  fuelEfficiencyKmL: number,
  fuelPricePerL: number,
  tollCost: number,
  parkingCost: number,
  otherCost: number,
  passengers: number,
) {
  const totalDistance = clampNonNegative(distanceKm) * (roundTrip ? 2 : 1);
  const eff = Math.max(1, fuelEfficiencyKmL);
  const litersNeeded = totalDistance / eff;
  const fuelCost = litersNeeded * clampNonNegative(fuelPricePerL);
  const totalCost = fuelCost + clampNonNegative(tollCost) + clampNonNegative(parkingCost) + clampNonNegative(otherCost);
  const costPerPerson = totalCost / Math.max(1, Math.floor(passengers));
  return { totalDistance, litersNeeded, fuelCost, totalCost, costPerPerson };
}

// 20: Electricity Cost Calculator
export interface ApplianceInput {
  id: string;
  name: string;
  watt: number;
  qty: number;
  hoursPerDay: number;
  daysPerMonth: number;
}

export function calcElectricityCost(appliances: ApplianceInput[], tariffPerKwh: number) {
  const tariff = clampNonNegative(tariffPerKwh);
  const breakdown = appliances.map((a) => {
    const monthlyKwh =
      (clampNonNegative(a.watt) *
        clampNonNegative(a.qty) *
        clampNonNegative(a.hoursPerDay) *
        clampNonNegative(a.daysPerMonth)) /
      1000;
    const monthlyCost = monthlyKwh * tariff;
    return { ...a, monthlyKwh, monthlyCost };
  });
  const totalKwh = breakdown.reduce((s, b) => s + b.monthlyKwh, 0);
  const monthlyCost = totalKwh * tariff;
  const dailyCost = monthlyCost / 30;
  const yearlyCost = monthlyCost * 12;
  return { breakdown, totalKwh, monthlyCost, dailyCost, yearlyCost };
}
