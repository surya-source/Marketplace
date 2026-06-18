// Mock data + geometric vehicle illustrations
// Each vehicle has a stylized side-view "portrait" rendered in SVG.

const VEHICLES = [
  {
    id: 'al-2820',
    name: 'Ashok Leyland 2820',
    type: 'Tipper',
    oem: 'Ashok Leyland',
    oemMark: 'AL',
    payload: '16 Ton',
    power: '210 HP',
    mileage: '3.5 km/L',
    engine: '6 Cylinder',
    priceLow: 28.5,
    priceHigh: 32.5,
    offer: 'Free 1st service',
    inStock: true,
    color: '#D8602C',
    accent: '#15140F',
    silo: 'tipper',
    img: 'https://images.unsplash.com/photo-1592805144716-feeccccef5ac?w=900&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1592805144716-feeccccef5ac?w=900&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900&q=80&auto=format&fit=crop',
    ],
    highlights: [
      'High performance for heavy duty application',
      'Fuel efficient engine',
      'Strong and reliable aggregates',
      'Best in class comfort',
    ],
  },
  {
    id: 'eicher-3015',
    name: 'Eicher Pro 3015',
    type: 'Tipper',
    oem: 'Eicher',
    oemMark: 'EI',
    payload: '15 Ton',
    power: '200 HP',
    mileage: '4.1 km/L',
    engine: '4 Cylinder',
    priceLow: 26.0,
    priceHigh: 30.0,
    offer: 'Low EMI Available',
    inStock: true,
    color: '#E8C547',
    accent: '#15140F',
    silo: 'tipper',
    img: 'https://images.unsplash.com/photo-1605152276897-4f618f831968?w=900&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1605152276897-4f618f831968?w=900&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1592805144716-feeccccef5ac?w=900&q=80&auto=format&fit=crop',
    ],
    highlights: [
      'Lightweight chassis, urban friendly',
      'Class-leading fuel economy',
      'Low maintenance cost',
      '2 year unlimited km warranty',
    ],
  },
  {
    id: 'tata-2823k',
    name: 'Tata Signa 2823.K',
    type: 'Tipper',
    oem: 'Tata Motors',
    oemMark: 'TA',
    payload: '18 Ton',
    power: '230 HP',
    mileage: '3.2 km/L',
    engine: '6 Cylinder',
    priceLow: 29.0,
    priceHigh: 33.5,
    offer: 'Exchange Bonus',
    inStock: true,
    color: '#3C6EA5',
    accent: '#15140F',
    silo: 'tipper',
    img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900&q=80&auto=format&fit=crop',
    ],
    highlights: [
      'Cummins ISBe 6.7 engine',
      'Premium air-suspended cabin',
      'Telematics-ready, fleet certified',
      'Higher resale value',
    ],
  },
  {
    id: 'jcb-3dx',
    name: 'JCB 3DX Xtra',
    type: 'Excavator',
    oem: 'JCB',
    oemMark: 'JCB',
    payload: '2.5 T bucket',
    power: '76 HP',
    mileage: '—',
    engine: '4 Cylinder',
    priceLow: 32.0,
    priceHigh: 36.0,
    offer: 'Free 1st service',
    inStock: true,
    color: '#E5A227',
    accent: '#15140F',
    silo: 'excavator',
    img: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=900&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=900&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599582909646-a04c3da3a83b?w=900&q=80&auto=format&fit=crop',
    ],
    highlights: [
      'Backhoe loader, all-terrain',
      'Higher digging depth (5.2 m)',
      'EcoXcellence engine, lower fuel use',
      'Operator comfort, AC cabin',
    ],
  },
  {
    id: 'volvo-l60h',
    name: 'Volvo L60H Loader',
    type: 'Loader',
    oem: 'Volvo',
    oemMark: 'VO',
    payload: '3.5 m³',
    power: '170 HP',
    mileage: '—',
    engine: '4 Cylinder',
    priceLow: 48.0,
    priceHigh: 54.0,
    offer: 'Premium finance',
    inStock: false,
    color: '#1F4D34',
    accent: '#E8E0CF',
    silo: 'loader',
    img: 'https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?w=900&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?w=900&q=80&auto=format&fit=crop',
    ],
    highlights: [
      'OptiShift transmission',
      'High break-out force',
      'CareTrack telematics built-in',
      'Premium operator cabin',
    ],
  },
  {
    id: 'mahindra-blazo',
    name: 'Mahindra Blazo X 28',
    type: 'Tipper',
    oem: 'Mahindra',
    oemMark: 'MH',
    payload: '17 Ton',
    power: '220 HP',
    mileage: '3.7 km/L',
    engine: '6 Cylinder',
    priceLow: 27.5,
    priceHigh: 31.0,
    offer: '5-year warranty',
    inStock: true,
    color: '#A03928',
    accent: '#15140F',
    silo: 'tipper',
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80&auto=format&fit=crop',
    ],
    highlights: [
      'mPOWER FuelSmart technology',
      '7-yr / 7-lakh km warranty (longest in class)',
      'Best-in-class loading & unloading time',
      'In-cab telematics dashboard',
    ],
  },
  {
    id: 'cat-320',
    name: 'CAT 320 GC Excavator',
    type: 'Excavator',
    oem: 'Caterpillar',
    oemMark: 'CAT',
    payload: '20 T class',
    power: '120 HP',
    mileage: '—',
    engine: '6 Cylinder',
    priceLow: 58.0,
    priceHigh: 64.0,
    offer: '₹2 L off · finance',
    inStock: true,
    color: '#E8A41A',
    accent: '#15140F',
    silo: 'excavator',
    img: 'https://images.unsplash.com/photo-1599582909646-a04c3da3a83b?w=900&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1599582909646-a04c3da3a83b?w=900&q=80&auto=format&fit=crop',
    ],
    highlights: [
      'Cat C4.4 ACERT engine',
      'Smart hydraulic system',
      '20% lower maintenance cost',
      'Connect telematics standard',
    ],
  },
];

