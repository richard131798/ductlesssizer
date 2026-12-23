import { MINISPLITS, type MiniSplitUnit } from '../data/minisplits';

export type ClimateZone = '1-2' | '3-4' | '5' | '6-7';
export type InsulationGrade = 'poor' | 'avg' | 'tight';
export type SunExposure = 'shaded' | 'normal' | 'high';

export interface SizingInput {
  sqft: number;
  ceilingFt: number;
  climateZone: ClimateZone;
  insulation: InsulationGrade;
  sunExposure: SunExposure;
  zones: number; // 1 to 4
  kwhRate: number; // 0.10 to 0.45
}

export interface SizingResult {
  input: SizingInput;
  coolingBtu: number;
  heatingBtu: number;
  designBtu: number;
  nominalClass: 9000 | 12000 | 18000 | 24000 | 36000;
  tonnage: string;
  perHeadLayout: string;
  recommendedVoltage: '115V (15A–20A)' | '208/230V (20A–30A)';
  breakerSpec: string;
  lowAmbientFloorF: 5 | -13 | -22;
  coldClimateRequired: boolean;
  topMatch: MiniSplitUnit;
  runnerUp: MiniSplitUnit;
  annualCoolingKwh: number;
  annualHeatingKwh: number;
  annualCostUsd: number;
  fiveYearCostUsd: number;
  baselineFiveYearUsd: number;
  fiveYearSavingsUsd: number;
  shortCycleWarning: string | null;
}

const ZONE_COOL_FACTOR: Record<ClimateZone, number> = {
  '1-2': 24.5, // Hot-Humid (TX, FL, LA)
  '3-4': 21.0, // Mixed (NC, VA, CA, MO)
  '5': 19.0,   // Cold (IL, OH, MA, CO)
  '6-7': 18.0, // Sub-Zero (MN, VT, ME, MT)
};

const ZONE_HEAT_FACTOR: Record<ClimateZone, number> = {
  '1-2': 16.0,
  '3-4': 22.0,
  '5': 28.5,
  '6-7': 34.0,
};

const ZONE_COOL_HOURS: Record<ClimateZone, number> = {
  '1-2': 1650,
  '3-4': 1050,
  '5': 620,
  '6-7': 420,
};

const ZONE_HEAT_HOURS: Record<ClimateZone, number> = {
  '1-2': 450,
  '3-4': 1150,
  '5': 1900,
  '6-7': 2500,
};

const INSUL_MULT: Record<InsulationGrade, number> = {
  poor: 1.28,  // Uninsulated garage / 1950s wall cavity
  avg: 1.0,    // Standard 1980s–2000s R-13/R-30 envelope
  tight: 0.80, // Modern spray-foam / IECC 2021 tight build
};

const SUN_COOL_MULT: Record<SunExposure, number> = {
  shaded: 0.90,
  normal: 1.0,
  high: 1.16, // West-facing glass / sunroom solar gain
};

export function clampSizingInput(raw: Partial<SizingInput>): SizingInput {
  const sqft = Math.max(150, Math.min(2500, Math.round(Number(raw.sqft) || 600)));
  const ceilingFt = Math.max(8, Math.min(14, Math.round(Number(raw.ceilingFt) || 8)));
  const climateZone: ClimateZone =
    raw.climateZone === '1-2' || raw.climateZone === '3-4' || raw.climateZone === '5' || raw.climateZone === '6-7'
      ? raw.climateZone
      : '3-4';
  const insulation: InsulationGrade =
    raw.insulation === 'poor' || raw.insulation === 'avg' || raw.insulation === 'tight'
      ? raw.insulation
      : 'avg';
  const sunExposure: SunExposure =
    raw.sunExposure === 'shaded' || raw.sunExposure === 'normal' || raw.sunExposure === 'high'
      ? raw.sunExposure
      : 'normal';
  const zones = Math.max(1, Math.min(4, Math.round(Number(raw.zones) || 1)));
  const kwhRate = Math.max(0.10, Math.min(0.45, Math.round((Number(raw.kwhRate) || 0.17) * 100) / 100));

  return { sqft, ceilingFt, climateZone, insulation, sunExposure, zones, kwhRate };
}

