/* =========================================================================
   MAJ Global Ventures & Services — store data
   Edit this file to change products, prices, shipping and store settings.
   Developed by Krishna Gurjar — https://krishnagurjar.dev
   ========================================================================= */

window.MAJ_CONFIG = {
  currency: 'USD',
  /* Standing discount applied to every priced (non-quote) item. */
  toolDiscount: 0.05,
  /* Shipping methods shown at checkout. freeOver: order subtotal above which the method is free (null = never). */
  shipping: [
    { id: 'standard', name: 'Standard ground', eta: '3–6 business days', price: 14.95, freeOver: 500 },
    { id: 'express',  name: 'Express',         eta: '1–2 business days', price: 39.95, freeOver: null },
    { id: 'freight',  name: 'LTL freight / international', eta: 'Quoted after order review', price: 0, freeOver: null, quoted: true }
  ],
  /* Sales tax estimate: applied only when shipping to one of these states. Other states are confirmed on the invoice. */
  taxRates: { GA: 0.0775 },
  /* Where orders, quote requests and contact messages are sent.
     Paste a form endpoint (e.g. a Formspree or Web3Forms URL) here to receive them as JSON.
     Left empty, the site falls back to opening the visitor's email app with the details filled in. */
  formEndpoint: '',
  email: 'info@majglobalventuresservices.com',
  phone: '+1 470 708 8758',
  phoneHref: '+14707088758'
};

window.MAJ_CATEGORIES = [
  { id: 'power-tools', name: 'Power Tools', short: 'Power tools', blurb: 'Pro-grade cordless and corded tools from Bosch, DEWALT, Milwaukee, Makita, Hilti, RIDGID and Generac — 5% off every order.', img: 'assets/img/p/dewalt-drill.jpg',
    subs: [ { id: 'drills', name: 'Drills & drivers' }, { id: 'saws', name: 'Saws & cutters' }, { id: 'grinders', name: 'Grinders' }, { id: 'hammers', name: 'Rotary & demolition hammers' }, { id: 'power', name: 'Generators' } ] },
  { id: 'oilfield', name: 'Oilfield Equipment', short: 'Oilfield equipment', blurb: 'Wellheads, drilling systems, mud handling and well-control equipment for onshore and offshore operations. Quoted to your configuration.', img: 'assets/img/p/bop-stack.jpg',
    subs: [ { id: 'wellheads', name: 'Wellheads & trees' }, { id: 'drilling', name: 'Drilling systems' }, { id: 'mud', name: 'Mud & solids control' }, { id: 'well-control', name: 'Well control' } ] },
  { id: 'fisher', name: 'Fisher® OEM Parts', short: 'Fisher® OEM parts', blurb: 'Genuine Fisher® control-valve trim, packing, actuator parts and instrumentation — sourced by part number or valve model.', art: 'seat-ring',
    subs: [ { id: 'trim', name: 'Valve trim' }, { id: 'sealing', name: 'Packing & seals' }, { id: 'actuator', name: 'Actuator parts' }, { id: 'instrumentation', name: 'Instrumentation' } ] },
  { id: 'gems', name: 'Gemstones', short: 'Gemstones', blurb: 'Hexagon Diamonds fireproof domes, natural rough aquamarine and natural rough pink ruby. Every stone is priced individually. Gold coming soon.', img: 'assets/img/p/hexagon-diamonds.jpg',
    subs: [ { id: 'hexagon', name: 'Hexagon Diamonds' }, { id: 'aquamarine', name: 'Aquamarine' }, { id: 'ruby', name: 'Ruby' }, { id: 'gold', name: 'Gold (coming soon)' } ] }
];