const CATEGORIES = [
  { id: 'trucks',     name: 'Trucks',      desc: 'Wide range of trucks for every business need',  silo: 'truck',     count: 124 },
  { id: 'tippers',    name: 'Tippers',     desc: 'Built for heavy duty performance',              silo: 'tipper',    count: 86 },
  { id: 'excavators', name: 'Excavators',  desc: 'Powerful machines for earthmoving',             silo: 'excavator', count: 41 },
  { id: 'loaders',    name: 'Loaders',     desc: 'High performance loaders',                      silo: 'loader',    count: 28 },
  { id: 'cranes',     name: 'Cranes',      desc: 'Mobile, tower & crawler cranes',                silo: 'crane',     count: 19 },
  { id: 'others',     name: 'Others',      desc: 'Attachments & specialty equipment',             silo: 'misc',      count: 33 },
];

const OEMS = [
  { id: 'al',    name: 'Ashok Leyland', mark: 'AL', tag: 'Great Deals',   color: '#D8602C', rating: 4.6, reviews: '12.4k' },
  { id: 'ei',    name: 'Eicher',        mark: 'EI', tag: 'Top Offers',    color: '#E8C547', rating: 4.4, reviews: '8.1k' },
  { id: 'ta',    name: 'Tata Motors',   mark: 'TA', tag: 'Wide Range',    color: '#3C6EA5', rating: 4.7, reviews: '21.3k' },
  { id: 'vo',    name: 'Volvo',         mark: 'VO', tag: 'Premium',       color: '#1F4D34', rating: 4.8, reviews: '3.2k' },
  { id: 'jcb',   name: 'JCB',           mark: 'JCB',tag: 'Reliable',      color: '#E5A227', rating: 4.7, reviews: '15.6k' },
  { id: 'mh',    name: 'Mahindra',      mark: 'MH', tag: 'Fast Delivery', color: '#A03928', rating: 4.5, reviews: '9.8k' },
];

