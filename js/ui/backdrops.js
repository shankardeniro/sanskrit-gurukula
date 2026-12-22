// Sanctuary Backdrop Catalog & Optical Depth Blur Controller
export const BACKDROP_CATEGORIES = [
  { id: 'chola', label: 'Chola' },
  { id: 'marble', label: 'Marble' },
  { id: 'hampi', label: 'Hampi' },
  { id: 'diya', label: 'Diya' },
  { id: 'manuscript', label: 'Manuscript' },
  { id: 'all', label: 'All' }
];

export const BACKDROP_OPTIONS = [
  // Chola Temple Collection (8)
  { id: 'chola-darasuram', label: 'Dārāsuram Kūḍu Niche', collection: 'chola', file: 'bg-chola-darasuram.jpg' },
  { id: 'chola-plinth', label: 'Airāvateśvara Plinth', collection: 'chola', file: 'bg-chola-plinth.jpg' },
  { id: 'chola-chidambaram', label: 'Tillai Sanctuary Wall', collection: 'chola', file: 'bg-chola-chidambaram.jpg' },
  { id: 'chola-dipa', label: 'Kumbakonam Dīpa Niche', collection: 'chola', file: 'bg-chola-dipa.jpg' },
  { id: 'chola-brihadeeswarar', label: 'Bṛhadīśvara Granite', collection: 'chola', file: 'bg-chola-brihadeeswarar.jpg' },
  { id: 'chola-gangaikonda', label: 'Gaṅgaikoṇḍa Prākāra', collection: 'chola', file: 'bg-chola-gangaikonda.jpg' },
  { id: 'chola-kaveri', label: 'Kāverī Kulam Light', collection: 'chola', file: 'bg-chola-kaveri.jpg' },
  { id: 'chola-corridor', label: 'Thanjavur Corridor', collection: 'chola', file: 'bg-chola-corridor.jpg' },

  // Marble & Sandstone Collection (8)
  { id: 'marble-makrana', label: 'Makrana Morning', collection: 'marble', file: 'bg-marble-makrana.jpg' },
  { id: 'marble-travertine', label: 'Travertine Dawn', collection: 'marble', file: 'bg-marble-travertine.jpg' },
  { id: 'marble-alabaster', label: 'Alabaster Caustics', collection: 'marble', file: 'bg-marble-alabaster.jpg' },
  { id: 'marble-relief', label: 'Lotus Relief Ivory', collection: 'marble', file: 'bg-marble-relief.jpg' },
  { id: 'marble-kashi', label: 'Kāśī River Marble', collection: 'marble', file: 'bg-marble-kashi.jpg' },
  { id: 'sandstone-original', label: 'Sunlit Courtyard Wall', collection: 'marble', file: 'bg-sandstone.jpg' },
  { id: 'sandstone-jaali', label: 'Jaipur Jaali Sunlight', collection: 'marble', file: 'bg-sandstone-jaali.jpg' },
  { id: 'sandstone-peepal', label: 'Peepal Shadow Lime', collection: 'marble', file: 'bg-sandstone-peepal.jpg' },

  // Hampi & Vijayanagara Collection (5)
  { id: 'hampi-vittala', label: 'Vittala Mandapa Pillar', collection: 'hampi', file: 'bg-hampi-vittala.jpg' },
  { id: 'hampi-lotus-mahal', label: 'Lotus Mahal Archway', collection: 'hampi', file: 'bg-hampi-lotus-mahal.jpg' },
  { id: 'hampi-boulders', label: 'Hampi Portico Hills', collection: 'hampi', file: 'bg-hampi-boulders.jpg' },
  { id: 'hampi-virupaksha', label: 'Virupaksha Courtyard', collection: 'hampi', file: 'bg-hampi-virupaksha.jpg' },
  { id: 'hampi-terracotta', label: 'Hampi Terracotta Wall', collection: 'hampi', file: 'bg-hampi-terracotta.jpg' },

  // Diya (Dīpa Oil-Lamp) Sanctuary Collection (4)
  { id: 'diya-chola-niche', label: 'Chola Dīpa Niche', collection: 'diya', file: 'bg-diya-chola-niche.jpg' },
  { id: 'diya-brass-vilakku', label: 'Kuthuvilakku Brass Lamp', collection: 'diya', file: 'bg-diya-brass-vilakku.jpg' },
  { id: 'diya-sandhya-courtyard', label: 'Sandhyā Courtyard Diyas', collection: 'diya', file: 'bg-diya-sandhya-courtyard.jpg' },
  { id: 'diya-marble-alcove', label: 'Marble Alcove Ghee Diya', collection: 'diya', file: 'bg-diya-marble-alcove.jpg' },

  // Antique Manuscript Collection (6)
  { id: 'manuscript-bronze', label: 'Tāmrapatra Bronze Lotus', collection: 'manuscript', tone: 'dark', file: 'bg-manuscript-dark.jpg' },
  { id: 'manuscript-talapatra', label: 'Tālapatra Palm-Leaf Desk', collection: 'manuscript', tone: 'light', file: 'bg-manuscript-talapatra.jpg', v: 2 },
  { id: 'manuscript-bhojapatra', label: 'Bhojapatra Sage Desk', collection: 'manuscript', tone: 'light', file: 'bg-manuscript-bhojapatra.jpg', v: 2 },
  { id: 'manuscript-saffron-folio', label: 'Kāśmīra Illuminated Folio', collection: 'manuscript', tone: 'light', file: 'bg-manuscript-saffron-folio.jpg', v: 2 },
  { id: 'manuscript-indigo-gold', label: 'Nīlapatra Indigo & Gold', collection: 'manuscript', tone: 'dark', file: 'bg-manuscript-indigo-gold.jpg', v: 2 },
  { id: 'manuscript-rudra-copper', label: 'Śivāgama Copper & Rudrākṣa', collection: 'manuscript', tone: 'dark', file: 'bg-manuscript-rudra-copper.jpg', v: 2 },

  // Plain Minimal Wash
  { id: 'none', label: 'Pure Stone Wash', collection: 'minimal', file: null }
];

