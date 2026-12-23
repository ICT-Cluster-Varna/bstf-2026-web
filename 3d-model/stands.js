// Edit this file to update stand data. Reload the browser to see changes.

const _li = (t) => `<li><span class="pb-check">&#x2713;</span>${t}</li>`;
const _ul = (...items) => `<ul class="popup-benefits">${items.map(_li).join('')}</ul>`;

// Popup benefit lists — Tier-1 (visitor-facing) bilingual text. window.LANG is
// set by the tiny inline script in floorplan3d_v2.html (from the ?lang= param
// the parent page passes into the iframe src) before this file loads.
const _EN = window.LANG === 'en';

const DESC_STAGE  = _EN
  ? _ul('Main stage branding', 'Stage naming', 'VIP hall branding', 'Branded panel / company session', '5-minute slot', '1 ULTRA VIP + 2 VIP + 4 Full Event')
  : _ul('Брандиране на основната сцена', 'Именуване на сцена', 'Брандиране във VIP зала', 'Брандиран панел / фирмена сесия', '5 мин. слот', '1 ULTRA VIP + 2 VIP + 4 Full Event');
const DESC_GOLD   = _EN
  ? _ul('Premium booth', 'Panel participation', 'Startup / Recruitment stage', 'Logo in program & materials', '1 VIP + 4 Full Event tickets')
  : _ul('Premium щанд', 'Панелно участие', 'Startup / Recruitment сцена', 'Лого в програма и материали', '1 VIP + 4 Full Event билети');
const DESC_SILVER = _EN
  ? _ul('Expo booth', 'Startup / Recruitment stage', 'Logo on website & materials', '1 VIP + 3 Full Event tickets')
  : _ul('Expo щанд', 'Startup / Recruitment сцена', 'Лого в сайта и материали', '1 VIP + 3 Full Event билети');
const DESC_EXPO   = _EN
  ? _ul('Expo booth (3×3 m)', 'Logo on event website', 'Matchmaking app', '1 Full Event ticket')
  : _ul('Expo щанд (3×3 м)', 'Лого в сайта на събитието', 'Matchmaking апликация', '1 Full Event билет');

