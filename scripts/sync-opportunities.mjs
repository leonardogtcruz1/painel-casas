import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(ROOT_DIR, 'data', 'opportunities.json');

const USER_AGENT = 'DublinColivingDashboard/1.0 (+https://leonardogtcruz1.github.io/painel-casas/)';
const MAX_MYHOME_PAGES = 35;
const PAGE_DELAY_MS = 220;
const BROCHURE_ENRICH_LIMIT = 35;

const ZONES = {
  'd22-clondalkin': {
    label: 'D22 — Clondalkin',
    shortCode: 'D22 Clondalkin',
    lat: 53.3230,
    lng: -6.3945,
    suggestedRoomRent: 850,
    baseline: {
      avgHouseRent: 3050,
      houseRange: '€2.750 – €3.400',
      avgAptRent: 2250,
      aptRange: '€2.050 – €2.450',
      overallAvgRent: 2223
    },
    boundary: [[53.3340,-6.4580],[53.3372,-6.4380],[53.3385,-6.4220],[53.3415,-6.4090],[53.3485,-6.4065],[53.3565,-6.4040],[53.3585,-6.3910],[53.3565,-6.3790],[53.3445,-6.3715],[53.3325,-6.3640],[53.3250,-6.3665],[53.3184,-6.3682],[53.3145,-6.3820],[53.3118,-6.3940],[53.3078,-6.4095],[53.3045,-6.4220],[53.3018,-6.4400],[53.3005,-6.4560],[53.3105,-6.4635],[53.3220,-6.4645]]
  },
  'd24-tallaght': {
    label: 'D24 — Tallaght',
    shortCode: 'D24 Tallaght',
    lat: 53.2889,
    lng: -6.3734,
    suggestedRoomRent: 875,
    baseline: {
      avgHouseRent: 3400,
      houseRange: '€2.950 – €3.750',
      avgAptRent: 2380,
      aptRange: '€2.200 – €2.600',
      overallAvgRent: 2333
    },
    boundary: [[53.3005,-6.4560],[53.3018,-6.4400],[53.3045,-6.4220],[53.3078,-6.4095],[53.3118,-6.3940],[53.3145,-6.3820],[53.3184,-6.3682],[53.3135,-6.3595],[53.3095,-6.3530],[53.3030,-6.3440],[53.2975,-6.3360],[53.2900,-6.3245],[53.2830,-6.3140],[53.2740,-6.3115],[53.2655,-6.3160],[53.2615,-6.3380],[53.2625,-6.3680],[53.2665,-6.4010],[53.2735,-6.4350],[53.2845,-6.4585]]
  },
  'd22-lucan': {
    label: 'Lucan / K78',
    shortCode: 'K78 Lucan',
    lat: 53.3563,
    lng: -6.4487,
    suggestedRoomRent: 875,
    baseline: {
      avgHouseRent: 3350,
      houseRange: '€3.100 – €3.950',
      avgAptRent: 2350,
      aptRange: '€2.150 – €2.550',
      overallAvgRent: 2375
    },
    boundary: [[53.3642,-6.4890],[53.3648,-6.4710],[53.3620,-6.4520],[53.3598,-6.4340],[53.3612,-6.4160],[53.3610,-6.4085],[53.3565,-6.4040],[53.3485,-6.4065],[53.3415,-6.4090],[53.3385,-6.4220],[53.3372,-6.4380],[53.3340,-6.4580],[53.3348,-6.4790],[53.3440,-6.4915],[53.3545,-6.4935]]
  },
  'd12-crumlin': {
    label: 'D12 — Drimnagh / Crumlin',
    shortCode: 'D12 Drimnagh',
    lat: 53.3185,
    lng: -6.3185,
    suggestedRoomRent: 925,
    baseline: {
      avgHouseRent: 3450,
      houseRange: '€3.100 – €3.800',
      avgAptRent: 2450,
      aptRange: '€2.250 – €2.650',
      overallAvgRent: 2344
    },
    boundary: [[53.3325,-6.3640],[53.3320,-6.3470],[53.3320,-6.3320],[53.3335,-6.3110],[53.3328,-6.2980],[53.3325,-6.2880],[53.3292,-6.2775],[53.3225,-6.2800],[53.3160,-6.2825],[53.3095,-6.2845],[53.3035,-6.2865],[53.2985,-6.2970],[53.2965,-6.3080],[53.2968,-6.3230],[53.2975,-6.3360],[53.3030,-6.3440],[53.3095,-6.3530],[53.3135,-6.3595],[53.3184,-6.3682],[53.3250,-6.3665]]
  },
  'd15-blanchardstown': {
    label: 'D15 — Carpenterstown / Blanchardstown',
    shortCode: 'D15 Blanch.',
    lat: 53.3881,
    lng: -6.3756,
    suggestedRoomRent: 900,
    baseline: {
      avgHouseRent: 3300,
      houseRange: '€2.950 – €3.650',
      avgAptRent: 2420,
      aptRange: '€2.200 – €2.650',
      overallAvgRent: 2562
    },
    boundary: [[53.3620,-6.4520],[53.3598,-6.4340],[53.3612,-6.4160],[53.3610,-6.4085],[53.3628,-6.3950],[53.3645,-6.3820],[53.3628,-6.3650],[53.3642,-6.3500],[53.3705,-6.3405],[53.3765,-6.3320],[53.3835,-6.3295],[53.3890,-6.3270],[53.3970,-6.3220],[53.4045,-6.3175],[53.4120,-6.3195],[53.4180,-6.3240],[53.4235,-6.3480],[53.4242,-6.3750],[53.4210,-6.4040],[53.4145,-6.4300],[53.4015,-6.4530],[53.3845,-6.4660],[53.3710,-6.4640]]
  },
  'd11-glasnevin': {
    label: 'D11 — Glasnevin / Ballymun',
    shortCode: 'D11 Glasnevin',
    lat: 53.3766,
    lng: -6.2599,
    suggestedRoomRent: 900,
    baseline: {
      avgHouseRent: 3450,
      houseRange: '€3.100 – €3.750',
      avgAptRent: 2400,
      aptRange: '€2.200 – €2.600',
      overallAvgRent: 2436
    },
    boundary: [[53.3765,-6.3320],[53.3835,-6.3295],[53.3890,-6.3270],[53.3970,-6.3220],[53.4045,-6.3175],[53.4120,-6.3195],[53.4180,-6.3240],[53.4218,-6.3060],[53.4222,-6.2860],[53.4210,-6.2650],[53.4150,-6.2635],[53.4095,-6.2620],[53.4035,-6.2580],[53.3975,-6.2545],[53.3905,-6.2538],[53.3835,-6.2535],[53.3740,-6.2555],[53.3685,-6.2630],[53.3635,-6.2715],[53.3685,-6.2840],[53.3728,-6.2980],[53.3750,-6.3140]]
  },
  'd7-smithfield': {
    label: 'D7 — Smithfield / Inchicore (D7/D8)',
    shortCode: 'D7/D8 Oeste',
    lat: 53.3520,
    lng: -6.2920,
    suggestedRoomRent: 975,
    baseline: {
      avgHouseRent: 3600,
      houseRange: '€3.200 – €4.100',
      avgAptRent: 2530,
      aptRange: '€2.350 – €2.780',
      overallAvgRent: 2260
    },
    boundary: [[53.3325,-6.3640],[53.3445,-6.3715],[53.3565,-6.3790],[53.3645,-6.3820],[53.3628,-6.3650],[53.3642,-6.3500],[53.3705,-6.3405],[53.3765,-6.3320],[53.3750,-6.3140],[53.3728,-6.2980],[53.3685,-6.2840],[53.3635,-6.2715],[53.3555,-6.2720],[53.3462,-6.2715],[53.3390,-6.2735],[53.3292,-6.2775],[53.3325,-6.2880],[53.3328,-6.2980],[53.3335,-6.3110],[53.3320,-6.3320],[53.3320,-6.3470]]
  },
  'd9-drumcondra': {
    label: 'D9 — Drumcondra / Santry',
    shortCode: 'D9 Drumcondra',
    lat: 53.3860,
    lng: -6.2380,
    suggestedRoomRent: 950,
    baseline: {
      avgHouseRent: 3950,
      houseRange: '€3.500 – €4.950',
      avgAptRent: 2550,
      aptRange: '€2.350 – €2.800',
      overallAvgRent: 2702
    },
    boundary: [[53.3635,-6.2715],[53.3685,-6.2630],[53.3740,-6.2555],[53.3835,-6.2535],[53.3905,-6.2538],[53.3975,-6.2545],[53.4035,-6.2580],[53.4095,-6.2620],[53.4150,-6.2635],[53.4210,-6.2650],[53.4215,-6.2450],[53.4200,-6.2280],[53.4145,-6.2120],[53.4090,-6.2020],[53.3995,-6.1975],[53.3885,-6.1990],[53.3765,-6.2065],[53.3675,-6.2155],[53.3620,-6.2240],[53.3635,-6.2450],[53.3645,-6.2565]]
  },
  'd2-city-south': {
    label: 'D1 / D2 — City Centre (Centro)',
    shortCode: 'D1/D2 Centro',
    lat: 53.3440,
    lng: -6.2560,
    suggestedRoomRent: 1100,
    baseline: {
      avgHouseRent: 4150,
      houseRange: '€3.700 – €5.200',
      avgAptRent: 2720,
      aptRange: '€2.450 – €3.100',
      overallAvgRent: 2706
    },
    boundary: [[53.3635,-6.2715],[53.3645,-6.2565],[53.3635,-6.2450],[53.3620,-6.2240],[53.3565,-6.2195],[53.3505,-6.2185],[53.3455,-6.2245],[53.3435,-6.2315],[53.3390,-6.2390],[53.3342,-6.2465],[53.3320,-6.2560],[53.3308,-6.2640],[53.3292,-6.2775],[53.3390,-6.2735],[53.3462,-6.2715],[53.3555,-6.2720]]
  },
  'd4-d6-south': {
    label: 'D4 / D6 — Ballsbridge / Rathmines',
    shortCode: 'D4/D6 Sul',
    lat: 53.3180,
    lng: -6.2450,
    suggestedRoomRent: 1150,
    baseline: {
      avgHouseRent: 4550,
      houseRange: '€3.900 – €5.500',
      avgAptRent: 2860,
      aptRange: '€2.600 – €3.300',
      overallAvgRent: 3380
    },
    boundary: [[53.3292,-6.2775],[53.3308,-6.2640],[53.3320,-6.2560],[53.3342,-6.2465],[53.3390,-6.2390],[53.3435,-6.2315],[53.3455,-6.2245],[53.3420,-6.2140],[53.3355,-6.2065],[53.3260,-6.2045],[53.3185,-6.2015],[53.3110,-6.1970],[53.3045,-6.1930],[53.3025,-6.2070],[53.3020,-6.2220],[53.3038,-6.2460],[53.3042,-6.2660],[53.3035,-6.2865],[53.3095,-6.2845],[53.3160,-6.2825],[53.3225,-6.2800]]
  },
  'd18-sandyford': {
    label: 'D14 / D18 — Dundrum & Sandyford',
    shortCode: 'D14/D18 Sul',
    lat: 53.2780,
    lng: -6.2280,
    suggestedRoomRent: 1000,
    baseline: {
      avgHouseRent: 3920,
      houseRange: '€3.450 – €4.550',
      avgAptRent: 2690,
      aptRange: '€2.450 – €3.000',
      overallAvgRent: 3070
    },
    boundary: [[53.2965,-6.3080],[53.2985,-6.2970],[53.3035,-6.2865],[53.3042,-6.2660],[53.3038,-6.2460],[53.3020,-6.2220],[53.3025,-6.2070],[53.3045,-6.1930],[53.2965,-6.1815],[53.2860,-6.1715],[53.2735,-6.1655],[53.2595,-6.1670],[53.2495,-6.1820],[53.2485,-6.2080],[53.2525,-6.2380],[53.2595,-6.2690],[53.2665,-6.2960],[53.2740,-6.3115],[53.2830,-6.3140],[53.2900,-6.3245],[53.2975,-6.3360],[53.2968,-6.3230]]
  },
  'swords': {
    label: 'Swords / North Dublin',
    shortCode: 'Swords / K67',
    lat: 53.4597,
    lng: -6.2181,
    suggestedRoomRent: 875,
    baseline: {
      avgHouseRent: 3350,
      houseRange: '€3.000 – €3.750',
      avgAptRent: 2390,
      aptRange: '€2.150 – €2.600',
      overallAvgRent: 2439
    },
    boundary: [[53.4385,-6.2520],[53.4362,-6.2320],[53.4368,-6.2100],[53.4415,-6.1880],[53.4525,-6.1810],[53.4645,-6.1845],[53.4745,-6.1960],[53.4810,-6.2160],[53.4805,-6.2390],[53.4745,-6.2580],[53.4625,-6.2665],[53.4485,-6.2630]]
  }
};

