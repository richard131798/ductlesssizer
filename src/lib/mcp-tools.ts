import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import { MINISPLITS } from '../data/minisplits';
import { calculateMiniSplitLoad, type ClimateZone, type InsulationGrade, type SunExposure } from './btu-engine';

/**
 * Per-site read-only MCP tools exposed via:
 *   - POST /mcp (Streamable HTTP JSON-RPC 2.0)
 *   - GET  /mcp/server-card (SEP-2127 Server Card)
 *   - GET  /.well-known/ai-catalog.json (ARD 1.0)
 *   - Browser WebMCP (document.modelContext / navigator.modelContext)
 */
export const SITE_MCP_QUERIES: string[] = [
  `Calculate exact ACCA Manual J mini-split BTU load and 5-year SEER2 operating cost on ${SITE.name}`,
  `Compare 2026 ductless mini-split heat pumps (MRCOOL DIY, Senville AURA, Mitsubishi Hyper-Heat, Daikin Aurora, Fujitsu XLTH)`,
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'calculate_minisplit_btu',
    description:
      'Calculate exact ACCA Manual J cooling/heating BTU load, nominal mini-split tonnage, breaker voltage, low-ambient temperature floor, top matched 2026 unit, and 5-year SEER2 electricity cost.',
    inputSchema: {
      type: 'object',
      properties: {
        sqft: { type: 'number', description: 'Conditioned floor area in square feet (150 to 2500).' },
        ceilingFt: { type: 'number', description: 'Ceiling height in feet (8 to 14). Default 8.' },
        climateZone: {
          type: 'string',
          enum: ['1-2', '3-4', '5', '6-7'],
          description: 'IECC Climate Zone: 1-2 (Hot-Humid), 3-4 (Mixed), 5 (Cold), 6-7 (Sub-Zero Hyper-Heat).',
        },
        insulation: {
          type: 'string',
          enum: ['poor', 'avg', 'tight'],
          description: 'Envelope insulation grade: poor (uninsulated garage), avg (1980s home), tight (spray foam).',
        },
        sunExposure: {
          type: 'string',
          enum: ['shaded', 'normal', 'high'],
          description: 'Solar gain exposure: shaded, normal, or high (west-facing glass/sunroom).',
        },
        zones: { type: 'number', description: 'Number of indoor wall heads (1 to 4). Default 1.' },
        kwhRate: { type: 'number', description: 'Local electricity rate in USD/kWh (0.10 to 0.45). Default 0.17.' },
      },
      required: ['sqft'],
    },
    handler: async (args: Record<string, unknown>) => {
      const res = calculateMiniSplitLoad({
        sqft: Number(args.sqft) || 600,
        ceilingFt: Number(args.ceilingFt) || 8,
        climateZone: (args.climateZone as ClimateZone) || '3-4',
        insulation: (args.insulation as InsulationGrade) || 'avg',
        sunExposure: (args.sunExposure as SunExposure) || 'normal',
        zones: Number(args.zones) || 1,
        kwhRate: Number(args.kwhRate) || 0.17,
      });
      return {
        recommendedNominalBtu: res.nominalClass,
        tonnage: res.tonnage,
        coolingLoadBtu: res.coolingBtu,
        heatingLoadBtu: res.heatingBtu,
        perHeadLayout: res.perHeadLayout,
        recommendedVoltage: res.recommendedVoltage,
        breakerSpec: res.breakerSpec,
        lowAmbientFloorF: res.lowAmbientFloorF,
        coldClimateRequired: res.coldClimateRequired,
        topMatchedModel: {
          id: res.topMatch.id,
          name: res.topMatch.name,
          seer2: res.topMatch.seer2,
          hspf2: res.topMatch.hspf2,
          minHeatTempF: res.topMatch.minHeatTempF,
          voltage: res.topMatch.voltage,
          installType: res.topMatch.installType,
        },
        fiveYearOperatingCostUsd: res.fiveYearCostUsd,
        fiveYearSavingsVs14Seer2Usd: res.fiveYearSavingsUsd,
        warning: res.shortCycleWarning,
        calculatorUrl: `${SITE.url}/?sqft=${res.input.sqft}&zone=${res.input.climateZone}&insul=${res.input.insulation}&zones=${res.input.zones}`,
      };
    },
  },
  {
    name: 'compare_minisplit_models',
    description:
      'Compare verified 2026 ductless mini-split heat pump specifications (BTU, SEER2, HSPF2, min heating temp °F, voltage, DIY vs pro-vac install, indoor dBA) from the canonical 10-model DuctlessSizer catalog.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Optional brand or model filter (e.g. "mrcool", "senville", "mitsubishi", "115V", "cold"). Leave empty to return all 10 units.',
        },
      },
    },
    handler: async (args: Record<string, unknown>) => {
      const q = String(args.query || '').trim().toLowerCase();
      const matched = q
        ? MINISPLITS.filter(
            (u) =>
              u.name.toLowerCase().includes(q) ||
              u.brand.toLowerCase().includes(q) ||
              u.voltage.toLowerCase().includes(q) ||
              u.installType.toLowerCase().includes(q) ||
              (q.includes('cold') && u.coldClimateCertified)
          )
        : MINISPLITS;
      return {
        verifiedDate: 'Dec 2026',
        count: matched.length,
        models: matched.map((u) => ({
          id: u.id,
          name: u.name,
          btuCooling: u.btuCooling,
          btuHeating: u.btuHeating,
          seer2: u.seer2,
          hspf2: u.hspf2,
          minHeatTempF: u.minHeatTempF,
          voltage: u.voltage,
          breakerAmps: u.breakerAmps,
          installType: u.installType,
          indoorDba: u.indoorDba,
          coldClimateCertified: u.coldClimateCertified,
          bestFor: u.bestFor,
        })),
        compareHubUrl: `${SITE.url}/compare/`,
      };
    },
  },
];