window.STANDS_DATA = {
  exhibitors: {
    // Stands 1 and 3 are the long 3.5 m ones and each was bought by two
    // companies, so `logo` is an array here — the popup renders every entry,
    // the hover tooltip only the first (it has room for one thumbnail).
    1:  { company: 'Ardes.bg & Samsung',                 logo: ['../images/partner-ardes.png?v=20260914', '../images/partner-samsung.png?v=20260914'], status: 'partner', website: '', description: '' },
    2:  { company: 'RobotoPlus',                          logo: 'Logos/robotoplus.jpg?v=20260916',                    status: 'partner',  website: 'https://robotoplus.com/', description: '' },
    3:  { company: 'ALSO & Microsoft',                   logo: ['Logos/also.png?v=20260914', 'Logos/microsoft.svg?v=20260914'], status: 'partner', website: '', description: '' },
    4:  { company: 'Brain++ AI Factory',                 logo: 'Logos/brainpp_logo.png?v=20260916',                  status: 'partner',  website: 'https://brainplusplus.bg/', description: '' },
    5:  { company: 'URBO CITY',                          logo: 'Logos/urbo-city.png?v=20260916',                     status: 'partner',  website: 'https://urbo.bg/', description: '' },
    6:  { company: 'Top-Rent-A-Car',                     logo: 'Logos/toprentacar.png?v=20260914',               status: 'partner',  website: '', description: '' },
    7:  { company: _EN ? 'ENERGO-PRO' : 'Енерго-Про',        logo: 'Logos/energo-pro.jpg?v=20260914',                status: 'occupied', website: '', description: '' },
    8:  { company: 'Fsas Technologies',                  logo: 'Logos/fsas-technologies.svg?v=20260928',         status: 'occupied', website: '', description: '' },
    9:  { company: 'DXC',                                logo: 'Logos/dxc.png?v=20260914',                       status: 'occupied', website: '', description: '' },
    10: { company: 'SIS Technology',                     logo: 'Logos/sis-technology.png?v=20260914',            status: 'occupied', website: '', description: '' },
    12: { company: 'Netpeak & PR Market',                logo: 'Logos/Netpeak_logo.svg?v=20260914',              status: 'occupied', website: '', description: '' },
    13: { company: 'Electrohold',                        logo: 'Logos/ElectroHold_Logo_Sales.svg?v=20260914',    status: 'occupied', website: '', description: '' },
        11: { company: _EN ? 'T&D Engineering' : 'ТиД Инженеринг ЕООД', logo: 'Logos/tid-engineering.png?v=20260914', status: 'occupied', website: 'https://www.tid-engineering.bg/', description: '' },
    14: { company: 'ARC Fund',                           logo: '../images/ARCF_logo.svg?v=20260914',             status: 'partner',  website: 'https://arcfund.net/bg/', description: '' },
    15: { company: 'SustainX Hub (ARC Fund)',            logo: '../images/ARCF_logo.svg?v=20260914',             status: 'partner',  website: 'https://arcfund.net/bg/', description: '' },
    16: { company: 'Postbank',                          logo: 'Logos/postbank.png?v=20260914',       status: 'occupied', website: '', description: '' },
    17: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    18: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    19: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    20: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    21: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    22: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    23: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    24: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    25: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    26: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    27: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    28: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    29: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    30: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    31: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    32: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    33: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    34: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' },
    35: { company: _EN ? 'BSMEPA' : 'ИАНМСП', logo: '../images/bsmepa_logo.svg?v=20260914', status: 'partner', website: 'https://sme.government.bg/', description: '' }
  },
  // CONNEXUS 2027 hall (partners.html, ?edition=2027): replaces `exhibitors`
  // there; the 2026 archive hall keeps the list above. 2027 bookings go here.
  // The 3D sign of each stand is still hardcoded in floorplan3d_v2.html.
  exhibitors_2027: {
    6:  { company: 'Top-Rent-A-Car',                     logo: 'Logos/toprentacar.png?v=20260914',               status: 'partner',  website: '', description: '' },
    13: { company: _EN ? 'Electrohold' : 'Електрохолд',   logo: 'Logos/ElectroHold_Logo_Bulgaria.svg?v=20261207', status: 'occupied', website: '', description: '' }
  },
  // 2027 hall only: stands placed elsewhere than in data.js (mm, same axes as
  // data.js `stands`). The 2026 archive hall keeps the data.js positions.
  stand_moves_2027: {
    // Owner 2026-12-21: Top-Rent-A-Car to the RIGHT of Electrohold, as in the
    // pre-sale plan (was left of the WC doors since 2026-12-14). Same line as 13,
    // 1 m gap ("малко повече разстояние"): 13 spans x 62.25–64.35 m, 6 spans
    // 65.35–68.87 m. Electrohold stays clear of the WC opening x 57.93–62.07 m.
    6:  { x: 67110, y: -13061.3 },
    13: { x: 63300, y: -13061.3 }
  },
  // 2027 hall only: new stands (mm, same fields as data.js `stands`).
  // 36: where the Leonidas counter stood in 2026, in front of the restaurant
  // doors (owner 2026-12-21: no Leonidas booking for 2027, the spot is a free
  // stand like the others). Same size as stand 13; x 55.35–57.45 m, y -17.47 to
  // -18.43 m, clear of the walled alcove to its west (ends at x 55.35 m).
  // 37: where Top-Rent-A-Car (6) stands in 2026, left of the WC doors (owner
  // 2026-12-22: use the empty spot). Same place and size as 6 in data.js.
  stands_added_2027: [
    { n: 36, x: 56400, y: -17950, w: 2092.5, d: 962.2 },
    { n: 37, x: 56344.6, y: -13101.5, w: 3527.3, d: 962.2 }
  ],
  stand_info: {
    1:  { tier: 'Stage Partner',  tierHex: '#8064A2', description: DESC_STAGE,  price: 18000, premium: true  },
    2:  { tier: 'Gold Partner',   tierHex: '#BF9000', description: DESC_GOLD,   price: 12000, premium: true  },
    3:  { tier: 'Gold Partner',   tierHex: '#BF9000', description: DESC_GOLD,   price: 12000, premium: true  },
    4:  { tier: 'Silver Partner', tierHex: '#7F7F7F', description: DESC_SILVER, price: 7500,  premium: false },
    5:  { tier: 'Silver Partner', tierHex: '#7F7F7F', description: DESC_SILVER, price: 7500,  premium: false },
    6:  { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    7:  { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    8:  { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    9:  { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    10: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    11: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    12: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    13: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    14: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    15: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    16: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    17: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    18: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    19: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    20: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    21: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    22: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    23: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    24: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    25: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    26: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    27: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    28: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    29: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    30: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    31: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    32: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    33: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    34: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    35: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },
    36: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false },  // 2027 hall only
    37: { tier: 'Expo',           tierHex: '#548235', description: DESC_EXPO,   price: 1700,  premium: false }   // 2027 hall only
  }
};