const CSO_AREA_CODES = {
  'd22-clondalkin': ['139400'],
  'd24-tallaght': ['140100', '139700', '139800'],
  'd22-lucan': ['121900'],
  'd12-crumlin': ['132900', '133200', '133000', '133100', '131900'],
  'd15-blanchardstown': ['135200', '135400', '135600', '136000', '135300'],
  'd11-glasnevin': ['132300', '132200', '131500'],
  'd7-smithfield': ['129700', '130300', '129300', '129800', '130500'],
  'd9-drumcondra': ['131600', '131200', '131500', '125300'],
  'd2-city-south': ['123500', '123700', '124100', '124800'],
  'd4-d6-south': ['126200', '126300', '128300', '128100', '126800'],
  'd18-sandyford': ['138600', '136600', '136800', '137900', '138300'],
  'swords': ['123300', '122100', '122400', '121300']
};

const FALLBACK_PHOTOS = [
  'https://images.pexels.com/photos/31406334/pexels-photo-31406334/free-photo-of-modern-suburban-house-with-red-brick-facade.jpeg?cs=tinysrgb&dpr=1&w=500',
  'https://images.pexels.com/photos/15743368/pexels-photo-15743368/free-photo-of-facade-of-house.jpeg?cs=tinysrgb&dpr=1&w=500',
  'https://images.pexels.com/photos/30580640/pexels-photo-30580640/free-photo-of-modern-twin-houses-with-symmetrical-design.jpeg?cs=tinysrgb&dpr=1&w=500',
  'https://images.pexels.com/photos/15504477/pexels-photo-15504477/free-photo-of-facades-of-suburban-houses.jpeg?cs=tinysrgb&dpr=1&w=500'
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function pointInPoly(lat, lng, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][1], yi = ring[i][0];
    const xj = ring[j][1], yj = ring[j][0];
    if (((yi > lat) !== (yj > lat)) && (lng < (xj - xi) * (lat - yi) / (yj - yi) + xi)) {
      inside = !inside;
    }
  }
  return inside;
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function mapAddressToAreaKey(addr) {
  const s = String(addr || '').toLowerCase();
  if (/clondalkin|rathcoole|bawnogue|\bd22\b|dublin\s*22\b/.test(s)) return 'd22-clondalkin';
  if (/adamstown|lucan|\bk78\b/.test(s)) return 'd22-lucan';
  if (/tallaght|citywest|saggart|firhouse|ballycullen|jobstown|kingswood|\bd24\b|dublin\s*24\b/.test(s)) return 'd24-tallaght';
  if (/crumlin|drimnagh|walkinstown|ballyfermot|kimmage|bluebell|\bd12\b|dublin\s*12\b|\bd10\b|dublin\s*10\b/.test(s)) return 'd12-crumlin';
  if (/blanchardstown|castleknock|clonsilla|ongar|carpenterstown|clonee|mulhuddart|tyrrelstown|ashtown|\bd15\b|dublin\s*15\b/.test(s)) return 'd15-blanchardstown';
  if (/finglas|ballymun|glasnevin|meakstown|charlestown|\bd11\b|dublin\s*11\b/.test(s)) return 'd11-glasnevin';
  if (/smithfield|stoneybatter|phibsboro|phibsborough|cabra|arbour hill|inchicore|kilmainham|rialto|islandbridge|liberties|christchurch|south circular|dolphins barn|\bd7\b|dublin\s*7\b|\bd8\b|dublin\s*8\b/.test(s)) return 'd7-smithfield';
  if (/drumcondra|santry|beaumont|whitehall|clontarf|marino|fairview|raheny|artane|killester|donaghmede|baldoyle|sutton|howth|north strand|east wall|\bd9\b|dublin\s*9\b|\bd3\b|dublin\s*3\b|\bd5\b|dublin\s*5\b|\bd13\b|dublin\s*13\b|\bd17\b|dublin\s*17\b/.test(s)) return 'd9-drumcondra';
  if (/ifsc|spencer dock|grand canal|temple bar|pearse|capel street|parnell|hanover|bachelor|grafton|stephen|harcourt|hatch street|\bd1\b|dublin\s*1\b|\bd2\b|dublin\s*2\b|dublin city centre|north city|south city/.test(s)) return 'd2-city-south';
  if (/ballsbridge|donnybrook|sandymount|ringsend|irishtown|merrion|pembroke|rathmines|ranelagh|rathgar|milltown|terenure|templeogue|harolds cross|\bd4\b|dublin\s*4\b|\bd6w?\b|dublin\s*6w?\b/.test(s)) return 'd4-d6-south';
  if (/sandyford|dundrum|stillorgan|blackrock|dun laoghaire|dalkey|cabinteely|foxrock|leopardstown|carrickmines|stepaside|ballinteer|rathfarnham|knocklyon|monkstown|shankill|killiney|mount merrion|churchtown|goatstown|\bd14\b|dublin\s*14\b|\bd16\b|dublin\s*16\b|\bd18\b|dublin\s*18\b/.test(s)) return 'd18-sandyford';
  if (/swords|malahide|portmarnock|donabate|rush|skerries|lusk|balbriggan|kinsealy|\bk67\b/.test(s)) return 'swords';
  return null;
}