window.MAJ_PRODUCTS = [
  /* ---------------- POWER TOOLS (priced, add to cart) ---------------- */
  {
    id: 'dewalt-20v-drill-driver', sku: 'MAJ-PT-101', brand: 'DEWALT', cat: 'power-tools', sub: 'drills',
    name: '20V MAX* Cordless Drill / Driver', price: 199.00, img: 'assets/img/p/dewalt-drill.jpg',
    lead: 'Ships in 2–5 business days',
    summary: 'A compact, everyday drill/driver for framing, fit-out and maintenance crews. Two-speed gearing covers both fast drilling and controlled fastening.',
    features: ['Compact, lightweight body for overhead and tight-space work', '2-speed transmission for drilling and driving', '1/2" keyless ratcheting chuck for secure bit retention', 'LED work light for dim job sites', 'Runs on the DEWALT 20V MAX* battery platform'],
    specs: [['Platform', 'DEWALT 20V MAX*'], ['Chuck', '1/2" keyless ratcheting'], ['Transmission', '2-speed'], ['Power source', 'Cordless, lithium-ion'], ['Best for', 'Drilling & driving in wood, metal, plastic']]
  },
  {
    id: 'makita-cordless-impact-wrench', sku: 'MAJ-PT-102', brand: 'MAKITA', cat: 'power-tools', sub: 'drills',
    name: 'Cordless Impact Wrench', price: 329.00, img: 'assets/img/p/makita-impact.jpg',
    lead: 'Ships in 2–5 business days',
    summary: 'High-torque fastening for bolting, anchor work and equipment maintenance — built for repeated use on rigs, plants and job sites.',
    features: ['High-torque impact mechanism for stubborn fasteners', 'Ergonomic rubberised grip reduces fatigue', 'Variable speed trigger for control', 'Compact head for access in tight spaces', 'Runs on the Makita lithium-ion battery platform'],
    specs: [['Drive', 'Square drive (per model)'], ['Power source', 'Cordless, lithium-ion'], ['Trigger', 'Variable speed'], ['Best for', 'Bolting, anchors, maintenance'], ['Use', 'Industrial & construction']]
  },
  {
    id: 'bosch-12-sliding-miter-saw', sku: 'MAJ-PT-103', brand: 'BOSCH', cat: 'power-tools', sub: 'saws',
    name: '12" Dual-Bevel Sliding Miter Saw', price: 699.00, img: 'assets/img/p/bosch-miter-saw.jpg',
    lead: 'Ships in 3–6 business days',
    summary: 'Wide-capacity, accurate crosscuts and bevels for trim, framing and finish carpentry. A shop-grade saw that holds its settings on the job.',
    features: ['12" blade with sliding rails for wide crosscut capacity', 'Dual-bevel head — cut both directions without flipping stock', 'Positive miter detents at common angles', 'Robust base and fence for repeatable accuracy', 'Dust port for extraction'],
    specs: [['Blade diameter', '12"'], ['Bevel', 'Dual (left & right)'], ['Power source', 'Corded, 120V'], ['Best for', 'Trim, framing, finish carpentry'], ['Freight', 'Ships palletised or ground']]
  },
  {
    id: 'milwaukee-circular-saw', sku: 'MAJ-PT-104', brand: 'MILWAUKEE', cat: 'power-tools', sub: 'saws',
    name: 'Cordless Circular Saw', price: 279.00, img: 'assets/img/p/milwaukee-circular-saw.jpg',
    lead: 'Ships in 2–5 business days',
    summary: 'Fast, straight rip and cross cuts in lumber and sheet goods — cordless freedom with the power crews expect from a corded saw.',
    features: ['Magnesium guards and shoe for durability', 'Bevel capacity for angled cuts', 'Electric brake stops the blade quickly', 'Rafter hook for hanging between cuts', 'Runs on the Milwaukee lithium-ion battery platform'],
    specs: [['Power source', 'Cordless, lithium-ion'], ['Brake', 'Electric'], ['Bevel', 'Adjustable'], ['Best for', 'Framing, sheet goods, decking'], ['Use', 'Construction']]
  },
  {
    id: 'milwaukee-sawzall', sku: 'MAJ-PT-105', brand: 'MILWAUKEE', cat: 'power-tools', sub: 'saws',
    name: 'SAWZALL® Cordless Saw', price: 299.00, img: 'assets/img/p/milwaukee-sawzall.jpg',
    lead: 'Ships in 2–5 business days',
    summary: 'Compact, one-handed cutting for demolition, pruning and maintenance cuts where a full-size saw will not reach.',
    features: ['Compact body for one-handed operation', 'Tool-free adjustments', 'Lightweight for overhead and awkward cuts', 'Fast cutting in wood, plastics and light metal', 'Runs on the Milwaukee lithium-ion battery platform'],
    specs: [['Power source', 'Cordless, lithium-ion'], ['Operation', 'One-handed'], ['Best for', 'Demolition, maintenance, pruning'], ['Use', 'Construction & facilities']]
  },
  {
    id: 'ridgid-14-cut-off-saw', sku: 'MAJ-PT-106', brand: 'RIDGID', cat: 'power-tools', sub: 'saws',
    name: '14" Abrasive Cut-Off Saw', price: 499.00, img: 'assets/img/p/ridgid-cutoff.jpg',
    lead: 'Ships in 3–6 business days',
    summary: 'Clean, square cuts through pipe, tube and structural steel. A workhorse for fabrication shops, pipe crews and plant maintenance.',
    features: ['14" abrasive wheel for steel pipe, tube and bar', 'Quick-lock vise holds stock securely', 'Heavy-duty base for stability', 'Spark deflector for safer cutting', 'Mobile stand configuration as pictured'],
    specs: [['Wheel diameter', '14"'], ['Power source', 'Corded'], ['Best for', 'Pipe, tube, structural steel'], ['Use', 'Fabrication & pipe work']]
  },
  {
    id: 'dewalt-angle-grinder', sku: 'MAJ-PT-107', brand: 'DEWALT', cat: 'power-tools', sub: 'grinders',
    name: 'Angle Grinder', price: 179.00, img: 'assets/img/p/dewalt-grinder.jpg',
    lead: 'Ships in 2–5 business days',
    summary: 'Cutting, grinding and surface prep for metal fabrication, welding prep and maintenance work.',
    features: ['Powerful motor for cutting and grinding', 'Adjustable guard for operator protection', 'Side handle for two-handed control', 'Accepts cutting, grinding and flap discs', 'Compact, ergonomic body'],
    specs: [['Use', 'Cutting, grinding, surface prep'], ['Guard', 'Adjustable'], ['Handle', 'Side-mount, multi-position'], ['Best for', 'Fabrication & welding prep']]
  },
  {
    id: 'bosch-sds-plus-rotary-hammer', sku: 'MAJ-PT-108', brand: 'BOSCH', cat: 'power-tools', sub: 'hammers',
    name: 'SDS-plus® Rotary Hammer', price: 399.00, img: 'assets/img/p/bosch-sds-plus.jpg',
    lead: 'Ships in 2–5 business days',
    summary: 'Fast drilling in concrete and masonry for anchors, conduit and fixings — with chiselling for light demolition.',
    features: ['SDS-plus® bit system for quick changes', 'Rotary hammer and drill modes', 'Efficient hammer mechanism for concrete and masonry', 'Ergonomic grip with vibration control', 'Ideal for anchor and conduit installation'],
    specs: [['Bit system', 'SDS-plus®'], ['Modes', 'Rotary hammer, drill'], ['Best for', 'Concrete, masonry, anchors'], ['Use', 'Construction & installation']]
  },
  {
    id: 'hilti-te70-sds-max-hammer', sku: 'MAJ-PT-109', brand: 'HILTI', cat: 'power-tools', sub: 'hammers',
    name: 'TE 70 SDS-max Combihammer', price: 1995.00, img: 'assets/img/p/hilti-te70.jpg',
    lead: 'Ships in 3–7 business days',
    summary: 'Heavy-duty drilling and chiselling in reinforced concrete. Built for large-diameter holes, core work and demanding demolition.',
    features: ['SDS-max chuck for heavy-duty bits and chisels', 'Drilling and chiselling modes', 'Active vibration reduction for operator comfort', 'Supplied in a rugged carry case as pictured', 'Designed for continuous professional use'],
    specs: [['Bit system', 'SDS-max'], ['Modes', 'Hammer drill, chisel'], ['Best for', 'Reinforced concrete, core drilling'], ['Includes', 'Carry case (as pictured)']]
  },
  {
    id: 'generac-8000w-generator', sku: 'MAJ-PT-110', brand: 'GENERAC', cat: 'power-tools', sub: 'power',
    name: '8,000W Portable Generator', price: 1299.00, img: 'assets/img/p/generac-8000.jpg',
    lead: 'Ships by freight in 4–8 business days',
    summary: 'Reliable job-site and backup power for tools, lighting and site equipment. Wheel kit and folding handles for easy moves.',
    features: ['8,000 running watts for tools and site equipment', 'Multiple outlets including 120/240V', 'Steel tube frame with wheel kit', 'Fuel gauge and low-oil shutdown', 'Ships by freight — delivery appointment arranged'],
    specs: [['Running watts', '8,000 W'], ['Fuel', 'Gasoline'], ['Mobility', 'Wheel kit & handles'], ['Use', 'Job-site & backup power'], ['Freight', 'Palletised, curbside delivery']]
  },

  /* ---------------- OILFIELD EQUIPMENT (quote only) ---------------- */
  {
    id: 'surface-christmas-tree', sku: 'MAJ-OF-201', brand: 'API 6A', cat: 'oilfield', sub: 'wellheads', quoteOnly: true,
    name: 'Surface Christmas Tree Wellhead', range: [80000, 250000], img: 'assets/img/p/surface-tree.jpg', gallery: ['assets/img/a-high.jpg'],
    lead: 'Lead time quoted to configuration',
    summary: 'Flanged surface tree assembly for onshore and offshore surface wells — production control, well testing and flow control.',
    features: ['Rated 5,000–10,000 PSI working pressure', 'Multiple 2-1/16" to 7-1/16" gate and choke valves', 'Integrated pressure gauges for real-time monitoring', 'API 6A certified · PSL 3 · PR2', 'Includes: 2× pressure gauges, kill line valve, production valve, choke valve, safety valve'],
    specs: [['Working pressure', '5,000–10,000 PSI'], ['Valve sizes', '2-1/16" – 7-1/16"'], ['Material', 'Carbon steel, alloy 4140'], ['Connections', 'Flanged, kill / production lines'], ['Standard', 'API 6A · PSL 3 · PR2'], ['Applications', 'Surface wells, production control, well testing']]
  },
  {
    id: 'subsea-christmas-tree', sku: 'MAJ-OF-202', brand: 'API 17D', cat: 'oilfield', sub: 'wellheads', quoteOnly: true,
    name: 'Subsea Christmas Tree Wellhead', range: [1000000, 5000000], img: 'assets/img/p/subsea-tree.jpg', gallery: ['assets/img/a-high.jpg'],
    lead: 'Lead time quoted to configuration',
    summary: 'Subsea production tree for deepwater fields — dual-barrier valving, subsea control module and ROV-operable choke and isolation valves.',
    features: ['Rated 10,000–15,000 PSI subsea, to 3,000 m depth', 'Dual barrier valves with subsea control module (SCM)', 'ROV-operable choke and isolation valves', 'Super duplex stainless steel, corrosion resistant', 'Includes: pressure & temperature gauges, subsea choke valve, hydraulic actuators, chemical injection ports'],
    specs: [['Working pressure', '10,000–15,000 PSI'], ['Water depth', 'Up to 3,000 m'], ['Material', 'Super duplex stainless steel'], ['Control', 'Subsea control module (SCM)'], ['Standard', 'API 17D'], ['Applications', 'Deepwater subsea fields, offshore platforms']]
  },
  {
    id: 'triplex-mud-pump-ep3000', sku: 'MAJ-OF-203', brand: 'API 7K', cat: 'oilfield', sub: 'mud', quoteOnly: true,
    name: 'EP-3000 Triplex Mud Pump System', range: [350000, 650000], img: 'assets/img/p/mud-pump.jpg', gallery: ['assets/img/b-high.jpg'],
    lead: 'Lead time 8–12 weeks',
    summary: 'Skid-mounted triplex plunger pump for drilling mud circulation, well control and wellbore cleaning. Includes installation and commissioning support.',
    features: ['Flow rate up to 1,200 GPM', '5,000 PSI maximum pressure', '1,000 HP electric motor with variable frequency drive', 'Pressure relief safety valve and easy maintenance access', '12-month standard warranty; on-site service available'],
    specs: [['Flow rate', 'Up to 1,200 GPM'], ['Max pressure', '5,000 PSI'], ['Power', '1,000 HP electric motor'], ['Configuration', 'Triplex plunger, skid mount'], ['Standard', 'API 7K'], ['Warranty', '12 months']]
  },
  {
    id: 'linear-shale-shaker-ss1200', sku: 'MAJ-OF-204', brand: 'Solids control', cat: 'oilfield', sub: 'mud', quoteOnly: true,
    name: 'SS-1200 Linear Motion Shale Shaker', range: [45000, 95000], img: 'assets/img/p/shale-shaker.jpg', gallery: ['assets/img/b-high.jpg'],
    lead: 'Lead time 8–12 weeks',
    summary: 'Dual-deck linear motion shaker for primary solids control. Pricing depends on screen size, motor spec and deck configuration; includes a spare screens kit.',
    features: ['12.0 m² dual-deck screen area', 'Processing capacity up to 1,500 GPM', '7.5G adjustable vibration', 'Interchangeable 20–200 API screens', 'Low-noise operation, quick screen change, compact footprint'],
    specs: [['Screen area', '12.0 m², dual deck'], ['Capacity', 'Up to 1,500 GPM'], ['G-force', '7.5G adjustable'], ['Mesh', '20–200 API, interchangeable'], ['Includes', 'Spare screens kit'], ['Warranty', '12 months']]
  },
  {
    id: 'top-drive-td1000', sku: 'MAJ-OF-205', brand: 'API 8C', cat: 'oilfield', sub: 'drilling', quoteOnly: true,
    name: 'TD-1000 Top Drive Drilling System', range: [1500000, 2800000], img: 'assets/img/p/top-drive.jpg', gallery: ['assets/img/c-high.jpg'],
    lead: 'Lead time quoted to configuration',
    summary: 'Top drive for onshore and offshore rigs with automated pipe handling and PLC/HMI controls — built for continuous operation with less manual risk.',
    features: ['500 ton (500,000 kgf) max hook load', '1,000 HP AC motor with VFD, 0–250 RPM', 'Integrated automated pipe handler', 'PLC-based control with HMI touchscreen', 'Standard package: top drive unit, control cabin with HMI, hydraulic power unit, cooling system, remote control & safety interlock'],
    specs: [['Model', 'TD-1000'], ['Torque output', '65,000 ft·lb (88,000 N·m)'], ['Motor', '1,000 HP (750 kW) AC'], ['Drill pipe range', '5" – 6-5/8"'], ['Weight', '25,000 kg (55,120 lb)'], ['Operating environment', '−20°C to +50°C / IP55'], ['Dimensions', '3.2 × 2.1 × 3.8 m'], ['Compliance', 'API 8C · CE · ATEX'], ['Warranty', '24 months']]
  },
  {
    id: 'bop-stack-10k', sku: 'MAJ-OF-206', brand: 'API 16A', cat: 'oilfield', sub: 'well-control', quoteOnly: true,
    name: '10K Blowout Preventer (BOP) Stack', range: [105000, 500000], img: 'assets/img/p/bop-stack.jpg', gallery: ['assets/img/d-high.jpg'],
    variants: [ { id: 'ram', name: 'Ram BOP unit', note: 'Single 10K PSI ram BOP · hydraulic actuated', est: 105000 }, { id: 'stack', name: 'Complete BOP stack', note: 'Annular + dual ram BOPs · control system & manifold', est: 500000 } ],
    lead: 'Lead time quoted to configuration',
    summary: 'Stacked ram and annular BOP configuration for offshore rigs and drilling vessels, with high-visibility marine coating and fail-safe hydraulics.',
    features: ['10,000 PSI working pressure', 'Stacked ram + annular configuration', 'Fail-safe hydraulics, modular stack design', 'Corrosion-resistant high-visibility coating', 'Remote-operated control system'],
    specs: [['Model', 'MP-BOP-10K'], ['Pressure rating', '10,000 PSI / 69 MPa'], ['Bore size', '18-3/4"'], ['Temperature range', '−20°C to 82°C'], ['Connection', '18-3/4" API flange'], ['Control', 'Hydraulic / subsea pod compatible'], ['Compliance', 'API 16A, API 53, ISO 13533'], ['Warranty', '12 months']]
  },

  /* ---------------- FISHER® OEM PARTS (quote only) ---------------- */
  {
    id: 'fisher-seat-ring', sku: 'MAJ-FS-301', brand: 'FISHER®', cat: 'fisher', sub: 'trim', quoteOnly: true, art: 'seat-ring', oem: true,
    name: 'Seat Ring — Control Valve Trim', lead: 'Lead time confirmed with quote',
    summary: 'Genuine Fisher® seat rings for globe control valves. Supplied to your valve model, size, trim material and shutoff class.',
    features: ['Genuine Fisher® OEM part — full traceability', 'Matched to valve model, size and trim material', 'Hardened and standard trim materials available', 'Supplied with the gaskets your valve requires on request', 'No minimum order — single rings welcome'],
    specs: [['Part type', 'Seat ring (trim)'], ['Sourcing', 'Genuine Fisher® OEM'], ['Quote needs', 'Part no. or valve model, size, serial'], ['Minimum order', 'None']]
  },
  {
    id: 'fisher-valve-plug-stem', sku: 'MAJ-FS-302', brand: 'FISHER®', cat: 'fisher', sub: 'trim', quoteOnly: true, art: 'valve-plug', oem: true,
    name: 'Valve Plug & Stem Assembly', lead: 'Lead time confirmed with quote',
    summary: 'OEM valve plugs and stem assemblies matched to your valve’s characteristic, trim size and material.',
    features: ['Genuine Fisher® OEM part', 'Linear, equal-percentage and quick-opening characteristics', 'Pinned plug & stem assemblies available', 'Matched to existing seat ring and cage', 'Inspection documentation available on request'],
    specs: [['Part type', 'Plug & stem (trim)'], ['Sourcing', 'Genuine Fisher® OEM'], ['Quote needs', 'Part no. or valve model, size, serial'], ['Minimum order', 'None']]
  },
  {
    id: 'fisher-cage', sku: 'MAJ-FS-303', brand: 'FISHER®', cat: 'fisher', sub: 'trim', quoteOnly: true, art: 'cage', oem: true,
    name: 'Cage — Cage-Guided Trim', lead: 'Lead time confirmed with quote',
    summary: 'Replacement cages for cage-guided Fisher® valves, including standard and noise / cavitation-attenuating trims.',
    features: ['Genuine Fisher® OEM part', 'Standard and special-service trim styles', 'Matched to plug and seat ring', 'Material options for corrosive or erosive service', 'Supplied to valve serial where available'],
    specs: [['Part type', 'Cage (trim)'], ['Sourcing', 'Genuine Fisher® OEM'], ['Quote needs', 'Part no. or valve model, size, serial'], ['Minimum order', 'None']]
  },
  {
    id: 'fisher-packing-kit', sku: 'MAJ-FS-304', brand: 'FISHER®', cat: 'fisher', sub: 'sealing', quoteOnly: true, art: 'packing', oem: true,
    name: 'Valve Packing Kit', lead: 'Lead time confirmed with quote',
    summary: 'OEM packing kits — PTFE, graphite and ENVIRO-SEAL® systems — to restore stem sealing and emissions performance.',
    features: ['Genuine Fisher® OEM packing', 'PTFE, graphite and ENVIRO-SEAL® options', 'Complete kits: rings, spacers, washers as specified', 'Matched to stem diameter and service', 'Ideal for planned turnaround stock'],
    specs: [['Part type', 'Packing kit'], ['Sourcing', 'Genuine Fisher® OEM'], ['Quote needs', 'Part no. or valve model, stem size'], ['Minimum order', 'None']]
  },
  {
    id: 'fisher-actuator-diaphragm', sku: 'MAJ-FS-305', brand: 'FISHER®', cat: 'fisher', sub: 'actuator', quoteOnly: true, art: 'diaphragm', oem: true,
    name: 'Actuator Diaphragm', lead: 'Lead time confirmed with quote',
    summary: 'Replacement diaphragms for Fisher® spring-and-diaphragm actuators, matched to actuator type and size.',
    features: ['Genuine Fisher® OEM part', 'Matched to actuator type and size', 'Elastomer options for temperature and service', 'Pair with spring and seal kits for a full rebuild', 'Small quantities welcome'],
    specs: [['Part type', 'Actuator diaphragm'], ['Sourcing', 'Genuine Fisher® OEM'], ['Quote needs', 'Actuator type & size or part no.'], ['Minimum order', 'None']]
  },
  {
    id: 'fisher-dvc6200', sku: 'MAJ-FS-306', brand: 'FISHER®', cat: 'fisher', sub: 'instrumentation', quoteOnly: true, art: 'positioner', oem: true,
    name: 'FIELDVUE™ DVC6200 Digital Valve Controller', lead: 'Lead time confirmed with quote',
    summary: 'HART® digital valve controller for accurate positioning and valve diagnostics. Supplied with the mounting kit for your actuator.',
    features: ['Genuine Fisher® FIELDVUE™ instrument', 'Linkage-less, non-contact position feedback', 'Diagnostics for predictive maintenance', 'Mounting kits for Fisher® and other actuators', 'Configured to your protocol and hazardous-area rating'],
    specs: [['Part type', 'Digital valve controller'], ['Sourcing', 'Genuine Fisher® OEM'], ['Quote needs', 'Actuator, protocol, area classification'], ['Minimum order', 'None']]
  },

  /* ---------------- GEMSTONES (ask for price) ----------------
     Photos live in assets/img/p/. To add a stone, copy one of these entries. */
  {
    id: 'hexagon-diamonds-fireproof-domes', sku: 'MAJ-GM-401', brand: 'Hexagon Diamonds', cat: 'gems', sub: 'hexagon', quoteOnly: true, gem: true, tag: 'Fireproof',
    name: 'Lonsdaleite-Inspired Fireproof Domes', img: 'assets/img/p/hexagon-diamonds.jpg', photos: ['assets/img/p/hexagon-diamonds-wide.jpg'],
    lead: 'Ask for price · reply within 2 business days',
    summary: 'Hexagon Diamonds: polished white fireproof domes designed for firefighter protection. Inspired by lonsdaleite, the rare hexagonal diamond structure known for hardness and heat stability, with a clean, smooth, elegant finish and a strong dome shape.',
    features: ['Polished white fireproof domes', 'Designed for firefighter protection', 'Inspired by lonsdaleite, the rare hexagonal diamond structure known for hardness and heat stability', 'Clean, smooth, elegant finish', 'Strong dome shape'],
    specs: [['Product line', 'Hexagon Diamonds'], ['Form', 'Dome'], ['Finish', 'Polished white, smooth'], ['Inspiration', 'Lonsdaleite (hexagonal diamond)'], ['Application', 'Firefighter protection'], ['Price', 'Ask for price']]
  },
  {
    id: 'natural-rough-aquamarine-6-5ct', sku: 'MAJ-GM-402', brand: 'Natural gemstone', cat: 'gems', sub: 'aquamarine', quoteOnly: true, gem: true, tag: 'Natural',
    name: 'Natural Rough Aquamarine, 6.5 ct', img: 'assets/img/p/aquamarine-6-5ct.jpg',
    lead: 'Ask for price · reply within 2 business days',
    summary: 'A single natural rough aquamarine with a soft pale blue-green colour and bright, glassy shine. Uncut and natural in shape, with beautiful internal clarity and light reflecting through the stone. Presented on black velvet. Perfect for collectors, jewellery making or custom cutting.',
    features: ['Single natural rough aquamarine, 6.5 carats', 'Soft pale blue-green colour with bright, glassy shine', 'Beautiful internal clarity, light reflects through the stone', 'Uncut, natural shape', 'For collectors, jewellery making or custom cutting'],
    specs: [['Stone', 'Aquamarine (natural, rough)'], ['Colour', 'Pale blue-green'], ['Shape', 'Natural rough'], ['Weight', '6.5 carats'], ['Quantity', '1 stone'], ['Price', 'Ask for price']]
  },
  {
    id: 'natural-rough-pink-ruby-parcel', sku: 'MAJ-GM-403', brand: 'Natural gemstone', cat: 'gems', sub: 'ruby', quoteOnly: true, gem: true, tag: 'Natural',
    name: 'Natural Rough Pink Ruby Parcel, approx. 38 pcs', img: 'assets/img/p/pink-ruby-parcel.jpg',
    lead: 'Ask for price · reply within 2 business days',
    summary: 'A striking parcel of natural rough pink ruby crystals, presented in their raw, uncut form. Each stone displays rich raspberry pink to soft rose pink tones, with natural crystal texture and organic shape that highlight its authentic character.',
    more: 'Displayed against deep black velvet with elegant gold detailing, this collection offers a bold and luxurious contrast, making it ideal for collectors, lapidary artists and bespoke jewellery creation.',
    features: ['Approximately 38 natural rough pink ruby crystals', 'Rich raspberry pink to soft rose pink tones', 'Raw, uncut natural crystals with a natural rough surface', 'Organic shapes that show the stones’ authentic character', 'Ideal for collectors, lapidary artists and bespoke jewellery'],
    specs: [['Stone', 'Natural rough pink ruby'], ['Colour', 'Raspberry pink to rose pink'], ['Form', 'Raw, uncut natural crystals'], ['Quantity', 'Approximately 38 pieces'], ['Finish', 'Natural rough surface'], ['Presentation', 'Luxury black velvet display'], ['Price', 'Ask for price']]
  }
];