const ENQUIRIES = [
  {
    id: 'SC1256',
    type: 'Buy',
    sub: 'Tipper · Ashok Leyland 2820',
    vehicleId: 'al-2820',
    status: 'Dealer Assigned',
    statusKey: 'dealer',
    when: '2h ago',
    location: 'Maharashtra, India',
    budget: '₹25 – 30 Lakh',
    track: [
      { label: 'Request Submitted', date: '12 May', done: true },
      { label: 'Under Review',      date: '12 May', done: true },
      { label: 'OEM Assigned',      date: '13 May', done: true },
      { label: 'Dealer Assigned',   date: '13 May', done: true },
      { label: 'Contact Initiated', date: '—',     done: false, active: true },
    ],
  },
  {
    id: 'SC1257',
    type: 'Sell',
    sub: 'Tipper · BharatBenz 1617',
    vehicleId: null,
    status: 'Under Review',
    statusKey: 'review',
    when: '1d ago',
    location: 'Pune, India',
    budget: 'Expected ₹14 L',
    amount: '₹14.0 L',
    track: [
      { label: 'Request Submitted', date: '11 May', done: true },
      { label: 'Under Review',      date: '12 May', done: true, active: true },
      { label: 'Valuation',         date: '—',     done: false },
      { label: 'Inspector Visit',   date: '—',     done: false },
      { label: 'Offer Shared',      date: '—',     done: false },
    ],
  },
  {
    id: 'SC1258',
    type: 'Buy',
    sub: 'Excavator · JCB 3DX',
    vehicleId: 'jcb-3dx',
    status: 'Quote Shared',
    statusKey: 'quote',
    when: '2d ago',
    location: 'Nagpur, India',
    budget: '₹32 – 36 Lakh',
    track: [
      { label: 'Request Submitted', date: '10 May', done: true },
      { label: 'Under Review',      date: '10 May', done: true },
      { label: 'OEM Assigned',      date: '11 May', done: true },
      { label: 'Quote Shared',      date: '11 May', done: true, active: true },
      { label: 'Negotiation',       date: '—',     done: false },
    ],
  },

  {
    id: 'SC1259',
    type: 'Finance',
    sub: 'Loan · Ashok Leyland 2820',
    vehicleId: 'al-2820',
    status: 'Document Verification',
    statusKey: 'review',
    when: '4h ago',
    location: 'Pune, India',
    amount: '₹25.6 L · 48 mo',
    budget: '₹25.6 L',
    track: [
      { label: 'Application Submitted', date: '13 May', done: true },
      { label: 'Document Verification', date: '13 May', done: true, active: true },
      { label: 'Credit Assessment',     date: '—', done: false },
      { label: 'Approval',              date: '—', done: false },
      { label: 'Disbursement',          date: '—', done: false },
    ],
  },
];

// ──────────────────────────────────────────────────────────
// Geometric vehicle illustrations (side view)
// ──────────────────────────────────────────────────────────

function Wheel({ cx, cy, r, dark = '#15140F', light = '#E8E0CF' }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={dark} />
      <circle cx={cx} cy={cy} r={r * 0.5} fill={light} />
      <circle cx={cx} cy={cy} r={r * 0.18} fill={dark} />
    </g>
  );
}

// Tipper / dump truck silhouette
function TipperArt({ color = '#D8602C', accent = '#15140F', width = 320, height = 160, bg = 'transparent' }) {
  return (
    <svg viewBox="0 0 320 160" width={width} height={height} style={{ display: 'block' }}>
      {bg !== 'transparent' && <rect x="0" y="0" width="320" height="160" fill={bg} />}
      {/* dump body — raised trapezoid */}
      <path d="M125 38 L290 38 L290 95 L115 95 Z" fill={color} />
      <path d="M125 38 L290 38 L290 50 L125 50 Z" fill="rgba(0,0,0,0.18)" />
      {/* horizontal ribs */}
      <line x1="130" y1="62" x2="285" y2="62" stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" />
      <line x1="130" y1="78" x2="285" y2="78" stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" />
      {/* cab */}
      <path d="M40 60 L40 95 L115 95 L115 75 L100 60 Z" fill={accent} />
      {/* windshield */}
      <path d="M55 65 L100 65 L108 78 L55 78 Z" fill="#9DD0EA" />
      <path d="M55 65 L100 65 L108 78 L55 78 Z" fill="rgba(255,255,255,0.3)" />
      {/* grille */}
      <rect x="40" y="80" width="14" height="15" fill={color} />
      {/* chassis */}
      <rect x="40" y="95" width="250" height="14" fill="#0B0A07" />
      {/* wheels */}
      <Wheel cx={70} cy={120} r={18} dark={accent} light="#E8E0CF" />
      <Wheel cx={210} cy={120} r={18} dark={accent} light="#E8E0CF" />
      <Wheel cx={252} cy={120} r={18} dark={accent} light="#E8E0CF" />
      {/* ground line */}
      <line x1="0" y1="142" x2="320" y2="142" stroke={accent} strokeOpacity="0.15" strokeWidth="1" />
    </svg>
  );
}