function classifyZone(raw) {
  const coords = raw && raw.BrochureMap;
  const lat = Number(coords && coords.latitude);
  const lng = Number(coords && coords.longitude);
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lng) && lat > 53.1 && lat < 53.8 && lng > -6.6 && lng < -5.9;

  if (hasCoords) {
    for (const [areaKey, z] of Object.entries(ZONES)) {
      if (pointInPoly(lat, lng, z.boundary)) {
        return { areaKey, lat, lng };
      }
    }
  }

  const byText = mapAddressToAreaKey((raw.DisplayAddress || '') + ' ' + (raw.OrderedDisplayAddress || ''));
  if (byText) {
    return { areaKey: byText, lat: hasCoords ? lat : null, lng: hasCoords ? lng : null };
  }

  if (hasCoords) {
    let bestKey = null;
    let bestDist = Infinity;
    for (const [areaKey, z] of Object.entries(ZONES)) {
      const dist = haversineKm(lat, lng, z.lat, z.lng);
      if (dist < bestDist) {
        bestDist = dist;
        bestKey = areaKey;
      }
    }
    if (bestKey && bestDist <= 12) {
      return { areaKey: bestKey, lat, lng };
    }
  }

  return { areaKey: null, lat: hasCoords ? lat : null, lng: hasCoords ? lng : null };
}