export function calculateMiniSplitLoad(raw: Partial<SizingInput>): SizingResult {
  const input = clampSizingInput(raw);
  const volumeFactor = 1 + (input.ceilingFt - 8) * 0.085;
  const insulMult = INSUL_MULT[input.insulation];
  const sunMult = SUN_COOL_MULT[input.sunExposure];
  const multiZoneOverhead = input.zones > 1 ? 1 + (input.zones - 1) * 0.04 : 1;

  const coolingBtu = Math.round(
    input.sqft * ZONE_COOL_FACTOR[input.climateZone] * volumeFactor * insulMult * sunMult * multiZoneOverhead
  );

  // Heating load includes 12% defrost/cold-snap recovery margin in Zone 5–7
  const coldRecovery = input.climateZone === '6-7' ? 1.15 : input.climateZone === '5' ? 1.08 : 1.0;
  const heatingBtu = Math.round(
    input.sqft * ZONE_HEAT_FACTOR[input.climateZone] * volumeFactor * insulMult * coldRecovery * multiZoneOverhead
  );

  const designBtu = Math.max(coolingBtu, heatingBtu);

  let nominalClass: 9000 | 12000 | 18000 | 24000 | 36000 = 12000;
  if (designBtu <= 9600) nominalClass = 9000;
  else if (designBtu <= 13800) nominalClass = 12000;
  else if (designBtu <= 20500) nominalClass = 18000;
  else if (designBtu <= 27500) nominalClass = 24000;
  else nominalClass = 36000;

  const tonnageMap: Record<number, string> = {
    9000: '0.75 Ton',
    12000: '1.0 Ton',
    18000: '1.5 Ton',
    24000: '2.0 Ton',
    36000: '3.0 Ton',
  };

  const coldClimateRequired = input.climateZone === '5' || input.climateZone === '6-7';
  const lowAmbientFloorF: 5 | -13 | -22 =
    input.climateZone === '6-7' ? -22 : input.climateZone === '5' ? -13 : 5;

  const recommendedVoltage: '115V (15A–20A)' | '208/230V (20A–30A)' =
    nominalClass <= 12000 && input.zones === 1 && !coldClimateRequired
      ? '115V (15A–20A)'
      : '208/230V (20A–30A)';

  const breakerSpec =
    nominalClass <= 12000 && recommendedVoltage.startsWith('115V')
      ? '115V · 20A Single-Pole · 12 AWG'
      : nominalClass <= 18000
      ? '208/230V · 25A Double-Pole · 10 AWG'
      : nominalClass === 24000
      ? '208/230V · 30A Double-Pole · 10 AWG'
      : '208/230V · 40A Double-Pole · 8 AWG';

  // Per-zone head allocation
  let perHeadLayout = `1 × ${(nominalClass / 1000).toFixed(0)}k BTU Wall Head`;
  if (input.zones === 2) {
    perHeadLayout =
      nominalClass <= 18000
        ? '2 × 9k BTU Heads (18k Condenser)'
        : nominalClass === 24000
        ? '12k + 12k BTU Heads (24k Condenser)'
        : '18k + 18k BTU Heads (36k Condenser)';
  } else if (input.zones === 3) {
    perHeadLayout =
      nominalClass <= 24000
        ? '3 × 9k BTU Heads (24k–27k Condenser)'
        : '12k + 12k + 9k BTU Heads (36k Condenser)';
  } else if (input.zones === 4) {
    perHeadLayout = '4 × 9k BTU Heads (36k Multi-Zone Condenser)';
  }

  // Match best unit from canonical 10-model catalog
  const targetBtu = nominalClass === 9000 ? 12000 : nominalClass === 36000 ? 24000 : nominalClass;
  const scored = MINISPLITS.map((u) => {
    let score = 100;
    score -= Math.abs(u.nominalClass - targetBtu) / 250;
    if (input.climateZone === '6-7') {
      if (u.minHeatTempF <= -22) score += 28;
      else if (u.minHeatTempF <= -15) score += 16;
      else if (u.minHeatTempF > -13) score -= 40;
    } else if (input.climateZone === '5') {
      if (u.minHeatTempF <= -13) score += 16;
      else score -= 30;
    } else {
      // Mild climates reward DIY or high value
      if (u.installType === 'DIY Pre-Charged') score += 8;
    }
    if (input.kwhRate >= 0.25) {
      score += (u.seer2 - 20) * 2.2;
    }
    return { u, score };
  }).sort((a, b) => b.score - a.score);

  const topMatch = scored[0].u;
  const runnerUp = scored[1].u;

  // Annual & 5-year operating kWh math (part-load inverter duty factor = 0.58)
  const duty = 0.58;
  const annualCoolingKwh = Math.round(
    ((coolingBtu * duty * ZONE_COOL_HOURS[input.climateZone]) / (topMatch.seer2 * 1000))
  );
  const annualHeatingKwh = Math.round(
    ((heatingBtu * duty * ZONE_HEAT_HOURS[input.climateZone]) / (topMatch.hspf2 * 1000))
  );
  const annualCostUsd = Math.round((annualCoolingKwh + annualHeatingKwh) * input.kwhRate);
  const fiveYearCostUsd = annualCostUsd * 5;

  // Baseline comparison: 14.0 SEER2 / 7.5 HSPF2 older ducted/window unit
  const baseCoolKwh = (coolingBtu * duty * ZONE_COOL_HOURS[input.climateZone]) / (14.0 * 1000);
  const baseHeatKwh = (heatingBtu * duty * ZONE_HEAT_HOURS[input.climateZone]) / (7.5 * 1000);
  const baselineFiveYearUsd = Math.round((baseCoolKwh + baseHeatKwh) * input.kwhRate * 5);
  const fiveYearSavingsUsd = Math.max(0, baselineFiveYearUsd - fiveYearCostUsd);

  let shortCycleWarning: string | null = null;
  if (input.climateZone === '1-2' && designBtu < nominalClass * 0.72) {
    shortCycleWarning =
      'Latent humidity alert: Avoid oversizing into the next BTU tier in Hot-Humid zones — oversized compressors short-cycle and leave indoor RH above 60%.';
  } else if (input.zones >= 3 && nominalClass < 24000) {
    shortCycleWarning =
      'Multi-zone turndown notice: 3–4 indoor heads on one outdoor condenser carry higher minimum BTU floors; consider two independent single-zone condensers for tighter bedroom modulation.';
  } else if (input.climateZone === '6-7') {
    shortCycleWarning =
      'Sub-Zero Hyper-Heat requirement: Standard 5°F units lose >50% output below zero. Specify an AHRI cold-climate unit rated to -15°F or -22°F with base-pan heater.';
  }

  return {
    input,
    coolingBtu,
    heatingBtu,
    designBtu,
    nominalClass,
    tonnage: tonnageMap[nominalClass],
    perHeadLayout,
    recommendedVoltage,
    breakerSpec,
    lowAmbientFloorF,
    coldClimateRequired,
    topMatch,
    runnerUp,
    annualCoolingKwh,
    annualHeatingKwh,
    annualCostUsd,
    fiveYearCostUsd,
    baselineFiveYearUsd,
    fiveYearSavingsUsd,
    shortCycleWarning,
  };
}