// Generic flat-bed truck silhouette
function TruckArt({ color = '#3C6EA5', accent = '#15140F', width = 320, height = 160, bg = 'transparent' }) {
  return (
    <svg viewBox="0 0 320 160" width={width} height={height} style={{ display: 'block' }}>
      {bg !== 'transparent' && <rect x="0" y="0" width="320" height="160" fill={bg} />}
      {/* container body */}
      <rect x="115" y="50" width="175" height="50" fill={color} />
      <rect x="115" y="50" width="175" height="10" fill="rgba(0,0,0,0.18)" />
      <rect x="125" y="65" width="155" height="28" fill="rgba(255,255,255,0.08)" />
      {/* door lines */}
      <line x1="200" y1="55" x2="200" y2="95" stroke="rgba(0,0,0,0.3)" strokeWidth="1.5" />
      {/* cab */}
      <path d="M30 60 L30 100 L115 100 L115 80 L95 60 Z" fill={accent} />
      <path d="M48 65 L92 65 L107 80 L48 80 Z" fill="#9DD0EA" />
      <path d="M48 65 L92 65 L107 80 L48 80 Z" fill="rgba(255,255,255,0.25)" />
      <rect x="30" y="85" width="14" height="15" fill={color} />
      {/* chassis */}
      <rect x="30" y="100" width="260" height="10" fill="#0B0A07" />
      <Wheel cx={62} cy={120} r={16} dark={accent} light="#E8E0CF" />
      <Wheel cx={200} cy={120} r={16} dark={accent} light="#E8E0CF" />
      <Wheel cx={240} cy={120} r={16} dark={accent} light="#E8E0CF" />
      <line x1="0" y1="142" x2="320" y2="142" stroke={accent} strokeOpacity="0.15" strokeWidth="1" />
    </svg>
  );
}

// Excavator silhouette (boom + tracks)
function ExcavatorArt({ color = '#E5A227', accent = '#15140F', width = 320, height = 160, bg = 'transparent' }) {
  return (
    <svg viewBox="0 0 320 160" width={width} height={height} style={{ display: 'block' }}>
      {bg !== 'transparent' && <rect x="0" y="0" width="320" height="160" fill={bg} />}
      {/* boom (upper) */}
      <path d="M155 95 L120 35 L150 35 L185 92 Z" fill={color} />
      {/* arm (lower) */}
      <path d="M130 35 L80 75 L92 90 L150 50 Z" fill={color} />
      {/* bucket */}
      <path d="M70 70 L85 92 L72 100 L52 90 L52 78 Z" fill={accent} />
      <path d="M52 90 L72 100 L52 100 Z" fill={color} />
      {/* cab body */}
      <rect x="140" y="80" width="100" height="28" fill={color} />
      <path d="M140 80 L240 80 L235 70 L150 70 Z" fill={color} />
      {/* cab window */}
      <rect x="155" y="75" width="40" height="22" fill="#9DD0EA" />
      <rect x="155" y="75" width="40" height="22" fill="rgba(255,255,255,0.18)" />
      {/* counterweight */}
      <rect x="225" y="80" width="35" height="28" fill={accent} />
      {/* tracks */}
      <rect x="130" y="108" width="135" height="22" rx="11" fill={accent} />
      <rect x="138" y="113" width="120" height="12" rx="6" fill="#5A554A" />
      {/* track wheels */}
      <circle cx="148" cy="119" r="4" fill="#15140F" />
      <circle cx="180" cy="119" r="4" fill="#15140F" />
      <circle cx="220" cy="119" r="4" fill="#15140F" />
      <circle cx="250" cy="119" r="4" fill="#15140F" />
      <line x1="0" y1="142" x2="320" y2="142" stroke={accent} strokeOpacity="0.15" strokeWidth="1" />
    </svg>
  );
}

