// Facts only from ingridtransport.ca (home, services, contact pages) and the public FMCSA SAFER snapshot
// for USDOT 3110504 (MCS-150 dated 06/05/2026). Nothing else is claimed.
export const SITE = {
  name: 'INGRID Transport Inc.',
  short: 'INGRID Transport',
  mc: '82445',
  dot: '3110504',
  city: 'Brampton',
  region: 'ON',
  email: 'info@ingridtransport.ca',
  powerUnits: '19',
  drivers: '20',
  safer:
    'https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=USDOT&query_string=3110504',
  office: { phone: '905-861-1310', tel: '+19058611310' },
  dispatch: { phone: '647-981-9925', tel: '+16479819925' },
  people: [
    { name: 'Office', role: 'Quotes and account questions', phone: '905-861-1310', tel: '+19058611310' },
    { name: 'Dispatch', role: '24-hour emergency dispatch', phone: '647-981-9925', tel: '+16479819925' },
  ],
}

export const SERVICES = [
  {
    n: '01',
    t: 'Full truckload',
    d: 'Expedited full truckload service into the Midwest U.S.A. Your freight alone on the trailer, perishable, non-perishable or fragile, so it reaches its destination sooner.',
    img: 'midwest',
  },
  {
    n: '02',
    t: 'Less than truckload',
    d: 'Outbound LTL from the Greater Toronto Area to points throughout the Midwest U.S.A. on our own dry vans, for big savings without giving up speed.',
    img: 'dock',
  },
  {
    n: '03',
    t: 'Expedited shipments',
    d: 'Time-critical loads booked to your appointment, with a 24-hour emergency dispatch line when plans change.',
    img: 'night',
  },
  {
    n: '04',
    t: 'Cross-border, cleared',
    d: 'C-TPAT, PIP, CSA and FAST programs, ACE and ACI eManifest, and a U.S. and Canada customs bond for freight crossing the border.',
    img: 'border',
  },
]

export const PROGRAMS = [
  { k: 'C-TPAT', d: 'Customs Trade Partnership Against Terrorism' },
  { k: 'PIP', d: 'Partners in Protection' },
  { k: 'CSA', d: 'Customs Self Assessment' },
  { k: 'FAST', d: 'Free and Secure Trade' },
]

export const PRINCIPLES = [
  {
    t: 'A single point of contact',
    d: 'One person looks after your account and all your shipping needs, from the quote to the delivery.',
  },
  {
    t: 'Appointments set right',
    d: 'Delivery appointments are booked accurately and kept on time, so receivers know when the truck will arrive.',
  },
  {
    t: '24-hour emergency dispatch',
    d: 'Dispatch is open around the clock. When something changes on the road, you can reach us.',
  },
  {
    t: 'An asset-based carrier',
    d: 'Our own trucks and drivers move your freight, at competitive rates, with friendly account managers.',
  },
]

export const ROAD = [
  { img: 'winter', t: 'Ontario winters', d: 'Dry van freight out of the GTA, all year.' },
  { img: 'midwest', t: 'Into the Midwest', d: 'Full truckload and LTL to points across the Midwest U.S.A.' },
  { img: 'yard', t: 'Asset-based', d: 'Our own fleet and our own drivers.' },
  { img: 'border', t: 'At the border', d: 'FAST, C-TPAT and PIP programs, ACE and ACI eManifest.' },
  { img: 'dispatch', t: 'Around the clock', d: '24-hour emergency dispatch.' },
]
