import { getUnitById, type MiniSplitUnit } from './minisplits';

export interface CompareFaq {
  q: string;
  a: string;
}

export interface ComparePageData {
  slug: string;
  title: string; // <= 57 chars final rendered
  description: string; // <= 155 chars
  h1: string;
  unitAId: string;
  unitBId: string;
  winnerId: string;
  winnerLabel: string;
  quickVerdict: string;
  presetQuery: string; // e.g. ?sqft=800&zone=5&insul=avg
  presetLabel: string;
  scenarioSqft: number;
  scenarioZone: '1-2' | '3-4' | '5' | '6-7';
  kwhRate: number;
  workedMathSummary: string;
  technicalBreakdown: { heading: string; body: string }[];
  whoShouldSkip: string[];
  faqs: CompareFaq[];
}

export const COMPARISONS: ComparePageData[] = [
  {
    slug: 'mrcool-diy-vs-senville-aura',
    title: 'MRCOOL DIY 18k vs Senville AURA 18k (2026 Specs)',
    description: 'Head-to-head 2026 specs: MRCOOL DIY 18k (-13°F, 20.5 SEER2) vs Senville AURA 18k (-22°F, 23.0 SEER2). Worked BTU, kWh cost, and DIY vs pro-vac verdict.',
    h1: 'MRCOOL DIY 4th Gen 18k vs Senville AURA 18k Cold Climate',
    unitAId: 'mrcool-diy-4th-gen-18k',
    unitBId: 'senville-aura-18k',
    winnerId: 'senville-aura-18k',
    winnerLabel: 'Winner for Zone 5–7 Cold Climates: Senville AURA 18k',
    quickVerdict:
      'Pick the Senville AURA 18k if winter temperatures drop below 0°F or you already have an EPA 608 tech to pull a 500-micron vacuum: its -22°F floor, 23.0 SEER2, and 10.5 HSPF2 cut 5-year heating electricity by $490 at $0.18/kWh. Pick the MRCOOL DIY 4th Gen 18k only when you live in IECC Zone 1–4 and want zero vacuum-pump labor via Quick-Connect pre-charged couplers.',
    presetQuery: '?sqft=800&zone=5&insul=avg',
    presetLabel: 'Load 800 sq ft Zone 5 Garage/Living Preset',
    scenarioSqft: 800,
    scenarioZone: '5',
    kwhRate: 0.18,
    workedMathSummary:
      'For an 800 sq ft average-insulated Zone 5 room (16,500 BTU heating load, 1,900 annual heating hours at 58% part-load inverter duty): Senville AURA 18k (10.5 HSPF2) draws (16,500 × 0.58 × 1,900) / 10,500 = 1,731 kWh/yr ($312/yr). MRCOOL DIY 18k (9.0 HSPF2) draws 2,020 kWh/yr ($364/yr) and requires supplemental electric resistance heat below -13°F.',
    technicalBreakdown: [
      {
        heading: 'Low-Ambient Heating Floor (-22°F vs -13°F)',
        body: 'Senville AURA 18k uses a cold-climate vapor-injection compressor with a factory base-pan heater rated to -22°F, holding 19,000 BTU nominal heating output and strong COP at 5°F. MRCOOL DIY 4th Gen 18k operates down to -13°F, but its capacity derates roughly 28% below 5°F — enough to leave a Zone 6 garage chilly during an Arctic cold snap.',
      },
      {
        heading: 'Installation Labor & Line-Set Geometry',
        body: 'MRCOOL ships a fixed 25 ft pre-charged 1/4" × 1/2" Quick-Connect line set that any careful homeowner can bolt together with two torque wrenches in 4 hours. Senville AURA ships a 16 ft flared copper kit requiring a flaring block, nitrogen pressure test at 400 PSI, and a deep vacuum pull below 500 microns before releasing the outdoor condenser valve.',
      },
      {
        heading: 'Electrical Circuit & Breaker Parity',
        body: 'Both 18k condensers require a dedicated 208/230V 25A double-pole breaker fed by 10 AWG copper wire through a weatherproof outdoor disconnect box. Pair either inverter PCB with a 240V Type 1/2 HVAC surge protector to prevent $650 control-board failures from grid switching transients.',
      },
    ],
    whoShouldSkip: [
      'Skip Senville AURA 18k if local HVAC contractors refuse to commission customer-supplied equipment — without a documented micron pull, warranty claims on compressor failure are denied.',
      'Skip MRCOOL DIY 18k if your wall run is only 8 feet and you have zero exterior space to coil 17 feet of excess pre-charged copper line horizontally behind the condenser.',
      'Call a licensed electrician if your main panel lacks two adjacent open breaker slots for a 230V 25A double-pole circuit.',
    ],
    faqs: [
      {
        q: 'Can I cut the MRCOOL DIY 18k pre-charged line set shorter?',
        a: 'No. Cutting a Quick-Connect pre-charged line vents refrigerant (an EPA Section 608 violation) and voids the DIY seal. Coil excess line horizontally behind the condenser.',
      },
      {
        q: 'Does Senville AURA 18k qualify for cold-climate heat pump heating in Minnesota or Maine?',
        a: 'Yes. Rated to -22°F with 10.5 HSPF2 and a built-in base-pan heater, the AURA 18k handles IECC Zone 6–7 winters far better than standard -13°F units.',
      },
      {
        q: 'How much electricity does the 2.5 SEER2 difference save over 5 years?',
        a: 'At $0.18/kWh in Zone 5, the Senville AURA 18k (23.0 SEER2 / 10.5 HSPF2) saves roughly $340–$490 over 5 years compared to the MRCOOL DIY 18k (20.5 SEER2 / 9.0 HSPF2).',
      },
    ],
  },
  {
    slug: 'mrcool-diy-12k-vs-18k',
    title: 'MRCOOL DIY 12k vs 18k: Voltage, BTU & Room Size',
    description: 'Compare MRCOOL DIY 4th Gen 12k (115V, 22.0 SEER2) vs 18k (230V, 20.5 SEER2). Exact sq ft cutoffs, short-cycling humidity risk, and 20A vs 25A breaker math.',
    h1: 'MRCOOL DIY 4th Gen 12k vs 18k: Exact Room Size & Voltage Cutoff',
    unitAId: 'mrcool-diy-4th-gen-12k',
    unitBId: 'mrcool-diy-4th-gen-18k',
    winnerId: 'mrcool-diy-4th-gen-12k',
    winnerLabel: 'Winner Under 550 sq ft: MRCOOL DIY 12k (115V)',
    quickVerdict:
      'Buy the MRCOOL DIY 12k for any insulated room between 250 and 550 sq ft: it runs on a simple 115V 20A single-pole circuit, hits 22.0 SEER2, and runs whisper-quiet at 20 dBA without short-cycling. Step up to the MRCOOL DIY 18k only above 550 sq ft (or in an uninsulated 450+ sq ft garage) where you can pull a 208/230V 25A double-pole line.',
    presetQuery: '?sqft=500&zone=3-4&insul=avg',
    presetLabel: 'Test 500 sq ft Mixed-Climate Cutoff',
    scenarioSqft: 500,
    scenarioZone: '3-4',
    kwhRate: 0.17,
    workedMathSummary:
      'In a 500 sq ft IECC Zone 3–4 room with 8 ft ceilings and average insulation: cooling load = 500 × 21.0 = 10,500 BTU/hr; heating load = 500 × 22.0 = 11,000 BTU/hr. The 12,000 BTU unit runs at 88%–92% design load (ideal latent dehumidification), whereas an oversized 18,000 BTU unit runs at 58% peak load and short-cycles on humid afternoons.',
    technicalBreakdown: [
      {
        heading: '115V Single-Pole vs 230V Double-Pole Electrical Cost',
        body: 'The 12k model runs on 115V with a 20A single-pole breaker and 12 AWG wire, often saving $350–$600 in electrician panel work when a 120V sub-panel is nearby. The 18k requires a dedicated 208/230V 25A double-pole breaker with 10 AWG copper conductors.',
      },
      {
        heading: 'Acoustic Floor & Dehumidification Control',
        body: 'At 20 dBA low fan speed, the 12k indoor head is virtually silent in bedrooms and studios. The 18k moves significantly more CFM at 24 dBA and carries a higher minimum inverter turndown floor, which leaves muggy Zone 1–2 bedrooms clammy if installed in spaces under 500 sq ft.',
      },
      {
        heading: 'When the 18k Pays Off Immediately',
        body: 'Uninsulated 2-car garages (440–550 sq ft with metal overhead doors) carry a 1.28× envelope penalty, pushing design load from 10,500 BTU to 14,100+ BTU. In that exact scenario, the 12k runs flat-out at 100% compressor RPM all afternoon while the 18k recovers temperature in 15 minutes.',
      },
    ],
    whoShouldSkip: [
      'Skip the 18k in any bedroom or office under 500 sq ft — oversizing mini-splits destroys moisture removal and increases indoor humidity.',
      'Skip the 12k in a 650+ sq ft open basement or west-facing sunroom — it will run continuously at max amp draw during peak summer heat.',
      'Always hire a licensed electrician if you need a new 230V disconnect run through finished drywall or buried conduit.',
    ],
    faqs: [
      {
        q: 'Will a 12,000 BTU mini-split cool a 2-car garage?',
        a: 'Only if the garage is insulated (R-13 walls, R-19 ceiling, insulated door) and under 450 sq ft. An uninsulated 450–550 sq ft garage needs 18,000 BTU.',
      },
      {
        q: 'Is the 12k more energy efficient than the 18k?',
        a: 'Yes. The MRCOOL DIY 12k is rated at 22.0 SEER2 and 9.5 HSPF2 versus 20.5 SEER2 and 9.0 HSPF2 on the 18k.',
      },
      {
        q: 'Can I plug the 115V MRCOOL 12k into a regular wall outlet?',
        a: 'No. NEC code requires a dedicated 115V 20A circuit wired directly into a weatherproof outdoor disconnect whip, never a shared receptacle.',
      },
    ],
  },
  {
    slug: 'mitsubishi-hyper-heat-vs-daikin-aurora',
    title: 'Mitsubishi Hyper-Heat vs Daikin Aurora (2026)',
    description: 'Cold-climate dealer titans compared: Mitsubishi MSZ-FS12NA (-22°F, 26.1 SEER2) vs Daikin Aurora 18k (-15°F, 21.6k heating BTU). Worked Zone 6–7 math.',
    h1: 'Mitsubishi MSZ-FS12NA Hyper-Heat vs Daikin Aurora 18k',
    unitAId: 'mitsubishi-msz-fs12na',
    unitBId: 'daikin-aurora-18k',
    winnerId: 'mitsubishi-msz-fs12na',
    winnerLabel: 'Winner for Sub-Zero Efficiency: Mitsubishi FS12NA',
    quickVerdict:
      'Choose the Mitsubishi MSZ-FS12NA Hyper-Heat for sub-zero IECC Zone 6–7 rooms up to 550 sq ft: it delivers 26.1 SEER2, 11.5 HSPF2, 100% rated capacity down to -5°F (operating to -22°F), and a 3D i-See infrared floor sensor at 20 dBA. Choose the Daikin Aurora 18k when you need raw 21,600 BTU heating capacity for an 800–1,000 sq ft open zone on R-32 refrigerant.',
    presetQuery: '?sqft=900&zone=6-7&insul=avg',
    presetLabel: 'Load 900 sq ft Zone 6–7 Sub-Zero Preset',
    scenarioSqft: 900,
    scenarioZone: '6-7',
    kwhRate: 0.24,
    workedMathSummary:
      'In a 500 sq ft Zone 6–7 room (19,550 BTU peak heating load, 2,500 heating hours, $0.24/kWh): Mitsubishi FS12NA (11.5 HSPF2) uses ~2,465 kWh/yr ($592/yr). In a 900 sq ft open great room where a single 12k head falls short, Daikin Aurora 18k (21,600 BTU heating, 10.2 HSPF2) covers the full envelope without adding a second indoor head.',
    technicalBreakdown: [
      {
        heading: 'Sub-Zero Capacity Retention (-22°F vs -15°F)',
        body: 'Mitsubishi Hyper-Heat (H2i) flash-injection compressors maintain 100% nominal heating output at -5°F and stay online down to -22°F without backup electric strips. Daikin Aurora 18k pushes an impressive 21,600 BTU maximum heating boost down to 5°F and stays operational to -15°F, making it a workhorse for larger living rooms.',
      },
      {
        heading: 'Efficiency & Refrigerant Architecture',
        body: 'At 26.1 SEER2 and 11.5 HSPF2, the FS12NA trims annual heating bills by 11%–14% over the 10.2 HSPF2 Daikin Aurora 18k per delivered BTU. Daikin counters with lower-GWP R-32 refrigerant and rugged commercial-grade outdoor coil coatings.',
      },
      {
        heading: 'Dealer Warranty & Parts Ecosystem',
        body: 'Both units are dealer-channel pro hardware requiring licensed HVAC installation for full 12-year parts/compressor warranties. Mitsubishi Diamond Contractors have the densest parts network in the Northeast and Upper Midwest.',
      },
    ],
    whoShouldSkip: [
      'Skip both dealer flagships if you are conditioning an occasional weekend workshop — a $1,600 Senville AURA delivers 90% of the cold-climate performance for half the installed ticket.',
      'Skip the single 12k Mitsubishi FS12NA if your open room exceeds 600 sq ft in Zone 6–7; step up to the 18k Hyper-Heat or Daikin Aurora 18k.',
      'Do not attempt DIY installation on either unit: manufacturer warranty coverage requires a licensed dealer invoice and AHRI commissioning log.',
    ],
    faqs: [
      {
        q: 'Which unit stays quieter in a master bedroom?',
        a: 'Mitsubishi MSZ-FS12NA runs at 20 dBA low fan speed versus 23 dBA on the Daikin Aurora 18k, and its 3D i-See sensor directs airflow away from occupants.',
      },
      {
        q: 'Do both units require 208/230V wiring?',
        a: 'Yes. Mitsubishi FS12NA uses a 208/230V 15A circuit (14 AWG), while Daikin Aurora 18k uses a 208/230V 20A circuit (12 AWG).',
      },
      {
        q: 'Is R-32 refrigerant better than R-410A in cold weather?',
        a: 'R-32 has roughly one-third the Global Warming Potential of R-410A and slightly higher volumetric heat transfer, though compressor flash-injection design matters more below 0°F.',
      },
    ],
  },
  {
    slug: 'senville-leto-vs-pioneer-diamante',
    title: 'Senville LETO 12k vs Pioneer Diamante Pro 12k',
    description: 'Budget 115V mini-split showdown: Senville LETO 12k (20.8 SEER2, 5°F) vs Pioneer Diamante Pro 12k (21.5 SEER2, -13°F). Specs, kWh math & clear winner.',
    h1: 'Senville LETO 12k vs Pioneer Diamante Pro 12k: Best Value 115V Split',
    unitAId: 'senville-leto-12k',
    unitBId: 'pioneer-diamante-pro-12k',
    winnerId: 'pioneer-diamante-pro-12k',
    winnerLabel: 'Winner Overall: Pioneer Diamante Pro 12k',
    quickVerdict:
      'Pick the Pioneer Diamante Pro 12k over the Senville LETO 12k for almost every 115V pro-vac install: Pioneer delivers higher efficiency (21.5 vs 20.8 SEER2, 9.4 vs 9.0 HSPF2), quieter indoor airflow (25 vs 26 dBA), and an 18°F colder heating floor (-13°F vs 5°F) on the exact same 115V 20A circuit.',
    presetQuery: '?sqft=450&zone=3-4&insul=avg',
    presetLabel: 'Load 450 sq ft Zone 3–4 Budget Preset',
    scenarioSqft: 450,
    scenarioZone: '3-4',
    kwhRate: 0.16,
    workedMathSummary:
      'In a 450 sq ft Zone 3–4 office (9,450 BTU cooling, 9,900 BTU heating, $0.16/kWh): Pioneer Diamante Pro 12k uses 268 kWh cooling + 702 kWh heating = 970 kWh/yr ($155/yr). Senville LETO 12k uses 277 kWh cooling + 733 kWh heating = 1,010 kWh/yr ($162/yr), saving $35 over 5 years while adding -13°F freeze resilience.',
    technicalBreakdown: [
      {
        heading: 'Winter Heating Margin (-13°F vs 5°F)',
        body: 'The single biggest gap between these two budget 115V units is low-ambient heating. Senville LETO 12k stops being reliable near 5°F, making it strictly a Zone 1–3 cooling-first unit. Pioneer Diamante Pro 12k stays rated down to -13°F with 12,200 BTU heating capacity, covering Zone 4 and mild Zone 5 winters.',
      },
      {
        heading: 'Line-Set & Commissioning Requirements',
        body: 'Both models ship with 16 ft flared copper line sets (1/4" × 3/8" on Pioneer, 1/4" × 1/2" on Senville LETO) and require an EPA 608 technician or verified vacuum pump pull below 500 microns before opening the service valves.',
      },
      {
        heading: 'Warranty & Electrical Specs',
        body: 'Both run on 115V 20A single-pole breakers with 12 AWG copper wire. Neither is pre-charged for DIY zero-tool assembly, so budget $400–$800 for licensed commissioning if you do not own a vacuum pump, micron gauge, and nitrogen regulator.',
      },
    ],
    whoShouldSkip: [
      'Skip both units if you refuse to pay for vacuum-pump commissioning — buy the MRCOOL DIY 4th Gen 12k instead.',
      'Skip Senville LETO 12k if your zip code sees winter nights below 10°F; step up to Pioneer Diamante Pro (-13°F) or Senville AURA (-22°F).',
      'Call a licensed HVAC pro for nitrogen pressure testing before releasing refrigerant on any flared copper connection.',
    ],
    faqs: [
      {
        q: 'Do Senville LETO and Pioneer Diamante Pro come pre-charged?',
        a: 'The outdoor condensers are pre-charged with refrigerant, but the copper line sets are NOT pre-charged and must be pressure-tested and evacuated with a vacuum pump.',
      },
      {
        q: 'Which unit is better for a 400 sq ft detached shed in Texas?',
        a: 'Both handle 400 sq ft in Texas easily, though Pioneer Diamante Pro wins on 21.5 SEER2 efficiency and sudden winter freeze protection down to -13°F.',
      },
      {
        q: 'What breaker size do both 12k 115V units need?',
        a: 'Both specify a dedicated 115V 20A single-pole circuit wired with 12 AWG copper to an outdoor disconnect.',
      },
    ],
  },
  {
    slug: '115v-vs-230v-mini-split',
    title: '115V vs 230V Mini-Split: Amps, Cost & BTU Cutoff',
    description: 'Engineering breakdown of 115V vs 208/230V mini-splits: amperage draw, breaker sizing, 12k BTU ceiling, and why 230V wins for cold climates.',
    h1: '115V vs 208/230V Mini-Split Heat Pumps: Engineering & Electrical Cutoff',
    unitAId: 'mrcool-diy-4th-gen-12k',
    unitBId: 'mitsubishi-msz-fs12na',
    winnerId: 'mitsubishi-msz-fs12na',
    winnerLabel: 'Winner for Cold Climates & 18k+: 208/230V',
    quickVerdict:
      'Use a 115V mini-split ONLY for single-zone 9k–12k BTU rooms under 550 sq ft in IECC Zone 1–4 where pulling a double-pole 230V circuit is prohibitively expensive. Use 208/230V for every 18k–36k BTU unit, every multi-zone condenser, and every sub-zero cold-climate heat pump: 230V cuts amperage in half, unlocks 26+ SEER2 inverters, and supports base-pan heaters.',
    presetQuery: '?sqft=600&zone=5&insul=avg',
    presetLabel: 'Check 600 sq ft Voltage Cutoff in Calculator',
    scenarioSqft: 600,
    scenarioZone: '5',
    kwhRate: 0.18,
    workedMathSummary:
      'Electrical Ohm-law proof at 1,800W peak heating load: A 115V compressor draws 1,800W / 115V = 15.7A (pushing a 20A breaker near its 80% continuous 16A NEC limit). A 230V compressor delivering identical wattage draws 1,800W / 230V = 7.8A — half the current, lower copper voltage drop on long runs, and zero nuisance trips.',
    technicalBreakdown: [
      {
        heading: 'Does 230V Use Less Electricity Than 115V?',
        body: 'Voltage alone does not lower your kWh bill because utilities bill in kilowatt-hours (Watts × Hours). However, 230V mini-split inverters consistently achieve higher SEER2 (23.0–29.4 SEER2 vs 19.0–22.0 SEER2 on 115V) and higher HSPF2 (10.2–12.2 vs 8.5–9.5), which genuinely cuts annual kWh by 18%–28%.',
      },
      {
        heading: 'Hard BTU Ceiling on 115V Circuits',
        body: 'No reputable manufacturer builds an 18,000 BTU or 24,000 BTU condenser on 115V because peak startup and defrost current would exceed a 20A residential circuit. Once your Manual J load crosses 13,800 BTU, 208/230V is mandatory.',
      },
      {
        heading: 'Breaker, Wire Gauge & Disconnect Standards',
        body: 'A 115V 12k unit uses 12 AWG copper on a 20A single-pole breaker. A 230V 12k Hyper-Heat uses 14 AWG on a 15A double-pole breaker, while 18k–24k 230V units use 10 AWG on 25A–30A double-pole breakers. Every outdoor condenser requires a line-of-sight weatherproof disconnect switch.',
      },
    ],
    whoShouldSkip: [
      'Skip 115V units if your space is over 550 sq ft or in IECC Zone 6–7 — no 115V unit offers true -22°F 100%-capacity Hyper-Heat.',
      'Skip 230V trenching for a 300 sq ft backyard shed if a dedicated 115V 20A sub-panel circuit is already sitting on the exterior wall.',
      'Never tap a mini-split onto a shared bedroom outlet circuit; hire a licensed electrician to pull a dedicated NEC-compliant branch circuit.',
    ],
    faqs: [
      {
        q: 'Can I convert a 115V mini-split to run on 230V?',
        a: 'No. The inverter board, compressor windings, and internal relays are voltage-specific. Wiring 230V into a 115V condenser destroys the PCB immediately.',
      },
      {
        q: 'Why do 230V 12k units often require smaller wire (14 AWG) than 115V 12k units (12 AWG)?',
        a: 'Because doubling voltage halves amperage: a 230V 12k Hyper-Heat often has a 15A maximum overcurrent protection (MOP) rating versus 20A on 115V.',
      },
      {
        q: 'Do I need a neutral wire for a 230V mini-split?',
        a: 'Most 208/230V outdoor condensers use two hot legs (L1, L2) plus an equipment ground (3 wires total, no neutral), though always verify the unit nameplate.',
      },
    ],
  },
  {
    slug: 'mrcool-diy-vs-pioneer-diamante',
    title: 'MRCOOL DIY 12k vs Pioneer Diamante Pro 12k (2026)',
    description: 'Compare MRCOOL DIY 4th Gen 12k (22.0 SEER2, Quick-Connect) vs Pioneer Diamante Pro 12k (21.5 SEER2, Pro-Vac). Total installed cost & spec verdict.',
    h1: 'MRCOOL DIY 4th Gen 12k vs Pioneer Diamante Pro 12k',
    unitAId: 'mrcool-diy-4th-gen-12k',
    unitBId: 'pioneer-diamante-pro-12k',
    winnerId: 'mrcool-diy-4th-gen-12k',
    winnerLabel: 'Winner for Solo DIYers: MRCOOL DIY 12k',
    quickVerdict:
      'On pure hardware specs these two 115V 12k units are nearly twins (-13°F floor, 22.0 vs 21.5 SEER2, 9.5 vs 9.4 HSPF2). Choose MRCOOL DIY 12k if you are installing it yourself without a vacuum pump — it is 5 dBA quieter (20 vs 25 dBA) and avoids $500–$800 in HVAC commissioning fees. Choose Pioneer Diamante Pro 12k only if you already own a vacuum pump and flaring kit.',
    presetQuery: '?sqft=450&zone=4&insul=avg',
    presetLabel: 'Load 450 sq ft Single-Room Preset',
    scenarioSqft: 450,
    scenarioZone: '3-4',
    kwhRate: 0.17,
    workedMathSummary:
      'Annual electricity difference at 450 sq ft Zone 3–4 ($0.17/kWh) is less than $6/year (22.0 vs 21.5 SEER2). The real financial delta is installation: Pioneer requires $500–$800 in pro-vac commissioning (or $250 in vacuum/gauge tools), erasing its lower box price for first-time single-unit homeowners.',
    technicalBreakdown: [
      {
        heading: 'Acoustic Comfort (20 dBA vs 25 dBA)',
        body: 'Decibels are logarithmic: 25 dBA is noticeably more audible than 20 dBA in a quiet bedroom or recording office. MRCOOL DIY 12k wins for sleeping spaces.',
      },
      {
        heading: 'Pre-Charged Quick-Connect vs Cut-to-Length Flared Copper',
        body: 'Pioneer Diamante Pro lets an installer cut the 16 ft 1/4" × 3/8" copper line to exact wall length for a razor-clean exterior look. MRCOOL forces you to coil any unused portion of its 25 ft pre-charged line behind the condenser.',
      },
      {
        heading: 'Low-Ambient Heating Parity',
        body: 'Both models carry a -13°F minimum operating floor and 5°F nominal rating, making both solid three-season and moderate-winter Zone 3–5 workhorses.',
      },
    ],
    whoShouldSkip: [
      'Skip MRCOOL DIY 12k if strict HOA rules forbid visible coiled excess line sets behind the outdoor condenser.',
      'Skip Pioneer Diamante Pro 12k if you plan to skip the nitrogen pressure test and micron vacuum pull — trapped moisture turns refrigerant oil acidic and kills the compressor in 18 months.',
      'Hire a licensed HVAC pro if your run requires brazing or climbing above a first-story ladder.',
    ],
    faqs: [
      {
        q: 'Which unit is easier to repair in 5 years?',
        a: 'Pioneer uses standard SAE 45° flared copper fittings that any HVAC tech can re-flare and recharge, whereas MRCOOL proprietary Quick-Connect couplers require MRCOOL replacement line sets.',
      },
      {
        q: 'Do both units run on a standard 115V 20A circuit?',
        a: 'Yes. Both require a dedicated 115V 20A single-pole breaker with 12 AWG wire and an outdoor disconnect.',
      },
      {
        q: 'Which is quieter indoors?',
        a: 'MRCOOL DIY 4th Gen 12k runs down to 20 dBA compared to 25 dBA on the Pioneer Diamante Pro 12k.',
      },
    ],
  },
  {
    slug: 'mrcool-diy-12k-vs-della-vario',
    title: 'MRCOOL DIY 12k vs Della Vario 12k (2026 Verdict)',
    description: 'MRCOOL DIY 12k (22.0 SEER2, -13°F, 20 dBA) vs Della Vario 12k (19.0 SEER2, 5°F, 27 dBA). Worked 5-year kWh payback and install reality.',
    h1: 'MRCOOL DIY 4th Gen 12k vs Della Vario 12k: Payback & Noise Test',
    unitAId: 'mrcool-diy-4th-gen-12k',
    unitBId: 'della-vario-12k',
    winnerId: 'mrcool-diy-4th-gen-12k',
    winnerLabel: 'Winner Overall: MRCOOL DIY 4th Gen 12k',
    quickVerdict:
      'MRCOOL DIY 12k beats Della Vario 12k across every measurable engineering metric: +3.0 SEER2 (22.0 vs 19.0), +1.0 HSPF2 (9.5 vs 8.5), 7 dBA quieter indoors (20 vs 27 dBA), and an 18°F colder winter floor (-13°F vs 5°F). Buy Della Vario 12k strictly as a low-duty cooling-only unit for a mild-climate shed when you already own a vacuum pump.',
    presetQuery: '?sqft=400&zone=1-2&insul=avg',
    presetLabel: 'Load 400 sq ft Hot-Humid Shed Preset',
    scenarioSqft: 400,
    scenarioZone: '1-2',
    kwhRate: 0.17,
    workedMathSummary:
      'In a 400 sq ft Zone 1–2 room (9,800 BTU cooling, 1,650 cooling hours, $0.17/kWh): MRCOOL DIY 12k (22.0 SEER2) consumes 427 kWh/yr cooling vs 494 kWh/yr on Della Vario 12k (19.0 SEER2) — plus 12% lower heating kWh — saving roughly $110–$175 over 5 years while eliminating pro-vac labor.',
    technicalBreakdown: [
      {
        heading: 'Noise Floor (20 dBA vs 27 dBA)',
        body: 'At 27 dBA, the Della Vario 12k indoor blower is clearly audible in a quiet bedroom or podcast studio. MRCOOL DIY 12k drops to 20 dBA, matching premium Japanese dealer units.',
      },
      {
        heading: 'Winter Capability (-13°F vs 5°F)',
        body: 'Della Vario 12k is built for mild winters down to 5°F. MRCOOL DIY 12k stays online to -13°F, protecting pipes and workshops through hard freezes.',
      },
      {
        heading: 'Circuit & Commissioning Reality',
        body: 'Della Vario 12k draws slightly lower max amps (15A 115V breaker) than MRCOOL (20A 115V), but Della requires a full vacuum pump pull and flare torque check. Paying an HVAC tech $600 to commission a budget unit erases its price advantage.',
      },
    ],
    whoShouldSkip: [
      'Skip Della Vario 12k in any Zone 4–7 climate or noise-sensitive bedroom.',
      'Skip MRCOOL DIY 12k if you only run a backyard shed AC 20 weekends a year and already have EPA 608 evacuation tools on your workbench.',
      'Always install a 120V HVAC surge protector on budget inverter boards — voltage sags destroy control PCBs faster than mechanical wear.',
    ],
    faqs: [
      {
        q: 'Is Della Vario 12k a DIY pre-charged unit like MRCOOL?',
        a: 'No. While the outdoor unit holds factory refrigerant, the copper line set must be flared, pressure-tested, and evacuated with a vacuum pump before opening the valves.',
      },
      {
        q: 'How much louder is 27 dBA than 20 dBA?',
        a: 'A 7 dBA increase feels roughly 60%–70% louder to the human ear in a quiet room.',
      },
      {
        q: 'Can Della Vario 12k heat a garage in winter?',
        a: 'Only in mild climates where outdoor temperatures stay above 15°F–20°F; below 5°F its heating output drops steeply.',
      },
    ],
  },
  {
    slug: 'mitsubishi-hyper-heat-vs-fujitsu-xlth',
    title: 'Mitsubishi FS12NA vs Fujitsu 12k XLTH (2026)',
    description: '26.1 vs 29.4 SEER2 cold-climate flagship duel: Mitsubishi MSZ-FS12NA (-22°F) vs Fujitsu Halcyon 12k XLTH (-15°F, 19 dBA, 16k heat BTU).',
    h1: 'Mitsubishi MSZ-FS12NA Hyper-Heat vs Fujitsu Halcyon 12k XLTH',
    unitAId: 'mitsubishi-msz-fs12na',
    unitBId: 'fujitsu-halcyon-12k-xlth',
    winnerId: 'fujitsu-halcyon-12k-xlth',
    winnerLabel: 'Winner for High kWh Rates ($0.25+): Fujitsu 12k XLTH',
    quickVerdict:
      'Pick the Fujitsu Halcyon 12k XLTH if your electricity exceeds $0.25/kWh (New England, California, Hawaii) and winter lows stay above -15°F: its class-leading 29.4 SEER2, 12.2 HSPF2, 16,000 BTU heating boost, and 19 dBA acoustics are unmatched. Pick the Mitsubishi MSZ-FS12NA Hyper-Heat if you face -20°F cold snaps or want the widest dealer parts network.',
    presetQuery: '?sqft=500&zone=6-7&insul=tight',
    presetLabel: 'Load 500 sq ft High-Rate Zone 6–7 Preset',
    scenarioSqft: 500,
    scenarioZone: '6-7',
    kwhRate: 0.32,
    workedMathSummary:
      'At $0.32/kWh in a tight 500 sq ft Zone 6–7 home (15,640 BTU heating, 2,500 heating hours): Fujitsu 12k XLTH (12.2 HSPF2) uses 1,859 kWh/yr ($595/yr) vs Mitsubishi FS12NA (11.5 HSPF2) at 1,972 kWh/yr ($631/yr), saving ~$180–$240 over 5 years plus delivering 2,400 extra BTU of heating headroom.',
    technicalBreakdown: [
      {
        heading: 'Peak Efficiency (29.4 SEER2 / 12.2 HSPF2 vs 26.1 / 11.5)',
        body: 'Fujitsu Halcyon 12k XLTH sits at the very top of the 2026 AHRI efficiency leaderboard with 29.4 SEER2 cooling and 12.2 HSPF2 heating. Over a 15-year service life in Massachusetts or Connecticut ($0.30+/kWh), that margin saves over $650 in utility bills.',
      },
      {
        heading: 'Extreme Sub-Zero Floor (-22°F vs -15°F)',
        body: 'Mitsubishi FS12NA stays rated down to -22°F, giving northern Minnesota, Vermont, and Montana homeowners a 7°F deeper extreme-cold buffer than Fujitsu XLTH (-15°F).',
      },
      {
        heading: 'Serviceability & Parts Lead Time',
        body: 'Both units are 208/230V 15A (14 AWG) licensed-dealer installations. Mitsubishi enjoys faster local distributor parts stocking in rural counties, while Fujitsu parts sometimes ship in 5–10 business days outside metro hubs.',
      },
    ],
    whoShouldSkip: [
      'Skip Fujitsu XLTH if your county has zero certified Fujitsu Elite Contractors within 40 miles.',
      'Skip both flagships if your electricity rate is $0.11/kWh — the 29.4 SEER2 premium takes 14+ years to pay back against a 23.0 SEER2 Senville AURA.',
      'Always verify your installer registers the AHRI certificate for federal/state heat-pump rebates and 12-year warranty activation.',
    ],
    faqs: [
      {
        q: 'Which unit is quieter in a bedroom?',
        a: 'Both are whisper-quiet: Fujitsu 12k XLTH edges out Mitsubishi at 19 dBA vs 20 dBA on low fan speed.',
      },
      {
        q: 'Why does the Fujitsu 12k XLTH list 16,000 BTU heating?',
        a: 'Cold-climate inverters overspeed the compressor in heating mode; Fujitsu XLTH delivers 16,000 BTU nominal heating from a 12,000 BTU cooling chassis.',
      },
      {
        q: 'Do both units qualify for ENERGY STAR Cold Climate rebates?',
        a: 'Yes. Both exceed ENERGY STAR Cold Climate SEER2, HSPF2, and 5°F COP thresholds when installed as matched AHRI systems.',
      },
    ],
  },
  {
    slug: 'senville-aura-vs-daikin-aurora',
    title: 'Senville AURA 18k vs Daikin Aurora 18k (2026)',
    description: '18k cold-climate value vs commercial dealer grade: Senville AURA 18k (23.0 SEER2, -22°F) vs Daikin Aurora 18k (20.0 SEER2, 21.6k heat, -15°F).',
    h1: 'Senville AURA 18k vs Daikin Aurora 18k: Cold-Climate 1.5-Ton Showdown',
    unitAId: 'senville-aura-18k',
    unitBId: 'daikin-aurora-18k',
    winnerId: 'senville-aura-18k',
    winnerLabel: 'Winner on Value & SEER2: Senville AURA 18k',
    quickVerdict:
      'Pick Senville AURA 18k if you want the highest cold-climate specs per dollar: 23.0 SEER2 (vs 20.0), 10.5 HSPF2 (vs 10.2), and a -22°F operating floor (vs -15°F) with a 16 ft copper line set included. Pick Daikin Aurora 18k if you want turnkey local dealer service, 12-year dealer-backed warranty, R-32 refrigerant, and 21,600 BTU peak heating output.',
    presetQuery: '?sqft=850&zone=6-7&insul=avg',
    presetLabel: 'Load 850 sq ft Zone 6–7 1.5-Ton Preset',
    scenarioSqft: 850,
    scenarioZone: '6-7',
    kwhRate: 0.19,
    workedMathSummary:
      'In an 850 sq ft Zone 6–7 space ($0.19/kWh): Senville AURA 18k (23.0 SEER2 / 10.5 HSPF2) uses ~3% less heating kWh and 13% less cooling kWh than Daikin Aurora 18k (20.0 SEER2 / 10.2 HSPF2), saving ~$140 over 5 years while costing significantly less upfront.',
    technicalBreakdown: [
      {
        heading: 'Heating Boost vs Efficiency',
        body: 'Daikin Aurora 18k pushes 21,600 BTU of heating output (2,600 BTU more than Senville AURA 18k), helping open 900–1,000 sq ft living rooms recover faster after setback. Senville AURA counters with 23.0 SEER2 cooling and a -22°F low-ambient rating.',
      },
      {
        heading: 'Included Hardware vs Turnkey Dealer Support',
        body: 'Senville AURA ships direct-to-consumer with a 16 ft 1/4" × 1/2" line set and communication wire, cutting equipment markup sharply. Daikin Aurora is sold through licensed dealers who stock boards, coils, and handle warranty labor locally.',
      },
      {
        heading: 'Electrical Requirements',
        body: 'Senville AURA 18k specifies a 208/230V 25A breaker (10 AWG), while Daikin Aurora 18k specifies a 208/230V 20A breaker (12 AWG).',
      },
    ],
    whoShouldSkip: [
      'Skip Senville AURA 18k if you want a single phone number for 12-year parts + labor warranty support without managing an independent HVAC contractor.',
      'Skip Daikin Aurora 18k for a detached garage or workshop where dealer installation markup pushes payback past 10 years.',
      'Never install an 18k cold-climate unit without a wall bracket or 18-inch snow stand to keep the outdoor coil above winter snowdrifts.',
    ],
    faqs: [
      {
        q: 'Which 18k unit heats colder down to -22°F?',
        a: 'Senville AURA 18k is rated down to -22°F with a factory base-pan heater, compared to -15°F on the Daikin Aurora 18k.',
      },
      {
        q: 'Which unit is quieter indoors?',
        a: 'Daikin Aurora 18k runs at 23 dBA low fan speed versus 25 dBA on Senville AURA 18k.',
      },
      {
        q: 'Do both units require an EPA 608 vacuum pull?',
        a: 'Yes. Neither unit is a pre-charged Quick-Connect DIY system; both require flared copper commissioning and a sub-500 micron vacuum pull.',
      },
    ],
  },
  {
    slug: 'mrcool-diy-18k-vs-24k',
    title: 'MRCOOL DIY 18k vs 24k: Garage & Workshop Cutoff',
    description: 'MRCOOL DIY 4th Gen 18k vs 24k (both 20.5 SEER2, 230V, -13°F). Exact sq ft threshold, 25A vs 30A breaker, and short-cycling risk below 850 sq ft.',
    h1: 'MRCOOL DIY 4th Gen 18k vs 24k: Exact Large-Space Sizing Cutoff',
    unitAId: 'mrcool-diy-4th-gen-18k',
    unitBId: 'mrcool-diy-4th-gen-24k',
    winnerId: 'mrcool-diy-4th-gen-18k',
    winnerLabel: 'Winner for 600–950 sq ft: MRCOOL DIY 18k',
    quickVerdict:
      'Choose MRCOOL DIY 18k for spaces between 600 and 950 sq ft: it runs quieter (24 vs 26 dBA), uses a smaller 1/4" × 1/2" line set and 25A breaker, and modulates lower to dehumidify properly. Step up to MRCOOL DIY 24k strictly above 950 sq ft (or in a 750+ sq ft uninsulated pole barn / 3-car garage with 12 ft ceilings).',
    presetQuery: '?sqft=1100&zone=3-4&insul=poor',
    presetLabel: 'Load 1,100 sq ft Uninsulated Workshop Preset',
    scenarioSqft: 1100,
    scenarioZone: '3-4',
    kwhRate: 0.17,
    workedMathSummary:
      'In a 1,100 sq ft average Zone 3–4 space (8 ft ceiling): cooling load = 23,100 BTU, heating load = 24,200 BTU — squarely inside the 24k nominal tier (9.2 HSPF2). At 750 sq ft average insulation, load drops to 16,500 BTU where the 24k short-cycles and the 18k holds steady inverter modulation.',
    technicalBreakdown: [
      {
        heading: 'Minimum Turndown & Humidity Control',
        body: 'The 24k indoor head moves high-velocity air at 26 dBA and has a minimum inverter output around 6,500 BTU/hr. Installed in a 700 sq ft basement, it satisfies the thermostat too quickly, leaving damp air behind.',
      },
      {
        heading: '3/8" × 5/8" Line-Set Bending Radius',
        body: 'The 24k ships with thick 3/8" × 5/8" pre-charged copper lines that are substantially stiffer to route through a 3.5-inch exterior wall sleeve than the 18k’s 1/4" × 1/2" lines. Plan a wide sweep radius to prevent kinking.',
      },
      {
        heading: 'Electrical Service (25A vs 30A Double-Pole)',
        body: 'Both require 208/230V 10 AWG copper wire, with a 25A double-pole breaker for the 18k and a 30A double-pole breaker for the 24k.',
      },
    ],
    whoShouldSkip: [
      'Skip the 24k in any space under 850 sq ft with standard 8 ft ceilings — use the 18k for quieter airflow and superior dehumidification.',
      'Skip a single 24k head if your 1,200 sq ft floor plan is divided by closed bedroom doors; airflow cannot turn corners, so use a 2-zone or 3-zone system instead.',
      'Call a helper before lifting the 24k outdoor condenser onto a wall bracket — it weighs over 100 lbs.',
    ],
    faqs: [
      {
        q: 'Can one MRCOOL DIY 24k heat and cool a 3-car garage?',
        a: 'Yes. A standard 750–900 sq ft uninsulated 3-car garage with 10 ft ceilings hits 21,000–25,000 BTU load, making the 24k the exact right fit.',
      },
      {
        q: 'Are both 18k and 24k rated to the same SEER2?',
        a: 'Yes, both are rated at 20.5 SEER2 cooling; the 24k edges ahead slightly in heating at 9.2 HSPF2 vs 9.0 HSPF2.',
      },
      {
        q: 'Can I reuse a 25A breaker if I upgrade from 18k to 24k?',
        a: 'Check the nameplate MOP: MRCOOL DIY 24k specifies a 30A double-pole breaker with 10 AWG copper conductors.',
      },
    ],
  },
  {
    slug: 'diy-precharged-vs-pro-vacuum-install',
    title: 'DIY Pre-Charged vs Pro-Vac Mini-Split Install',
    description: 'Engineering comparison of MRCOOL Quick-Connect pre-charged couplers vs EPA 608 flared copper vacuum-pump commissioning. Cost, leak risk & warranty.',
    h1: 'DIY Pre-Charged Quick-Connect vs Pro-Vac Flared Copper Install',
    unitAId: 'mrcool-diy-4th-gen-12k',
    unitBId: 'senville-aura-18k',
    winnerId: 'mrcool-diy-4th-gen-12k',
    winnerLabel: 'Fastest Single-Unit DIY: Pre-Charged Quick-Connect',
    quickVerdict:
      'Choose DIY Pre-Charged (MRCOOL) when installing a single 12k–24k unit on an accessible ground-level wall and you do not want to pay $600–$1,200 for HVAC commissioning. Choose Pro-Vac Flared Copper (Senville, Pioneer, Mitsubishi, Daikin, Fujitsu) whenever you need custom cut-to-length copper runs, -22°F Hyper-Heat, or multi-unit installations.',
    presetQuery: '?sqft=600&zone=3-4&insul=avg',
    presetLabel: 'Size Your Space in the BTU Panel',
    scenarioSqft: 600,
    scenarioZone: '3-4',
    kwhRate: 0.17,
    workedMathSummary:
      'Cost crossover math: A single-unit DIYer pays ~$400–$500 more for a pre-charged MRCOOL box but saves $600–$1,200 in HVAC vacuum/nitrogen labor (net savings: $200–$700). Installing 2+ units flips the math: buying a $350 vacuum pump, micron gauge, and flaring kit lets you buy pro-vac units (Senville/Pioneer) at $500+ savings per zone.',
    technicalBreakdown: [
      {
        heading: 'Why Non-Condensables Kill Mini-Split Compressors',
        body: 'In a flared copper system, air and moisture trapped inside the line set react with POE synthetic compressor oil to form hydrofluoric/organic acid that eats motor windings. Pulling a verified vacuum below 500 microns with a decay test (<200 micron rise in 10 minutes) is non-negotiable.',
      },
      {
        heading: 'Quick-Connect Coupler Tradeoffs',
        body: 'Pre-charged Quick-Connect valves eliminate the vacuum pump step by sealing pressurized refrigerant inside both the condenser and the 25 ft line set. The tradeoff is zero ability to trim excess copper and slightly higher leak risk if couplers are under-torqued.',
      },
      {
        heading: 'EPA Section 608 Legal Boundary',
        body: 'Under EPA Section 608, opening a pressurized refrigerant circuit or buying/handling bulk R-410A/R-454B/R-32 cylinders requires certification. Pre-charged Quick-Connect assemblies are factory-sealed to stay compliant for homeowner assembly.',
      },
    ],
    whoShouldSkip: [
      'Skip DIY pre-charged if your line run exceeds 25 feet or must snake through tight interior stud bays where bulky Quick-Connect nuts cannot pass.',
      'Skip DIY flared-copper assembly if you refuse to buy a digital micron gauge and torque wrench — guessing flare tightness with an adjustable wrench causes slow refrigerant leaks.',
      'Always hire a licensed HVAC technician for second-story condenser mounts or multi-zone manifold systems.',
    ],
    faqs: [
      {
        q: 'Do I still need a torque wrench for MRCOOL Quick-Connect fittings?',
        a: 'Yes. Using two wrenches (one backup, one torque wrench to spec) prevents over-crushing the brass sealing seats.',
      },
      {
        q: 'How long should a pro-vac HVAC tech pull a vacuum on a mini-split?',
        a: 'Time does not prove dryness — a digital micron gauge must drop below 500 microns and hold steady with the pump valved off for 10–15 minutes.',
      },
      {
        q: 'Which installation style lasts longer?',
        a: 'Properly flared, nitrogen-tested, sub-500-micron pro-vac installations have the lowest 10-year leak rate in the HVAC industry.',
      },
    ],
  },
  {
    slug: 'senville-leto-vs-della-vario',
    title: 'Senville LETO 12k vs Della Vario 12k (2026)',
    description: 'Entry-level 115V mini-split comparison: Senville LETO 12k (20.8 SEER2, 9.0 HSPF2) vs Della Vario 12k (19.0 SEER2, 8.5 HSPF2). Specs & verdict.',
    h1: 'Senville LETO 12k vs Della Vario 12k: Entry 115V Budget Comparison',
    unitAId: 'senville-leto-12k',
    unitBId: 'della-vario-12k',
    winnerId: 'senville-leto-12k',
    winnerLabel: 'Winner on Efficiency & Support: Senville LETO 12k',
    quickVerdict:
      'Pick Senville LETO 12k over Della Vario 12k for any regularly occupied mild-climate room: Senville delivers +1.8 higher SEER2 (20.8 vs 19.0), +0.5 HSPF2 (9.0 vs 8.5), slightly lower indoor sound (26 vs 27 dBA), and stronger North American phone/parts support. Pick Della Vario 12k strictly if you are limited to a 15A 115V circuit.',
    presetQuery: '?sqft=380&zone=1-2&insul=avg',
    presetLabel: 'Load 380 sq ft Mild-Climate Preset',
    scenarioSqft: 380,
    scenarioZone: '1-2',
    kwhRate: 0.16,
    workedMathSummary:
      'In a 380 sq ft Zone 1–2 studio (9,310 BTU cooling, 1,650 cooling hours, $0.16/kWh): Senville LETO 12k (20.8 SEER2) draws 428 kWh/yr cooling vs 469 kWh/yr on Della Vario 12k (19.0 SEER2), trimming 5-year electric bills by ~$55 while giving better compressor warranty backing.',
    technicalBreakdown: [
      {
        heading: 'Efficiency & Part-Load Cooling',
        body: 'Senville LETO 12k’s 20.8 SEER2 inverter trims summer amp draw by ~9% compared to Della Vario’s 19.0 SEER2 compressor, noticeable in long Zone 1–2 cooling seasons.',
      },
      {
        heading: 'Shared 5°F Heating Limit',
        body: 'Both models hit their hard heating wall near 5°F. Neither belongs in a northern Zone 5–7 primary heating role; use Pioneer Diamante Pro (-13°F) or Senville AURA (-22°F) for cold winters.',
      },
      {
        heading: '15A vs 20A 115V Circuit Nuance',
        body: 'Della Vario 12k lists a 15A 115V breaker requirement while Senville LETO 12k specifies 20A 115V (12 AWG). Both still require dedicated circuits with an outdoor disconnect.',
      },
    ],
    whoShouldSkip: [
      'Skip both units in IECC Zone 5, 6, or 7 — 5°F heating floors leave you frozen in January.',
      'Skip both units if you need a whisper-quiet 19–20 dBA bedroom head; step up to MRCOOL DIY 12k (20 dBA) or Mitsubishi FS12NA (20 dBA).',
      'Always verify vacuum commissioning below 500 microns with a licensed HVAC pro before releasing the condenser charge.',
    ],
    faqs: [
      {
        q: 'Which budget brand has better parts availability?',
        a: 'Senville maintains stronger North American technical support and replacement board inventory than entry-tier white-label importers.',
      },
      {
        q: 'Do both include a 16 ft copper line set?',
        a: 'Yes, both ship with 16 ft flared copper line sets and communication cable, though wall brackets and line-hide covers are sold separately.',
      },
      {
        q: 'Can either unit cool a 500 sq ft uninsulated garage in Florida?',
        a: 'No. An uninsulated 500 sq ft Zone 1–2 garage exceeds 15,600 BTU cooling load and requires an 18,000 BTU 230V unit.',
      },
    ],
  },
];

export function getCompareUnits(c: ComparePageData): { unitA: MiniSplitUnit; unitB: MiniSplitUnit; winner: MiniSplitUnit } {
  return {
    unitA: getUnitById(c.unitAId),
    unitB: getUnitById(c.unitBId),
    winner: getUnitById(c.winnerId),
  };
}