// Wheel loader silhouette
function LoaderArt({ color = '#1F4D34', accent = '#15140F', width = 320, height = 160, bg = 'transparent' }) {
  return (
    <svg viewBox="0 0 320 160" width={width} height={height} style={{ display: 'block' }}>
      {bg !== 'transparent' && <rect x="0" y="0" width="320" height="160" fill={bg} />}
      {/* rear body */}
      <rect x="170" y="55" width="100" height="60" fill={color} />
      <rect x="170" y="55" width="100" height="10" fill="rgba(0,0,0,0.18)" />
      {/* cab */}
      <rect x="160" y="40" width="65" height="40" fill={color} />
      <rect x="168" y="45" width="50" height="28" fill="#9DD0EA" />
      <rect x="168" y="45" width="50" height="28" fill="rgba(255,255,255,0.2)" />
      {/* front arm */}
      <path d="M165 80 L90 90 L90 100 L165 95 Z" fill={color} />
      <path d="M150 70 L80 80 L80 92 L150 95 Z" fill={color} />
      {/* bucket */}
      <path d="M85 75 L40 90 L40 105 L88 100 Z" fill={accent} />
      <path d="M40 90 L40 105 L30 100 Z" fill={accent} />
      {/* chassis */}
      <rect x="120" y="115" width="155" height="8" fill="#0B0A07" />
      {/* front wheel (big) */}
      <Wheel cx={145} cy={123} r={22} dark={accent} light="#E8E0CF" />
      <Wheel cx={245} cy={123} r={22} dark={accent} light="#E8E0CF" />
      <line x1="0" y1="148" x2="320" y2="148" stroke={accent} strokeOpacity="0.15" strokeWidth="1" />
    </svg>
  );
}

// Crane (compact mobile)
function CraneArt({ color = '#C75D3F', accent = '#15140F', width = 320, height = 160, bg = 'transparent' }) {
  return (
    <svg viewBox="0 0 320 160" width={width} height={height} style={{ display: 'block' }}>
      {bg !== 'transparent' && <rect x="0" y="0" width="320" height="160" fill={bg} />}
      {/* boom — telescopic */}
      <path d="M140 80 L300 18 L308 30 L150 95 Z" fill={color} />
      <line x1="160" y1="82" x2="295" y2="25" stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" />
      {/* hook + cable */}
      <line x1="298" y1="22" x2="298" y2="55" stroke={accent} strokeWidth="1.5" />
      <path d="M293 55 L303 55 L298 65 Z" fill={accent} />
      {/* cab */}
      <rect x="110" y="75" width="60" height="35" fill={color} />
      <rect x="118" y="80" width="44" height="20" fill="#9DD0EA" />
      <rect x="118" y="80" width="44" height="20" fill="rgba(255,255,255,0.2)" />
      {/* chassis */}
      <rect x="35" y="110" width="240" height="12" fill="#0B0A07" />
      <Wheel cx={70} cy={128} r={14} dark={accent} light="#E8E0CF" />
      <Wheel cx={110} cy={128} r={14} dark={accent} light="#E8E0CF" />
      <Wheel cx={205} cy={128} r={14} dark={accent} light="#E8E0CF" />
      <Wheel cx={245} cy={128} r={14} dark={accent} light="#E8E0CF" />
      <line x1="0" y1="148" x2="320" y2="148" stroke={accent} strokeOpacity="0.15" strokeWidth="1" />
    </svg>
  );
}