function parseMonthlyRent(priceAsString) {
  const s = String(priceAsString || '').trim();
  if (!s || /poa|price on application/i.test(s)) return null;
  const match = s.match(/€?\s*([\d,]+(?:\.\d+)?)/);
  if (!match) return null;
  let val = Number(match[1].replace(/,/g, ''));
  if (!Number.isFinite(val) || val <= 0) return null;
  if (/week|\/\s*w\b|\bpw\b|\bp\.w/i.test(s)) {
    val = Math.round((val * 52) / 12);
  } else if (/year|annum|\/\s*yr\b|\bpa\b/i.test(s)) {
    val = Math.round(val / 12);
  }
  if (val < 600 || val > 12000) return null;
  return Math.round(val);
}

function isHouseListing(raw, beds) {
  const pt = String(raw && raw.PropertyType || '');
  if (/apartment|studio|flat|penthouse/i.test(pt)) return false;
  if (/house|semi-detached|detached|terraced|bungalow|townhouse|cottage|duplex|mews/i.test(pt)) return true;
  return Number(beds) >= 3;
}

function isApartmentListing(raw) {
  const pt = String(raw && raw.PropertyType || '');
  return /apartment|studio|flat|penthouse/i.test(pt);
}

function formatEurInt(n) {
  return '€' + Math.round(Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function trimmedAverage(values) {
  if (!values || values.length === 0) return null;
  const sorted = values.slice().sort((a, b) => a - b);
  let slice = sorted;
  if (sorted.length >= 6) {
    const cut = Math.floor(sorted.length * 0.1);
    slice = sorted.slice(cut, sorted.length - cut);
  }
  const sum = slice.reduce((acc, v) => acc + v, 0);
  return Math.round(sum / slice.length);
}

function percentileRange(values) {
  if (!values || values.length === 0) return '';
  const sorted = values.slice().sort((a, b) => a - b);
  const low = sorted.length >= 5 ? sorted[Math.floor(sorted.length * 0.1)] : sorted[0];
  const high = sorted.length >= 5 ? sorted[Math.min(sorted.length - 1, Math.ceil(sorted.length * 0.9) - 1)] : sorted[sorted.length - 1];
  const rLow = Math.round(low / 10) * 10;
  const rHigh = Math.round(high / 10) * 10;
  return formatEurInt(rLow) + ' – ' + formatEurInt(rHigh);
}

function formatDatePt(isoStr) {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return '';
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = d.getUTCFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function normalizeIrishPhone(phone) {
  const raw = String(phone || '').trim();
  if (!raw) return '';
  const first = raw.split(/[\/,;]+/)[0].trim();
  const digits = first.replace(/[^\d+]/g, '');
  if (!digits || digits.length < 7) return first;
  if (digits.startsWith('+')) return first;
  if (digits.startsWith('00353')) return '+353 ' + digits.slice(5);
  if (digits.startsWith('0')) {
    const rest = first.replace(/^0/, '').trim();
    return '+353 ' + rest;
  }
  return first;
}

function buildShortTitle(raw) {
  const addr = String(raw.DisplayAddress || raw.Address || 'Imóvel em Dublin').replace(/\s+/g, ' ').trim();
  const parts = addr.split(',').map((p) => p.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0] + ', ' + parts[1]).slice(0, 72);
  }
  return addr.slice(0, 72);
}

function extractSearchResolver(html) {
  const m = html.match(/<script id="ng-state"[^>]*>([\s\S]*?)<\/script>/i);
  if (!m) return null;
  const ng = JSON.parse(m[1]);
  const srKey = Object.keys(ng).find((k) => k.startsWith('SEARCH_RESOLVER:'));
  return srKey ? ng[srKey] : null;
}

function extractBrochureGroup(html) {
  const m = html.match(/<script id="ng-state"[^>]*>([\s\S]*?)<\/script>/i);
  if (!m) return null;
  const ng = JSON.parse(m[1]);
  const brKey = Object.keys(ng).find((k) => k.startsWith('BROCHURE_RESOLVER:'));
  return brKey ? ng[brKey].Brochure : null;
}

async function fetchMyHomeListings() {
  const seenIds = new Set();
  const rawListings = [];
  let totalDublinListings = 0;

  for (let page = 1; page <= MAX_MYHOME_PAGES; page++) {
    const url = 'https://www.myhome.ie/rentals/dublin/property-to-rent' + (page > 1 ? `?page=${page}` : '');
    let res;
    try {
      res = await fetch(url, {
        headers: {
          'User-Agent': USER_AGENT,
          'Accept': 'text/html,application/xhtml+xml'
        },
        signal: AbortSignal.timeout(15000)
      });
    } catch (err) {
      console.warn(`MyHome page ${page} fetch error:`, err.message);
      break;
    }

    if (!res.ok) {
      console.warn(`MyHome page ${page} HTTP ${res.status}`);
      break;
    }

    const html = await res.text();
    const sr = extractSearchResolver(html);
    if (!sr || !Array.isArray(sr.SearchResults) || sr.SearchResults.length === 0) {
      break;
    }

    if (page === 1) {
      totalDublinListings = Number(sr.ResultCount) || sr.SearchResults.length;
    }

    for (const item of sr.SearchResults) {
      const pid = item && (item.PropertyId || item.id);
      if (!pid || seenIds.has(pid)) continue;
      seenIds.add(pid);
      rawListings.push(item);
    }

    const pageSize = Number(sr.PageSize) || 20;
    const totalPages = Math.min(MAX_MYHOME_PAGES, Math.ceil((Number(sr.ResultCount) || 0) / pageSize));
    if (page >= totalPages) {
      break;
    }

    await sleep(PAGE_DELAY_MS);
  }

  return { totalDublinListings, rawListings };
}

async function enrichBrochureContacts(selectedListings) {
  const groupReps = new Map();
  for (const item of selectedListings) {
    if (!item.groupId || item.contact.phone) continue;
    if (!groupReps.has(item.groupId) && item.url) {
      groupReps.set(item.groupId, item.url);
    }
  }

  const groupInfoMap = new Map();
  let count = 0;
  for (const [groupId, url] of groupReps.entries()) {
    if (count >= BROCHURE_ENRICH_LIMIT) break;
    count++;
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': USER_AGENT,
          'Accept': 'text/html,application/xhtml+xml'
        },
        signal: AbortSignal.timeout(10000)
      });
      if (res.ok) {
        const html = await res.text();
        const br = extractBrochureGroup(html);
        if (br && br.Group) {
          const phone = normalizeIrishPhone(br.Group.DisplayPhone || '');
          const psr = String(br.Group.RentalLicense || br.Group.SalesLicense || '').trim();
          const email = String(br.Group.Email || '').trim();
          const office = String(br.Group.Address || '').trim();
          groupInfoMap.set(groupId, { phone, psr, email, office });
        }
      }
    } catch (err) {
      console.warn(`Brochure enrich error for group ${groupId}:`, err.message);
    }
    await sleep(160);
  }

  for (const item of selectedListings) {
    const info = item.groupId ? groupInfoMap.get(item.groupId) : null;
    if (info) {
      if (info.phone && !item.contact.phone) item.contact.phone = info.phone;
      if (info.psr && !item.contact.psr) item.contact.psr = info.psr;
      if (info.email && (!item.contact.email || /myhome\.ie$/i.test(item.contact.email))) {
        item.contact.email = info.email;
      }
      if (info.office && !item.contact.office) item.contact.office = info.office;
    }
    if (!item.contact.phone && !item.contact.email && !item.contact.directChannel) {
      item.contact.directChannel = 'Formulário direto no anúncio MyHome.ie';
    }
    delete item.groupId;
  }
}