window.MAJ_TESTIMONIALS = [
  { q: 'MAJ Global Ventures & Services is true to their word. They delivered exactly what they promised, with no surprises and exceptional quality. It’s refreshing to work with a company you can truly trust.', n: 'Greg C. Garland', r: 'Director of Purchase, Mobil Nigeria' },
  { q: 'When we placed an order for just four pieces of seat ring (Fisher) in January 2026, we were concerned about shipping costs to Nigeria. MAJ went above and beyond, ensuring our order arrived on time despite the logistics challenge. That’s dedication!', n: 'Mobil Oil and Gas', r: 'Nigeria' },
  { q: 'What truly sets MAJ Global Ventures & Services apart is their honesty, dedication, and incredible speed. They consistently deliver projects on time and within budget, making the entire process seamless and stress-free.', n: 'Jack Williams', r: 'Senior Vice President, Exxon Mobil Corporation (2014)' },
  { q: 'MAJ Global Ventures & Services delivered our new office space on time and within budget. Their attention to detail and professionalism were outstanding. Highly recommended!', n: 'Sarah Chen', r: 'CEO, InnovateTech' },
  { q: 'The team at MAJ Global Ventures & Services made our custom home building experience seamless. Their craftsmanship is exceptional, and we couldn’t be happier with the result.', n: 'David & Emily Johnson', r: 'Homeowners' },
  { q: 'Their industrial construction expertise is unmatched. They understood our complex needs and delivered a state-of-the-art facility that exceeded our expectations.', n: 'Mark Williams', r: 'Operations Manager, Global Logistics' }
];