// Generic icon for "Others" / misc
function MiscArt({ color = '#8E887A', accent = '#15140F', width = 320, height = 160, bg = 'transparent' }) {
  return (
    <svg viewBox="0 0 320 160" width={width} height={height} style={{ display: 'block' }}>
      {bg !== 'transparent' && <rect x="0" y="0" width="320" height="160" fill={bg} />}
      <rect x="80" y="60" width="100" height="60" rx="6" fill={color} />
      <circle cx="220" cy="90" r="32" fill={color} />
      <circle cx="220" cy="90" r="14" fill={accent} />
      <line x1="0" y1="142" x2="320" y2="142" stroke={accent} strokeOpacity="0.15" strokeWidth="1" />
    </svg>
  );
}

function VehicleArt({ silo, ...rest }) {
  if (silo === 'tipper')     return <TipperArt {...rest} />;
  if (silo === 'truck')      return <TruckArt {...rest} />;
  if (silo === 'excavator')  return <ExcavatorArt {...rest} />;
  if (silo === 'loader')     return <LoaderArt {...rest} />;
  if (silo === 'crane')      return <CraneArt {...rest} />;
  return <MiscArt {...rest} />;
}

// VehicleImage — tries to load real photo, gracefully falls back to SVG art
// so the design always looks intentional even if a CDN image fails.
function VehicleImage({ v, height = 180, fit = 'cover', radius = 0 }) {
  const [err, setErr] = React.useState(false);
  const showImg = !!v.img && !err;
  return (
    <div style={{
      width: '100%', height,
      background: showImg ? '#000' : 'var(--bg-2)',
      borderRadius: radius, overflow: 'hidden',
      position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {showImg ? (
        <img
          src={v.img}
          alt={v.name}
          onError={() => setErr(true)}
          style={{ width: '100%', height: '100%', objectFit: fit, display: 'block' }}
        />
      ) : (
        <VehicleArt silo={v.silo} color={v.color} accent={v.accent} width="100%" height={height} />
      )}
    </div>
  );
}

// Hero banners (lifestyle photography for the home screen)
const BANNERS = {
  hero:        'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=1200&q=80&auto=format&fit=crop',
  fleet:       'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=80&auto=format&fit=crop',
  excavator:   'https://images.unsplash.com/photo-1599582909646-a04c3da3a83b?w=1200&q=80&auto=format&fit=crop',
  finance:     'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80&auto=format&fit=crop',
  expert:      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80&auto=format&fit=crop',
  city:        'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=1200&q=80&auto=format&fit=crop',
};

// Shared interior cabin shots (reused across vehicles)
const INTERIOR_POOL = [
  { src: 'https://images.unsplash.com/photo-1605152276897-4f618f831968?w=900&q=80&auto=format&fit=crop', caption: 'Driver cabin' },
  { src: 'https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?w=900&q=80&auto=format&fit=crop', caption: 'Dashboard & controls' },
  { src: 'https://images.unsplash.com/photo-1592805144716-feeccccef5ac?w=900&q=80&auto=format&fit=crop', caption: 'Seating & ergonomics' },
];

// Build a categorized gallery for a vehicle. Returns
// { exterior:[{src,caption}], interior:[...], features:[{icon,t,s}], documents:[{name,size,status}] }
function vehicleGallery(v) {
  const ext = (v.gallery && v.gallery.length ? v.gallery : [v.img]).filter(Boolean);
  const extCaptions = ['Front 3/4 view', 'Side profile', 'Rear · loading bay', 'Detail shot'];
  const exterior = ext.map((src, i) => ({ src, caption: extCaptions[i] || `View ${i + 1}` }));

  const baseFeatures = [
    { icon: '🛡️', t: 'ABS with EBD',        s: 'Anti-lock braking + electronic brake distribution' },
    { icon: '🌐', t: 'Telematics ready',     s: 'Real-time fleet tracking out of the box' },
    { icon: '❄️', t: 'AC cabin · climate',   s: 'Driver-controlled HVAC with multiple vents' },
    { icon: '🔋', t: '24V electrical',       s: 'Dual battery, high-output alternator' },
  ];
  // Excavators/loaders get equipment-specific features
  const heavyFeatures = [
    { icon: '⚙️', t: 'Smart hydraulics',     s: 'Load-sensing, lower fuel consumption' },
    { icon: '🌐', t: 'Connect telematics',   s: 'Remote diagnostics + utilization reports' },
    { icon: '🪑', t: 'Operator comfort',     s: 'Low-vibration, climate-controlled cabin' },
    { icon: '🛠️', t: 'Auto greasing',       s: 'Programmable lubrication system' },
  ];
  const isHeavy = v.silo === 'excavator' || v.silo === 'loader' || v.silo === 'crane';

  return {
    exterior,
    interior: INTERIOR_POOL,
    features: isHeavy ? heavyFeatures : baseFeatures,
    documents: [
      { name: 'Registration Certificate', size: '1.2 MB', status: 'verified' },
      { name: 'Insurance certificate',    size: '480 KB', status: 'verified' },
      { name: 'Pollution under control',  size: '120 KB', status: 'verified' },
      { name: 'Service history',          size: '3.4 MB', status: 'verified' },
      { name: 'Inspection report · 200-pt', size: '2.1 MB', status: 'verified', report: true },
    ],
  };
}

// ──────────────────────────────────────────────────────────
// Enquiry factory — used when a Buy / Sell / Finance request
// is submitted, so it shows up live in "My Enquiries".
// ──────────────────────────────────────────────────────────
const ENQUIRY_TYPES = {
  Buy: {
    accent: '#0E7C5A', soft: 'var(--accent-soft)', icon: 'rupee',
    track: [
      { label: 'Request Submitted', date: 'Today', done: true },
      { label: 'Under Review',      date: 'Today', done: true, active: true },
      { label: 'OEM Assigned',      date: '—', done: false },
      { label: 'Dealer Assigned',   date: '—', done: false },
      { label: 'Contact Initiated', date: '—', done: false },
    ],
  },
  Sell: {
    accent: '#C8932E', soft: 'var(--warm-2)', icon: 'swap',
    track: [
      { label: 'Request Submitted', date: 'Today', done: true },
      { label: 'Under Review',      date: 'Today', done: true, active: true },
      { label: 'Valuation',         date: '—', done: false },
      { label: 'Inspector Visit',   date: '—', done: false },
      { label: 'Offer Shared',      date: '—', done: false },
    ],
  },
  Finance: {
    accent: '#1F4FA8', soft: 'rgba(31,79,168,0.10)', icon: 'spark',
    track: [
      { label: 'Application Submitted', date: 'Today', done: true },
      { label: 'Document Verification', date: 'Today', done: true, active: true },
      { label: 'Credit Assessment',     date: '—', done: false },
      { label: 'Approval',              date: '—', done: false },
      { label: 'Disbursement',          date: '—', done: false },
    ],
  },
};

function makeEnquiry(type, opts = {}) {
  const id = opts.id || ('SC' + Math.floor(1000 + Math.random() * 9000));
  const t = ENQUIRY_TYPES[type] || ENQUIRY_TYPES.Buy;
  return {
    id, type,
    sub: opts.sub || '',
    detail: opts.detail || '',
    vehicleId: opts.vehicleId || null,
    status: opts.status || 'Under Review',
    statusKey: opts.statusKey || 'review',
    when: 'Just now',
    location: opts.location || 'Maharashtra, India',
    budget: opts.budget || '',
    amount: opts.amount || '',
    isNew: true,
    track: t.track.map(s => ({ ...s })),
  };
}

Object.assign(window, {
  VEHICLES, CATEGORIES, OEMS, ENQUIRIES, BANNERS, INTERIOR_POOL,
  VehicleArt, VehicleImage, vehicleGallery,
  TipperArt, TruckArt, ExcavatorArt, LoaderArt, CraneArt, MiscArt, Wheel,
  makeEnquiry, ENQUIRY_TYPES,
});