async function fetchCsoRtbData() {
  const metaUrl = 'https://ws.cso.ie/public/api.restful/PxStat.Data.Cube_API.ReadMetadata/RIQ02/JSON-stat/2.0/en';
  const metaRes = await fetch(metaUrl, { signal: AbortSignal.timeout(12000) });
  if (!metaRes.ok) throw new Error(`CSO metadata HTTP ${metaRes.status}`);
  const meta = await metaRes.json();

  const quarterIndex = meta?.dimension?.['TLIST(Q1)']?.category?.index || [];
  const quarterLabels = meta?.dimension?.['TLIST(Q1)']?.category?.label || {};
  const latestQuarterKey = quarterIndex[quarterIndex.length - 1];
  const latestQuarterLabel = quarterLabels[latestQuarterKey] || latestQuarterKey;

  const locCodes = Array.from(new Set(['120500', ...Object.values(CSO_AREA_CODES).flat()]));
  const rpcRes = await fetch('https://ws.cso.ie/public/api.jsonrpc', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      method: 'PxStat.Data.Cube_API.ReadDataset',
      params: {
        class: 'query',
        id: ['TLIST(Q1)', 'C03004V03625'],
        dimension: {
          'TLIST(Q1)': { category: { index: [latestQuarterKey] } },
          'C03004V03625': { category: { index: locCodes } }
        },
        extension: {
          pivot: null,
          codes: false,
          language: { code: 'en' },
          format: { type: 'JSON-stat', version: '2.0' },
          matrix: 'RIQ02'
        },
        version: '2.0'
      },
      id: 1
    }),
    signal: AbortSignal.timeout(15000)
  });

  if (!rpcRes.ok) throw new Error(`CSO JSON-RPC HTTP ${rpcRes.status}`);
  const rpcJson = await rpcRes.json();
  if (rpcJson.error || !rpcJson.result) {
    throw new Error(`CSO RPC error: ${JSON.stringify(rpcJson.error || 'empty')}`);
  }

  const r = rpcJson.result;
  const bedsIdx = r.dimension['C02970V03592'].category.index;
  const typesIdx = r.dimension['C02969V03591'].category.index;
  const locsIdx = r.dimension['C03004V03625'].category.index;
  const sT = typesIdx.length;
  const sL = locsIdx.length;

  const getCell = (bedCode, typeCode, locCode) => {
    const bi = bedsIdx.indexOf(bedCode);
    const ti = typesIdx.indexOf(typeCode);
    const li = locsIdx.indexOf(locCode);
    if (bi < 0 || ti < 0 || li < 0) return null;
    const val = r.value[(bi * sT + ti) * sL + li];
    return typeof val === 'number' && Number.isFinite(val) ? val : null;
  };

  const dublinFallback = {
    all: getCell('-', '-', '120500'),
    house: getCell('03', '-', '120500') || getCell('-', '02', '120500'),
    apt: getCell('02', '04', '120500')
  };

  const areas = {};
  for (const [areaKey, codes] of Object.entries(CSO_AREA_CODES)) {
    const allVals = codes.map((c) => getCell('-', '-', c)).filter((v) => v !== null);
    const houseVals = codes
      .map((c) => getCell('03', '-', c) ?? getCell('-', '02', c) ?? getCell('-', '03', c))
      .filter((v) => v !== null);
    const aptVals = codes.map((c) => getCell('02', '04', c)).filter((v) => v !== null);

    const avgOrNull = (arr) => (arr.length > 0 ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : null);
    areas[areaKey] = {
      rtbAvgRent: avgOrNull(allVals) ?? (dublinFallback.all ? Math.round(dublinFallback.all) : null),
      rtbHouseAvg: avgOrNull(houseVals) ?? (dublinFallback.house ? Math.round(dublinFallback.house) : null),
      rtbAptAvg: avgOrNull(aptVals) ?? (dublinFallback.apt ? Math.round(dublinFallback.apt) : null),
      rtbQuarter: latestQuarterLabel
    };
  }

  return {
    quarter: latestQuarterLabel,
    updated: r.updated || meta.updated || null,
    dublinOverall: dublinFallback.all ? Math.round(dublinFallback.all) : null,
    areas
  };
}

