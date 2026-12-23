import type { ClimateZone, InsulationGrade, SunExposure } from '../lib/btu-engine';

export interface BtuProofFaq {
  q: string;
  a: string;
}

export interface BtuProofData {
  slug: string;
  title: string; // <= 57 chars final rendered
  description: string; // <= 155 chars
  h1: string;
  sqft: number;
  ceilingFt: number;
  climateZone: ClimateZone;
  insulation: InsulationGrade;
  sunExposure: SunExposure;
  zones: number;
  kwhRate: number;
  quickAnswer: string;
  envelopeNotes: { heading: string; body: string }[];
  whoShouldSkip: string[];
  faqs: BtuProofFaq[];
}

export const BTU_PROOFS: BtuProofData[] = [
  {
    slug: '400-sqft-garage-mini-split',
    title: '400 Sq Ft Garage Mini-Split BTU Size (2026 Proof)',
    description: 'Worked Manual J BTU proof for a 400 sq ft 2-car garage: why uninsulated doors push load from 12k to 18k BTU, plus 115V vs 230V & SEER2 kWh math.',
    h1: '400 Sq Ft Garage Mini-Split BTU Sizing Proof (Insulated vs Uninsulated)',
    sqft: 400,
    ceilingFt: 9,
    climateZone: '5',
    insulation: 'poor',
    sunExposure: 'normal',
    zones: 1,
    kwhRate: 0.17,
    quickAnswer:
      'An uninsulated 400 sq ft garage with a 9 ft ceiling in IECC Zone 5 requires an 18,000 BTU (1.5-ton) 230V mini-split (~17,150 BTU heating load), NOT a 12k unit. Only insulate the walls (R-13), ceiling (R-19), and garage door (R-8+) first if you want to drop down to a 12,000 BTU 115V unit.',
    envelopeNotes: [
      {
        heading: 'Why Garages Break the "20 BTU per Sq Ft" Rule of Thumb',
        body: 'A 16 ft × 7 ft uninsulated metal overhead door acts like a 112 sq ft radiator conducting outdoor winter cold and summer sun straight into the workspace. Paired with an uninsulated concrete slab and 9 ft ceiling volume (+8.5% air volume), the ACCA Manual J envelope multiplier jumps to 1.28×.',
      },
      {
        heading: 'Worked Manual J Load Equation (400 sq ft, 9 ft Ceiling, Zone 5)',
        body: 'Cooling Load = 400 × 19.0 (Zone 5) × 1.085 (9 ft ceiling) × 1.28 (poor insulation) = 10,555 BTU/hr. Heating Load = 400 × 28.5 × 1.085 × 1.28 × 1.08 (defrost recovery) = 17,099 BTU/hr. Because winter heating dominates by 62%, sizing off cooling alone leaves your garage at 52°F in January.',
      },
      {
        heading: 'Condenser Placement & Electrical Protection',
        body: 'Mount the indoor wall head at least 6 inches below the ceiling and away from direct sawdust exhaust if you run a table saw. Feed the 18k 230V condenser from a dedicated 25A double-pole breaker (10 AWG) with an outdoor surge protector to protect the inverter board when power tools cycle on.',
      },
    ],
    whoShouldSkip: [
      'Skip a 12,000 BTU unit if your overhead garage door is bare uninsulated steel — add a $180 rigid foam door insulation kit first or buy an 18,000 BTU unit.',
      'Skip standard 5°F budget units (Senville LETO, Della Vario) in Zone 5–7 garages; cold snaps will lock out heating right when you need freeze protection.',
      'Call a licensed HVAC pro before installing a mini-split in a garage where flammable solvents or heavy paint fumes are sprayed without dedicated exhaust.',
    ],
    faqs: [
      {
        q: 'Can I heat a 400 sq ft garage with a 115V 12k mini-split?',
        a: 'Yes, if the garage is insulated (R-13 walls, insulated door) in IECC Zone 1–4. Uninsulated Zone 5+ garages need 18,000 BTU on 230V.',
      },
      {
        q: 'How much does it cost per month to keep a 400 sq ft garage at 62°F?',
        a: 'With an 18k cold-climate inverter (10.5 HSPF2) at $0.17/kWh, maintaining a 400 sq ft garage costs roughly $38–$55/month during peak winter and $18–$28/month in summer.',
      },
      {
        q: 'Should I mount the outdoor condenser on the ground or wall brackets?',
        a: 'In snowy Zone 5–7 climates, mount the condenser on a 18-inch snow stand or heavy-duty wall bracket so defrost water drains freely without freezing the coil.',
      },
    ],
  },
  {
    slug: '600-sqft-sunroom-btu',
    title: '600 Sq Ft Sunroom Mini-Split BTU Size (2026)',
    description: 'Exact ACCA Manual J BTU sizing for a 600 sq ft glass sunroom with high solar gain. Why 18,000 BTU beats 12k and how to stop afternoon heat soak.',
    h1: '600 Sq Ft Sunroom Mini-Split BTU Sizing Proof (High Solar Gain)',
    sqft: 600,
    ceilingFt: 10,
    climateZone: '3-4',
    insulation: 'avg',
    sunExposure: 'high',
    zones: 1,
    kwhRate: 0.17,
    quickAnswer:
      'A 600 sq ft sunroom with 10 ft ceilings and heavy west-facing glass requires an 18,000 BTU (1.5-ton) 230V mini-split (~17,100 BTU cooling load). A 12,000 BTU unit falls 30% short between 2:00 PM and 6:00 PM when solar radiation pours through triple-wall glass.',
    envelopeNotes: [
      {
        heading: 'Glass Solar Heat Gain Coefficient (SHGC) Penalty',
        body: 'Standard framed walls carry R-13 to R-19 insulation, whereas even double-pane Low-E sunroom windows sit near R-3. With direct afternoon sun, solar gain adds a 1.16× cooling multiplier on top of the 1.17× 10-foot ceiling volume factor.',
      },
      {
        heading: 'Worked Manual J Load Math (600 sq ft, 10 ft Ceiling, High Sun)',
        body: 'Cooling Load = 600 × 21.0 (Zone 3–4) × 1.17 (10 ft ceiling) × 1.0 (avg envelope) × 1.16 (high solar gain) = 17,101 BTU/hr. Heating Load = 600 × 22.0 × 1.17 = 15,444 BTU/hr. Both peak loads sit squarely in the 18,000 BTU 1.5-ton tier.',
      },
      {
        heading: 'Wall-Head Mounting in Glass-Heavy Rooms',
        body: 'Mount the indoor head on the solid interior house wall facing outward toward the glass so conditioned air sweeps across the hot window perimeter. Never mount a mini-split head directly in unshaded south/west sunlight where its return-air thermistor reads false high temperatures.',
      },
    ],
    whoShouldSkip: [
      'Skip a 12,000 BTU unit in any sunroom larger than 400 sq ft with three glass walls — it will run flat-out at 100% speed while the room climbs to 80°F.',
      'Skip a 24,000 BTU unit unless your sunroom exceeds 800 sq ft or has single-pane uninsulated glass; oversizing causes clammy evening humidity.',
      'Consult a structural contractor before cutting a 3-inch line-set hole through a load-bearing sunroom header beam.',
    ],
    faqs: [
      {
        q: 'Is a 12,000 BTU mini-split enough for a 600 sq ft sunroom?',
        a: 'No. Heavy glass solar gain and vaulted ceilings push a 600 sq ft sunroom to ~17,100 BTU cooling load, requiring an 18,000 BTU 230V unit.',
      },
      {
        q: 'Can I use a floor-console mini-split if I have no upper wall space?',
        a: 'Yes. If perimeter windows run floor-to-ceiling, mount the wall head on the shared interior house wall or specify a low-wall floor console.',
      },
      {
        q: 'How much does adding UV window film reduce sunroom BTU load?',
        a: 'Quality spectrally selective Low-E window film cuts solar heat gain by 35%–50%, trimming 2,000–3,000 BTU off peak afternoon cooling load.',
      },
    ],
  },
  {
    slug: '1000-sqft-basement-mini-split',
    title: '1,000 Sq Ft Basement Mini-Split BTU Size (2026)',
    description: 'Manual J BTU proof for a 1,000 sq ft finished basement: why earth-bermed walls cut cooling load, why dehumidification matters, and 18k vs 24k verdict.',
    h1: '1,000 Sq Ft Basement Mini-Split BTU Sizing Proof (Earth-Bermed Load)',
    sqft: 1000,
    ceilingFt: 8,
    climateZone: '5',
    insulation: 'tight',
    sunExposure: 'shaded',
    zones: 1,
    kwhRate: 0.16,
    quickAnswer:
      'An open 1,000 sq ft finished basement in IECC Zone 5 needs an 18,000 BTU (1.5-ton) cold-climate unit if walls are insulated (R-10+ rigid foam), or a 24,000 BTU (2-ton) unit if walls are bare poured concrete. Avoid oversizing in basements so the inverter runs long cycles that strip out damp latent humidity.',
    envelopeNotes: [
      {
        heading: 'Earth-Bermed Thermal Stability & Latent Moisture',
        body: 'Below-grade soil stays near 50°F–55°F year-round, slashing summer cooling load (0.90× shaded solar multiplier) while creating a steady conductive winter heating demand through the slab and foundation walls.',
      },
      {
        heading: 'Worked Manual J Load Math (1,000 sq ft Tight Insulated Basement)',
        body: 'Cooling Load = 1,000 × 19.0 × 1.0 × 0.80 (tight insulated walls) × 0.90 (shaded) = 13,680 BTU/hr. Heating Load = 1,000 × 28.5 × 0.80 × 1.08 = 24,624 BTU/hr (or ~18,200 BTU when heated floors sit directly above). An 18k cold-climate unit with 19,000–21,600 BTU heating (Senville AURA 18k or Daikin Aurora 18k) hits the sweet spot.',
      },
      {
        heading: 'Condensate Pump Requirement Below Grade',
        body: 'Because the indoor wall head sits below exterior ground level, gravity condensate drainage is usually impossible. Budget $110 for a quiet mini-split condensate pump (such as Aspen or Sauermann) to lift condensate water up and out the rim joist.',
      },
    ],
    whoShouldSkip: [
      'Skip a single 24,000 BTU wall head if your 1,000 sq ft basement is partitioned into a closed bedroom, office, and rec room — install a 2-zone 18k or 24k system instead.',
      'Skip gravity-only drain tubing below grade; never trap a horizontal drain line without a dedicated condensate pump.',
      'Call a waterproofing pro before conditioning a basement with active foundation seepage — a mini-split removes airborne vapor, not standing groundwater.',
    ],
    faqs: [
      {
        q: 'Will a mini-split replace my basement dehumidifier?',
        a: 'In summer cooling and Dry Mode, a properly sized 18k inverter removes 30–50 pints/day. During cool 60°F spring/fall weeks when cooling rarely runs, keep a standalone dehumidifier on standby.',
      },
      {
        q: 'Do I need a condensate pump for a basement mini-split?',
        a: 'Yes, unless your basement is a walk-out with an exterior wall above grade where the drain hose can pitch downward continuously.',
      },
      {
        q: 'Should I insulate basement walls before sizing?',
        a: 'Yes. Adding 2-inch rigid XPS foam (R-10) on concrete walls cuts basement heating load by 25%–35% and prevents wall condensation.',
      },
    ],
  },
  {
    slug: 'sub-zero-cold-climate-hyper-heat',
    title: 'Sub-Zero Cold Climate Mini-Split BTU Guide (-22°F)',
    description: 'How to size a mini-split for IECC Zone 6–7 (-15°F to -22°F): capacity derating, base-pan heaters, and Mitsubishi vs Fujitsu vs Senville AURA proof.',
    h1: 'Sub-Zero Cold Climate Hyper-Heat Mini-Split Sizing Proof (Zone 6–7)',
    sqft: 750,
    ceilingFt: 8,
    climateZone: '6-7',
    insulation: 'avg',
    sunExposure: 'normal',
    zones: 1,
    kwhRate: 0.22,
    quickAnswer:
      'In IECC Zone 6–7 (-10°F to -22°F winter lows), size strictly for heating load — NOT summer cooling — and require a cold-climate vapor-injection inverter rated to -15°F or -22°F (Senville AURA 18k, Mitsubishi Hyper-Heat, Daikin Aurora, or Fujitsu XLTH). Standard 5°F heat pumps lose over half their output below zero.',
    envelopeNotes: [
      {
        heading: 'Why Standard Heat Pumps Fail Below 5°F',
        body: 'Standard inverter compressors lose refrigerant mass flow as outdoor air thins and cools, dropping a nominal 18,000 BTU unit to just 7,500–9,000 BTU at 0°F — right when your house heat loss peaks. Cold-climate Hyper-Heat units use flash-injection compressors to maintain 80%–100% capacity at -5°F.',
      },
      {
        heading: 'Worked Zone 6–7 Manual J Proof (750 sq ft Average Home)',
        body: 'Cooling Load = 750 × 18.0 = 13,500 BTU/hr. Heating Load = 750 × 34.0 × 1.15 (defrost & cold-snap recovery) = 29,325 BTU/hr for older 1980s walls, dropping to 23,460 BTU/hr in tight spray-foam builds. Sizing by the 13,500 BTU summer load would leave you 10,000+ BTU short in January.',
      },
      {
        heading: 'Mandatory Snow Stand & Base-Pan Heater Checklist',
        body: 'Never place a Zone 6–7 condenser directly on a ground pad. Elevate it 18–24 inches on a heavy-duty snow stand, confirm a factory base-pan heater is installed, and verify the condensate drain plug is removed so defrost meltwater cannot freeze into the fan blades.',
      },
    ],
    whoShouldSkip: [
      'Skip Senville LETO and Della Vario completely in Zone 6–7 — both carry a 5°F heating floor.',
      'Skip 115V units for primary sub-zero heating; every true -22°F cold-climate heat pump runs on 208/230V.',
      'Keep a backup heat source (wood stove, baseboard, or existing boiler) if your zip code regularly drops below -25°F for 48+ hours.',
    ],
    faqs: [
      {
        q: 'Do mini-splits really work at -20°F?',
        a: 'Yes, if they are true cold-climate vapor-injection models (Mitsubishi Hyper-Heat, Senville AURA -22°F). Standard 5°F units will not.',
      },
      {
        q: 'How often does defrost mode run in sub-zero weather?',
        a: 'In humid 20°F–35°F snowstorms, defrost runs every 45–90 minutes for 5–8 minutes. In dry -10°F air, frost builds much more slowly.',
      },
      {
        q: 'Will oversizing for winter heating ruin summer cooling in Zone 6–7?',
        a: 'Modern cold-climate inverters modulate down to 20%–30% capacity, handling mild Zone 6–7 summers cleanly without severe short-cycling.',
      },
    ],
  },
  {
    slug: 'multi-zone-2-room-sizing',
    title: '2-Zone Mini-Split Sizing Proof (18k vs 24k)',
    description: 'How to size a 2-zone mini-split for two rooms (1,200–1,400 sq ft): 9k+9k vs 12k+12k head splits, condenser turndown math, and 2 single-zone tradeoff.',
    h1: '2-Zone Mini-Split Sizing Proof: Head Allocation & Condenser Math',
    sqft: 1400,
    ceilingFt: 8,
    climateZone: '6-7',
    insulation: 'tight',
    sunExposure: 'normal',
    zones: 2,
    kwhRate: 0.19,
    quickAnswer:
      'For two rooms totaling 1,200–1,400 sq ft (such as an 800 sq ft living area + 600 sq ft master suite), pair a 24,000 BTU 230V outdoor condenser with a 12k + 12k (or 15k + 9k) indoor head split — OR install two independent single-zone condensers for 18% higher SEER2 and better bedroom turndown.',
    envelopeNotes: [
      {
        heading: 'The Multi-Zone Minimum Modulation Trap',
        body: 'A 24k multi-zone outdoor condenser carries a higher minimum compressor floor (~7,500–8,500 BTU/hr) than a single 9k condenser (~2,200 BTU/hr). When only one small bedroom calls for heating at night, a large multi-zone condenser can overheat the room by 3°F–4°F before cycling off.',
      },
      {
        heading: 'Worked 2-Zone Load Math (1,400 sq ft Tight Zone 6–7)',
        body: 'Total Cooling Load = 1,400 × 18.0 × 0.80 × 1.04 (multi-zone line loss) = 20,966 BTU/hr. Total Heating Load = 1,400 × 34.0 × 0.80 × 1.15 × 1.04 = 45,532 BTU/hr in unassisted sub-zero conditions (split across a 24k–36k hyper-heat condenser or two 18k single-zone condensers).',
      },
      {
        heading: 'When Two Single-Zone Units Beat One Multi-Zone Condenser',
        body: 'If exterior wall space allows two condensers, two single-zone units deliver higher SEER2 (23–29 vs 19–21), full redundancy if one unit needs service, and independent heating/cooling modes simultaneously (one room can cool while the other heats).',
      },
    ],
    whoShouldSkip: [
      'Skip a 1-to-2 multi-zone system if one room needs cooling while the other needs heating at the same time — single-condenser multi-zones lock all heads to the same mode.',
      'Skip pairing a 6k bedroom head onto a massive 36k multi-zone condenser; the turndown mismatch causes constant cycling.',
      'Hire a licensed HVAC pro for multi-zone branch wiring — swapping A/B communication wires between indoor heads causes immediate E1/P4 fault codes.',
    ],
    faqs: [
      {
        q: 'Can a 2-zone mini-split heat one room and cool another at the same time?',
        a: 'No. Both indoor heads share one outdoor reversing valve and must run in the same mode (both Heat or both Cool).',
      },
      {
        q: 'Are two single-zone mini-splits more efficient than one 2-zone unit?',
        a: 'Yes. Single-zone units typically score 3 to 6 SEER2 points higher and modulate far lower at night.',
      },
      {
        q: 'What breaker does a 24k 2-zone condenser require?',
        a: 'Most 24k 2-zone condensers require a dedicated 208/230V 30A double-pole breaker with 10 AWG copper wire.',
      },
    ],
  },
  {
    slug: '300-sqft-home-office-mini-split',
    title: '300 Sq Ft Home Office Mini-Split BTU Size (2026)',
    description: 'Manual J BTU proof for a 300 sq ft backyard office or bedroom: why 9k–12k 115V units win, 19–20 dBA microphone noise floor, and kWh cost.',
    h1: '300 Sq Ft Home Office Mini-Split BTU Sizing Proof (Quiet 115V)',
    sqft: 300,
    ceilingFt: 8,
    climateZone: '3-4',
    insulation: 'avg',
    sunExposure: 'normal',
    zones: 1,
    kwhRate: 0.17,
    quickAnswer:
      'A 300 sq ft home office or detached backyard studio needs a 9,000 BTU or 12,000 BTU 115V inverter mini-split (~6,600 BTU design load + 800 BTU computer/monitor internal gain). Prioritize indoor sound rating (19–20 dBA) over extra BTU so Zoom calls stay dead silent.',
    envelopeNotes: [
      {
        heading: 'Internal Equipment Heat Gain (Monitors & PCs)',
        body: 'Two 27-inch monitors, a workstation desktop, and one person add roughly 1,100–1,400 BTU/hr of continuous sensible heat inside a closed 300 sq ft office. Factor that internal gain in during summer cooling.',
      },
      {
        heading: 'Worked Manual J Load Math (300 sq ft, 8 ft Ceiling, Zone 3–4)',
        body: 'Envelope Cooling = 300 × 21.0 = 6,300 BTU/hr (+1,200 BTU office gear = 7,500 BTU/hr). Heating Load = 300 × 22.0 = 6,600 BTU/hr. A 9k or 12k inverter (MRCOOL DIY 12k at 20 dBA or Fujitsu 12k XLTH at 19 dBA) throttles down smoothly to 2,500–3,200 BTU/hr all day.',
      },
      {
        heading: 'Zero-Draft Wall Placement for Desks',
        body: 'Never mount the indoor head directly behind your chair or blasting straight down onto your keyboard. Aim the louver sweep parallel to the desk wall and choose a 19–20 dBA model to stay below condenser-mic noise floors.',
      },
    ],
    whoShouldSkip: [
      'Skip 18,000 BTU units in any 300 sq ft office — severe oversizing will make the room feel cold and clammy within 5 minutes.',
      'Skip 27 dBA budget blowers (Della Vario) if you record audio, video, or take frequent client calls.',
      'Verify your office sub-panel has a spare 20A 115V slot before ordering a 115V mini-split.',
    ],
    faqs: [
      {
        q: 'Is a 12,000 BTU mini-split too big for a 300 sq ft office?',
        a: 'A variable-speed inverter 12k (like MRCOOL DIY 12k or Mitsubishi FS12NA) modulates down to ~3,000 BTU and works cleanly in 300 sq ft, especially with office computer heat.',
      },
      {
        q: 'How much electricity does a 300 sq ft office mini-split use per month?',
        a: 'At $0.17/kWh in Zone 3–4, conditioning a 300 sq ft office 9 hours/day costs roughly $10–$16/month.',
      },
      {
        q: 'Which mini-split is quietest for Zoom calls?',
        a: 'Fujitsu Halcyon 12k XLTH (19 dBA), Mitsubishi MSZ-FS12NA (20 dBA), and MRCOOL DIY 12k (20 dBA) are quieter than a whispered library.',
      },
    ],
  },
  {
    slug: '500-sqft-detached-workshop-btu',
    title: '500 Sq Ft Detached Workshop Mini-Split BTU Size',
    description: 'Worked Manual J sizing for a 500 sq ft detached metal or wood workshop with 10 ft ceilings: 18,000 BTU 230V proof, dust filter tips & kWh cost.',
    h1: '500 Sq Ft Detached Workshop Mini-Split BTU Sizing Proof (10 ft Ceiling)',
    sqft: 500,
    ceilingFt: 10,
    climateZone: '5',
    insulation: 'poor',
    sunExposure: 'normal',
    zones: 1,
    kwhRate: 0.16,
    quickAnswer:
      'A 500 sq ft detached workshop with 10 ft ceilings and light/poor insulation in Zone 5 requires an 18,000 BTU to 24,000 BTU 230V mini-split (~23,050 BTU winter heating load). Insulating the roof rafters to R-19 drops the requirement cleanly into an 18,000 BTU unit (Senville AURA 18k or MRCOOL DIY 18k).',
    envelopeNotes: [
      {
        heading: '10-Foot Ceiling Volume & Radiant Roof Loss',
        body: 'Detached metal or pole-frame workshops lose heat through uninsulated roof decks 3× faster than standard homes. A 10 ft ceiling adds +17% air volume, pushing heat demand past 22,000 BTU unless radiant barrier or spray foam is added.',
      },
      {
        heading: 'Worked Manual J Load Math (500 sq ft, 10 ft Ceiling, Zone 5)',
        body: 'Cooling Load = 500 × 19.0 × 1.17 × 1.28 = 14,227 BTU/hr. Heating Load = 500 × 28.5 × 1.17 × 1.28 × 1.08 = 23,048 BTU/hr. Adding R-19 insulation drops heating load to 18,006 BTU/hr — a direct match for an 18k cold-climate unit.',
      },
      {
        heading: 'Sawdust & Metal-Grinding Coil Maintenance',
        body: 'Fine woodworking dust clogs mini-split blower wheels quickly. Clean the washable mesh pre-filters every 2 weeks and keep an overhead shop air scrubber running whenever sanding or cutting MDF.',
      },
    ],
    whoShouldSkip: [
      'Skip installing a mini-split in an uninsulated corrugated-steel shed without sealing daylight gaps around the eaves — you will heat the outdoors.',
      'Skip 115V 12k units in 500 sq ft workshops with 10 ft ceilings; they lack the recovery punch after opening bay doors.',
      'Hire a licensed electrician to trench 230V 10 AWG UF-B or THWN-2 conduit out to a detached shop sub-panel.',
    ],
    faqs: [
      {
        q: 'Can a mini-split handle woodworking sawdust?',
        a: 'Yes, if you wash the indoor intake filters every 14 days and avoid pointing dust-collector exhaust directly at the wall head.',
      },
      {
        q: 'Should I leave my workshop mini-split on 50°F freeze protection all winter?',
        a: 'Yes. Senville AURA and MRCOOL units include a 46°F–50°F Freeze Protection mode that keeps glues, finishes, and tools safe for pennies a day.',
      },
      {
        q: 'Is 18k or 24k better for a 500 sq ft uninsulated shop?',
        a: '24k if completely uninsulated in Zone 5+; 18k if you add basic R-13 walls and R-19 ceiling insulation.',
      },
    ],
  },
  {
    slug: '800-sqft-adu-studio-mini-split',
    title: '800 Sq Ft ADU & Studio Mini-Split BTU Size (2026)',
    description: 'Manual J BTU proof for an 800 sq ft Accessory Dwelling Unit (ADU): 18,000 BTU single-zone vs 2-zone layout, 230V electrical & SEER2 operating cost.',
    h1: '800 Sq Ft ADU & Studio Mini-Split BTU Sizing Proof (IECC 2021 Tight)',
    sqft: 800,
    ceilingFt: 9,
    climateZone: '3-4',
    insulation: 'tight',
    sunExposure: 'normal',
    zones: 1,
    kwhRate: 0.24,
    quickAnswer:
      'A modern code-built 800 sq ft ADU (IECC 2021 tight insulation, 9 ft ceiling) in Zone 3–4 requires an 18,000 BTU 230V mini-split (~15,300 BTU design load) for an open studio layout, or a 2-zone 18k system (12k living + 6k/9k bedroom) if a closed bedroom door blocks airflow.',
    envelopeNotes: [
      {
        heading: 'Modern Code-Tight Envelope Advantage (0.80× Multiplier)',
        body: 'Newly permitted ADUs built with R-21 walls, R-38 ceilings, and Low-E double-pane windows cut thermal load by 20% compared to 1980s housing stock. Do NOT use legacy 1980s sizing charts on a new ADU or you will oversize by half a ton.',
      },
      {
        heading: 'Worked Manual J Load Math (800 sq ft Tight ADU, Zone 3–4)',
        body: 'Cooling Load = 800 × 21.0 × 1.085 (9 ft ceiling) × 0.80 (tight build) = 14,582 BTU/hr. Heating Load = 800 × 22.0 × 1.085 × 0.80 = 15,277 BTU/hr. Both sit cleanly under an 18,000 BTU inverter with 15%–20% reserve headroom.',
      },
      {
        heading: 'Rental Durability & High-Rate SEER2 Payback',
        body: 'In California or Pacific Northwest ADU markets ($0.24–$0.40/kWh), stepping up from 20.5 SEER2 to 23.0+ SEER2 saves $180–$320/year on tenant utility bills and boosts appraisal/code compliance (Title 24 / ENERGY STAR).',
      },
    ],
    whoShouldSkip: [
      'Skip a single-zone wall head if your 800 sq ft ADU has a separate walled-off bedroom with a solid door — the bedroom will run 6°F warmer/colder than the living area.',
      'Skip 115V 12k units in an 800 sq ft ADU; peak cooking + guest heat gain pushes load past 14,500 BTU.',
      'Check local ADU permitting rules: many jurisdictions require an AHRI-matched system and Manual J printout for final mechanical sign-off.',
    ],
    faqs: [
      {
        q: 'Can one 18,000 BTU mini-split heat and cool an 800 sq ft open ADU?',
        a: 'Yes. In a modern tight-envelope open studio, 18,000 BTU covers the ~15,277 BTU Manual J load with zero strain.',
      },
      {
        q: 'What if my 800 sq ft ADU has a separate bedroom?',
        a: 'Use a 2-zone 18k condenser with a 12k living-room head and a 6k or 9k bedroom head so both rooms hold exact setpoint.',
      },
      {
        q: 'Do I need a licensed HVAC installer for an ADU building permit?',
        a: 'In most U.S. cities, permitted ADU mechanical inspections require AHRI certificates and pressure-test documentation from a licensed contractor.',
      },
    ],
  },
  {
    slug: '1500-sqft-open-floor-plan-btu',
    title: '1,500 Sq Ft Open Floor Plan Mini-Split BTU Size',
    description: 'Manual J BTU proof for a 1,500 sq ft open great room or barndominium: why 24k falls short, 36k vs dual-18k layout math, and 30A–40A 230V wiring.',
    h1: '1,500 Sq Ft Open Floor Plan Mini-Split BTU Sizing Proof (24k vs 36k)',
    sqft: 1500,
    ceilingFt: 10,
    climateZone: '3-4',
    insulation: 'avg',
    sunExposure: 'normal',
    zones: 2,
    kwhRate: 0.17,
    quickAnswer:
      'A 1,500 sq ft open floor plan with 10 ft ceilings in Zone 3–4 carries a ~40,100 BTU design load — far too large for a single 24,000 BTU head. Install either a 36,000 BTU 2-zone system (18k + 18k heads) or two independent 18,000 BTU single-zone condensers placed at opposite ends of the space.',
    envelopeNotes: [
      {
        heading: 'Air-Throw Distance Limit of a Single Wall Head',
        body: 'Even a 24,000 BTU wall head only throws conditioned air effectively 28–35 feet before velocity drops. A 50-foot open barndominium or great room heated from one end develops an 8°F–10°F temperature gradient from front to back.',
      },
      {
        heading: 'Worked Manual J Load Math (1,500 sq ft, 10 ft Ceiling, Zone 3–4)',
        body: 'Cooling Load = 1,500 × 21.0 × 1.17 × 1.04 (2-zone overhead) = 38,329 BTU/hr. Heating Load = 1,500 × 22.0 × 1.17 × 1.04 = 40,154 BTU/hr. Tight spray-foam insulation (0.80×) drops load to ~32,120 BTU/hr — a clean match for two 18,000 BTU heads.',
      },
      {
        heading: 'Why Dual 18k Single-Zone Beats One 36k Multi-Zone',
        body: 'Two separate 18k condensers (each on a 230V 25A breaker) deliver higher SEER2, quieter indoor blow speeds, and 50% backup heating if one unit ever needs repair.',
      },
    ],
    whoShouldSkip: [
      'Skip trying to condition 1,500 sq ft with a single 24,000 BTU head unless you have a tight spray-foam envelope in mild coastal California.',
      'Skip mounting both indoor heads on the same wall blowing in the same direction — oppose or space them 25+ feet apart for even mixing.',
      'Consult an electrician to verify your 200A panel load calculation before adding a 40A 36k condenser or dual 25A circuits.',
    ],
    faqs: [
      {
        q: 'Can one 24,000 BTU mini-split cool 1,500 sq ft?',
        a: 'No, not in average insulation or 10 ft ceilings. Peak load exceeds 36,000 BTU, leaving a single 24k unit running non-stop while indoor temps climb past 78°F.',
      },
      {
        q: 'Is two 18k units better than one 36k 2-zone unit?',
        a: 'Yes, whenever exterior wall space permits two condensers: higher SEER2, lower minimum turndown, and built-in redundancy.',
      },
      {
        q: 'What breaker does a 36,000 BTU mini-split need?',
        a: 'A 36k outdoor condenser typically requires a dedicated 208/230V 40A double-pole breaker fed by 8 AWG copper conductors.',
      },
    ],
  },
  {
    slug: '1200-sqft-3-zone-house-sizing',
    title: '1,200 Sq Ft 3-Zone Mini-Split Sizing Proof (2026)',
    description: 'Exact Manual J proof for a 1,200 sq ft 3-zone ranch or cottage: 12k + 9k + 9k head split, 27k–36k condenser sizing, and bedroom turndown rules.',
    h1: '1,200 Sq Ft 3-Zone House Mini-Split Sizing Proof (Living + 2 Bedrooms)',
    sqft: 1200,
    ceilingFt: 8,
    climateZone: '5',
    insulation: 'avg',
    sunExposure: 'normal',
    zones: 3,
    kwhRate: 0.18,
    quickAnswer:
      'A 1,200 sq ft 3-zone home (600 sq ft living/kitchen + two 300 sq ft bedrooms) in Zone 5 needs a 30k–36k BTU cold-climate 3-zone condenser paired with a 12k + 9k + 9k indoor head split — or one 18k single-zone for the living area plus a 18k 2-zone (9k + 9k) for the bedrooms.',
    envelopeNotes: [
      {
        heading: 'Room-by-Room Load Allocation (Never Divide Total BTU Equally)',
        body: 'Dividing 30,000 BTU into three 10k rooms oversizes 300 sq ft bedrooms and starves the open kitchen/living core. Match each head to its room’s individual Manual J load: 12,000 BTU in the 600 sq ft main area, and 6,000–9,000 BTU in each 300 sq ft bedroom.',
      },
      {
        heading: 'Worked 3-Zone Load Math (1,200 sq ft Average Zone 5)',
        body: 'Cooling Load = 1,200 × 19.0 × 1.08 (3-zone line loss) = 24,624 BTU/hr. Heating Load = 1,200 × 28.5 × 1.08 × 1.08 (defrost margin) = 39,890 BTU/hr at peak design winter cold (dropping to 31,900 BTU/hr with attic R-49 air sealing).',
      },
      {
        heading: 'Avoiding Oversized Bedroom Noise & Cycling',
        body: 'Use 6k or 9k indoor heads in bedrooms (never 12k in a 12×12 room) and verify your installer balances the multi-zone line-set lengths within the manufacturer’s 10 ft minimum and 80 ft maximum per-port spec.',
      },
    ],
    whoShouldSkip: [
      'Skip a 3-zone DIY kit if any bedroom sits on an interior wall requiring long condensate pump runs through attic joists — hire a licensed HVAC installer.',
      'Skip undersizing the outdoor condenser below 27k–30k in Zone 5; when all three heads call for heat simultaneously at 5°F, an undersized 24k condenser starves the farthest head.',
      'Always install a 240V Type 1/2 surge protector at the outdoor disconnect — a 3-zone inverter PCB replacement costs $900+.',
    ],
    faqs: [
      {
        q: 'Can I put 12k + 9k + 9k heads (30k total) on a 24k outdoor condenser?',
        a: 'Manufacturers allow up to ~125%–130% connected indoor head capacity for diversity in mild climates, but in Zone 5–7 winters all heads run simultaneously — match outdoor capacity closely to total heating load.',
      },
      {
        q: 'How do bathrooms get heated in a 3-zone mini-split house?',
        a: 'Small interior bathrooms rarely get a mini-split head; keep the door cracked or add a quiet 500W–750W thermostat-controlled electric wall heater or heated floor mat.',
      },
      {
        q: 'What is the annual electric bill for a 1,200 sq ft 3-zone heat pump home?',
        a: 'In Zone 5 at $0.18/kWh with a 10.5 HSPF2 cold-climate system, expect ~$780–$1,050/year total for combined heating and cooling.',
      },
    ],
  },
];