export function getBackdropOption(id) {
  return BACKDROP_OPTIONS.find(o => o.id === id) || BACKDROP_OPTIONS[0];
}

export function applyBackdropPreference({
  backdrop = 'chola-darasuram',
  backdropBlurEnabled = true,
  backdropBlurPx = 7
} = {}) {
  const root = document.documentElement;
  const opt = getBackdropOption(backdrop);

  if (opt.id === 'none' || !opt.file) {
    root.setAttribute('data-backdrop', 'none');
    root.setAttribute('data-backdrop-collection', 'minimal');
    root.setAttribute('data-backdrop-tone', 'light');
    root.style.setProperty('--ed-bg-image', 'none');
    root.style.setProperty('--ed-bg-image-mobile', 'none');
  } else {
    root.removeAttribute('data-backdrop');
    root.setAttribute('data-backdrop-collection', opt.collection || '');
    root.setAttribute('data-backdrop-tone', opt.tone || 'light');
    const ver = opt.v ? `?v=${opt.v}` : '';
    const resolvedUrl = new URL(`../../assets/bg/${opt.file}${ver}`, import.meta.url).href;
    const resolvedMobileUrl = new URL(`../../assets/bg/mobile/${opt.file}${ver}`, import.meta.url).href;
    root.style.setProperty('--ed-bg-image', `url("${resolvedUrl}")`);
    root.style.setProperty('--ed-bg-image-mobile', `url("${resolvedMobileUrl}")`);
    root.style.setProperty('--ed-bg-pos-mobile', opt.mobilePos || 'center center');
  }

  const rawPx = Number(backdropBlurPx);
  const clampedPx = Number.isFinite(rawPx) ? Math.max(0, Math.min(24, Math.round(rawPx))) : 7;
  const effectivePx = backdropBlurEnabled === false ? 0 : clampedPx;
  const overscan = effectivePx > 0 ? `-${Math.max(14, Math.ceil(effectivePx * 2.4))}px` : '0px';

  root.style.setProperty('--ed-bg-blur', `${effectivePx}px`);
  root.style.setProperty('--ed-bg-overscan', overscan);
}