async function readExistingFeed() {
  try {
    const txt = await fs.readFile(OUTPUT_PATH, 'utf8');
    return JSON.parse(txt);
  } catch {
    return null;
  }
}

async function main() {
  console.log('Starting Dublin real-time market sync...');
  const [myHomeResult, csoResult] = await Promise.allSettled([
    fetchMyHomeListings(),
    fetchCsoRtbData()
  ]);

  const existingFeed = await readExistingFeed();
  const csoData = csoResult.status === 'fulfilled' ? csoResult.value : null;
  if (csoResult.status === 'rejected') {
    console.warn('CSO fetch failed:', csoResult.reason?.message || csoResult.reason);
  } else {
    console.log(`CSO RIQ02 fetched (${csoData.quarter}, updated ${csoData.updated})`);
  }

  let totalDublinListings = 0;
  let mappedCount = 0;
  const byAreaAll = {};
  for (const key of Object.keys(ZONES)) byAreaAll[key] = [];

  if (myHomeResult.status === 'fulfilled' && myHomeResult.value.rawListings.length >= 20) {
    totalDublinListings = myHomeResult.value.totalDublinListings;
    console.log(`Fetched ${myHomeResult.value.rawListings.length} unique Dublin listings from MyHome.ie (total reported: ${totalDublinListings})`);

    for (const raw of myHomeResult.value.rawListings) {
      const monthlyRent = parseMonthlyRent(raw.PriceAsString);
      if (!monthlyRent) continue;

      const { areaKey, lat, lng } = classifyZone(raw);
      if (!areaKey || !byAreaAll[areaKey]) continue;

      mappedCount++;
      const beds = Math.max(0, Number(raw.NumberOfBeds) || 0);
      const baths = Math.max(1, Number(raw.NumberOfBathrooms) || 1);
      const isHouse = isHouseListing(raw, beds);
      const isApt = isApartmentListing(raw);

      byAreaAll[areaKey].push({
        raw,
        monthlyRent,
        beds,
        baths,
        isHouse,
        isApt,
        lat,
        lng
      });
    }
  } else {
    console.warn('MyHome fetch returned < 20 listings:', myHomeResult.status === 'rejected' ? myHomeResult.reason?.message : myHomeResult.value?.rawListings?.length);
    if (!existingFeed) {
      throw new Error('Both fresh MyHome fetch and existing data/opportunities.json unavailable.');
    }
  }

  const areasOut = {};
  const listingsByArea = {};
  const allSelectedForEnrichment = [];
  let selectedTotal = 0;

  const usingFreshMyHome = mappedCount >= 20;

  for (const [areaKey, z] of Object.entries(ZONES)) {
    const rtbArea = csoData?.areas?.[areaKey] || existingFeed?.areas?.[areaKey] || {};
    const existingArea = existingFeed?.areas?.[areaKey] || z.baseline;

    if (usingFreshMyHome) {
      const records = byAreaAll[areaKey];
      const allRents = records.map((x) => x.monthlyRent);
      const house3pRents = records.filter((x) => x.isHouse && x.beds >= 3).map((x) => x.monthlyRent);
      const allHouseRents = records.filter((x) => x.isHouse).map((x) => x.monthlyRent);
      const houseSample = house3pRents.length >= 2 ? house3pRents : allHouseRents;

      const apt2Rents = records.filter((x) => x.isApt && x.beds === 2).map((x) => x.monthlyRent);
      const allAptRents = records.filter((x) => x.isApt).map((x) => x.monthlyRent);
      const aptSample = apt2Rents.length >= 2 ? apt2Rents : allAptRents;

      const avgHouseRaw = trimmedAverage(houseSample);
      const avgAptRaw = trimmedAverage(aptSample);
      const overallRaw = trimmedAverage(allRents);

      const avgHouseRent = avgHouseRaw ? Math.round(avgHouseRaw / 5) * 5 : existingArea.avgHouseRent;
      const avgAptRent = avgAptRaw ? Math.round(avgAptRaw / 5) * 5 : existingArea.avgAptRent;
      const overallAvgRent = overallRaw || existingArea.overallAvgRent;

      areasOut[areaKey] = {
        avgHouseRent,
        houseRange: houseSample.length > 0 ? percentileRange(houseSample) : existingArea.houseRange,
        liveHouseCount: allHouseRents.length,
        avgAptRent,
        aptRange: aptSample.length > 0 ? percentileRange(aptSample) : existingArea.aptRange,
        liveAptCount: allAptRents.length,
        overallAvgRent,
        liveTotalCount: records.length,
        rtbAvgRent: rtbArea.rtbAvgRent ?? null,
        rtbHouseAvg: rtbArea.rtbHouseAvg ?? null,
        rtbAptAvg: rtbArea.rtbAptAvg ?? null,
        rtbQuarter: rtbArea.rtbQuarter || csoData?.quarter || null
      };

      // Choose subletting opportunities (prefer 3+ bed houses, then 3+ bed apts, then pad with 2-bed if < 3)
      const candidates3p = records.filter((x) => x.beds >= 3);
      const candidates2 = records.filter((x) => x.beds === 2);
      const sortCandidates = (arr) => arr.slice().sort((a, b) => {
        if (a.isHouse !== b.isHouse) return a.isHouse ? -1 : 1;
        const marginA = (a.beds * z.suggestedRoomRent) - a.monthlyRent;
        const marginB = (b.beds * z.suggestedRoomRent) - b.monthlyRent;
        if (marginB !== marginA) return marginB - marginA;
        return String(b.raw.RefreshedOn || '').localeCompare(String(a.raw.RefreshedOn || ''));
      });

      let chosen = sortCandidates(candidates3p);
      if (chosen.length < 3) {
        chosen = chosen.concat(sortCandidates(candidates2).slice(0, Math.max(0, 4 - chosen.length)));
      }
      chosen = chosen.slice(0, 12);

      listingsByArea[areaKey] = chosen.map((rec, idx) => {
        const raw = rec.raw;
        const beds = Math.max(2, rec.beds);
        const isDirect = Boolean(raw.IsPrivateLandlord);
        const rawPhoto = String(raw.MainPhoto || (Array.isArray(raw.Photos) && raw.Photos[0]) || '').replace(/^http:/i, 'https:');
        const hasRealPhoto = /^https:\/\//i.test(rawPhoto);
        const photoUrl = hasRealPhoto ? rawPhoto : FALLBACK_PHOTOS[idx % FALLBACK_PHOTOS.length];
        const rawEmail = String((raw.Negotiator && raw.Negotiator.Email) || raw.GroupEmail || '').trim();
        const usableEmail = rawEmail && !/^property@myhome\.ie$/i.test(rawEmail) ? rawEmail : '';
        const rawWeb = String((raw.Negotiator && raw.Negotiator.WebSite) || '').trim();
        const agencyName = isDirect
          ? 'Proprietário Direto (MyHome.ie)'
          : String(raw.GroupName || 'Agência anunciante').trim();
        const listedDate = formatDatePt(raw.RefreshedOn || raw.ActivatedOn || raw.CreatedOnDate);
        const propTypeDisplay = rec.isHouse
          ? (/duplex/i.test(String(raw.PropertyType || '')) ? 'Duplex' : 'Casa')
          : (/studio/i.test(String(raw.PropertyType || '')) ? 'Studio' : 'Apartamento');
        const berClean = raw.BerRating ? (String(raw.BerRating).toUpperCase() === 'EXEMPT' ? 'Exempt' : String(raw.BerRating)) : 'N/D';
        const listingUrl = 'https://www.myhome.ie' + (raw.BrochureUrl || raw.SeoUrl || (`/rentals/brochure/property/${raw.PropertyId}`));

        const obj = {
          id: 'mh-' + String(raw.PropertyId),
          groupId: raw.GroupId || null,
          source: 'myhome',
          sourceLabel: 'MyHome.ie',
          title: buildShortTitle(raw),
          address: String(raw.DisplayAddress || '').replace(/\s+/g, ' ').trim(),
          rent: rec.monthlyRent,
          rooms: beds,
          baths: rec.baths,
          propertyType: propTypeDisplay,
          ber: berClean,
          furnished: rec.isHouse ? 'Ver anúncio MyHome' : 'Apartamento',
          listedDate,
          refreshedAt: raw.RefreshedOn || raw.ActivatedOn || null,
          highlight: `${raw.PropertyType || propTypeDisplay} · ${beds}q / ${rec.baths}b · ${agencyName}`,
          canConvertRoom: Boolean(rec.isHouse && beds >= 3 && beds <= 4),
          isDirectLandlord: isDirect,
          suggestedRoomRent: z.suggestedRoomRent,
          photoIsReal: hasRealPhoto,
          photoUrl,
          photoCount: Number(raw.PhotoCount) || 1,
          lat: rec.lat,
          lng: rec.lng,
          contact: {
            agency: agencyName,
            agent: String((raw.Negotiator && raw.Negotiator.Name) || (isDirect ? 'Proprietário' : 'Lettings Team')).trim(),
            phone: normalizeIrishPhone(raw.GroupPhoneNumber),
            email: usableEmail,
            office: String(raw.GroupAddress || '').trim(),
            website: /^https?:\/\//i.test(rawWeb) ? rawWeb : '',
            directChannel: !usableEmail && !raw.GroupPhoneNumber ? 'Formulário direto no anúncio MyHome.ie' : '',
            note: usableEmail ? 'Preferência: e-mail / formulário MyHome.ie' : 'Contato via anúncio MyHome.ie'
          },
          url: listingUrl
        };
        allSelectedForEnrichment.push(obj);
        selectedTotal++;
        return obj;
      });
    } else {
      areasOut[areaKey] = {
        ...existingArea,
        rtbAvgRent: rtbArea.rtbAvgRent ?? existingArea.rtbAvgRent ?? null,
        rtbHouseAvg: rtbArea.rtbHouseAvg ?? existingArea.rtbHouseAvg ?? null,
        rtbAptAvg: rtbArea.rtbAptAvg ?? existingArea.rtbAptAvg ?? null,
        rtbQuarter: rtbArea.rtbQuarter || existingArea.rtbQuarter || null
      };
      listingsByArea[areaKey] = existingFeed?.listingsByArea?.[areaKey] || [];
      selectedTotal += listingsByArea[areaKey].length;
    }
  }

  if (usingFreshMyHome && allSelectedForEnrichment.length > 0) {
    console.log(`Enriching phones/PSR for up to ${BROCHURE_ENRICH_LIMIT} agencies among ${allSelectedForEnrichment.length} selected opportunities...`);
    await enrichBrochureContacts(allSelectedForEnrichment);
  }

  const payload = {
    schemaVersion: 1,
    updatedAt: new Date().toISOString(),
    sources: {
      listings: {
        name: 'MyHome.ie',
        totalDublinListings: usingFreshMyHome ? totalDublinListings : (existingFeed?.sources?.listings?.totalDublinListings || 0),
        mappedListings: usingFreshMyHome ? mappedCount : (existingFeed?.sources?.listings?.mappedListings || 0),
        selectedOpportunities: selectedTotal
      },
      officialIndex: {
        name: 'CSO / RTB RIQ02',
        quarter: csoData?.quarter || existingFeed?.sources?.officialIndex?.quarter || null,
        updated: csoData?.updated || existingFeed?.sources?.officialIndex?.updated || null,
        dublinOverall: csoData?.dublinOverall || existingFeed?.sources?.officialIndex?.dublinOverall || null
      }
    },
    areas: areasOut,
    listingsByArea
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Saved ${OUTPUT_PATH} (${selectedTotal} opportunities across 12 areas, ${mappedCount} mapped Dublin listings).`);
}

main().catch((err) => {
  console.error('Sync failed:', err);
  process.exit(1);
});
