/* Published factory figures for the Garage trump cards.
   One entry per car the crew drives. `m` is matched against "make model variant year" (lower case).
   ps = power as published (PS; shown in kW), nm = torque, kg = weight (as published), top = top speed km/h,
   z100 = 0-100 km/h s, z200 = 0-200 km/h s, i80 = 80-120 km/h s (in gear). Leave a figure out when no trustworthy source gives it.
   An owner can record power, torque, weight and top speed for a modified car (cars.spec); times always compare with the factory figures. */
const SPECS = [
  { m: /porsche.*cayenne gts.*(958\.2|2015|2016|2017|2018)/, name: 'Cayenne GTS (958.2)',
    ps: 440, nm: 600, top: 262, z100: 5.2, note: '5.1 s with Sport Chrono',
    src: 'Porsche Newsroom; stuttcars.com', url: 'https://stuttcars.com/porsche-cayenne-gts-2015-2018/' },
  { m: /volvo.*xc60.*d5.*polestar.*(2021|2022|2023|2024)/, name: 'XC60 D5 AWD Polestar (2nd gen)',
    ps: 240, nm: 500, top: 180, z100: 7.1, note: 'with Polestar optimisation (standard D5: 173 kW, 480 Nm); Volvos from 2021 are limited to 180 km/h',
    src: 'Volvo Cars UK press release; encycarpedia', url: 'https://www.volvocars.com/uk/media/press-releases/42D0DC75840EE653/' },
  { m: /volvo.*xc60.*d5.*polestar/, name: 'XC60 D5 AWD Polestar (2nd gen)',
    ps: 240, nm: 500, top: 220, z100: 7.1, note: 'with Polestar optimisation (standard D5: 173 kW, 480 Nm)',
    src: 'Volvo Cars UK press release; encycarpedia', url: 'https://www.volvocars.com/uk/media/press-releases/42D0DC75840EE653/' },
  { m: /volvo.*xc60.*d5.*(2017|2018|2019|2020|2021|2022|2023|2024)/, name: 'XC60 D5 AWD (2nd gen)',
    ps: 235, nm: 480, top: 220, z100: 7.2, note: 'Volvos from 2021 are limited to 180 km/h',
    src: 'cars-data.com', url: 'https://cars-data.com/en/volvo/xc60/spa/d5-awd-r-design-91412--91412' },
  { m: /porsche.*cayenne.*s diesel/, name: 'Cayenne S Diesel (958)',
    ps: 382, nm: 850, kg: 2170, top: 252, z100: 5.7,
    src: 'Porsche via cars-data.com, ADAC', url: 'https://cars-data.com/en/porsche/cayenne/958/diesel-s--70315/specs' },
  { m: /porsche.*911 turbo(?! s\b).*(997\.1|2006|2007|2008)/, name: '911 Turbo (997.1)',
    ps: 480, nm: 620, kg: 1585, top: 310, z100: 3.9, z200: 12.8, i80: 3.5, note: 'manual figures; 680 Nm on overboost with Sport Chrono, 3.7 s 0-100 with Tiptronic',
    src: 'Porsche data via Stuttcars, auto-data.net', url: 'https://stuttcars.com/porsche-911-turbo-997-2007-2009/' },
  { m: /porsche.*911 turbo(?! s\b)(?!.*997\.1).*(997\.2|2009|2010|2011|2012)/, name: '911 Turbo (997.2)',
    ps: 500, nm: 650, kg: 1570, top: 312, z100: 3.7, note: '3.4 s with PDK and Sport Chrono',
    src: 'Porsche press data via Stuttcars', url: 'https://www.stuttcars.com/porsche-911-turbo-coupe-997-2-2010-2012/' },
  { m: /porsche.*911 gt3 rs.*991\.1|porsche.*911 gt3 rs.*(2015|2016)/, name: '911 GT3 RS (991.1)',
    ps: 500, nm: 460, kg: 1420, top: 310, z100: 3.3, z200: 10.9,
    src: 'Porsche newsroom', url: 'https://newsroom.porsche.com/pdf/c0577fe9-914d-471a-9da1-4a5b3ed6fb20' },
  { m: /porsche.*911 carrera s\b.*(997\.2|2009|2010|2011|2012)/, name: '911 Carrera S (997.2)',
    ps: 385, nm: 420, kg: 1425, top: 302, z100: 4.7, note: '4.3 s with PDK and Sport Chrono',
    src: 'Porsche 911 brochure (technical data)', url: 'https://www.manualsdir.com/manuals/177021/porsche-911.html?page=80' },
  { m: /porsche.*911 carrera (4 )?gts.*997/, name: '911 Carrera GTS (997.2)',
    ps: 408, nm: 420, top: 306, z100: 4.6, note: '4.4 s with PDK and Sport Chrono',
    src: 'Porsche brochure via Stuttcars', url: 'https://www.stuttcars.com/wp-content/uploads/2021/05/911-997-GTS-2010-06-EN.pdf' },
  { m: /porsche.*cayman gt4.*981|porsche.*cayman gt4.*(2015|2016)/, name: 'Cayman GT4 (981)',
    ps: 385, nm: 420, kg: 1340, top: 295, z100: 4.4, z200: 14.5,
    src: 'Porsche data via Stuttcars, ADAC', url: 'https://stuttcars.com/porsche-cayman-gt4-2015-2016/' },
  { m: /audi.*r8.*v10 plus|audi.*r8 v10 plus/, name: 'R8 V10 plus (2nd gen)',
    ps: 610, nm: 560, kg: 1555, top: 330, z100: 3.2, z200: 9.9,
    src: 'Audi MediaCenter', url: 'https://www.audi-mediacenter.com/en/the-fastest-production-audi-ever-the-new-audi-r8-4421/at-a-glance-4424' },
  { m: /audi.*r8\b(?!.*v10).*(gen 1|200[6-9]|2010|4\.2|v8)/, name: 'R8 4.2 FSI V8 (1st gen)',
    ps: 420, nm: 430, kg: 1560, top: 301, z100: 4.6, z200: 14.9,
    src: 'Audi MediaCenter, km77', url: 'https://www.audi-mediacenter.com/en/the-audi-r8-2621/at-a-glance-2663' },
  { m: /abarth.*595.*turismo/, name: '595 Turismo (2016)',
    ps: 165, nm: 230, kg: 1110, top: 218, z100: 7.3, note: '7.4 s with the automatic',
    src: 'Abarth technical sheet (Stellantis)', url: 'https://www.media.stellantis.com/uploads/em/2016/ABARTH/Schde_tecniche/160607_Abarth_595_Technical-Specs_ENG.pdf' },
  { m: /nissan gt-r(?! nismo).*(\(2017\+\)|\b20(1[7-9]|2\d)\b)/, name: 'GT-R (R35, 2017 on)',
    ps: 570, nm: 637, kg: 1752, top: 315, z100: 2.8,
    src: 'Nissan data via auto-data.net, zeperfs', url: 'https://www.auto-data.net/en/nissan-gt-r-r35-facelift-2016-3.8-v6-570hp-awd-dct-25701' },
  { m: /nissan gt-r(?! nismo).*(\(2011-2016\)|\b201[1-6]\b)/, name: 'GT-R (R35, 2011 to 2016)',
    ps: 530, nm: 612, top: 315, note: 'later cars of this generation have 550 PS',
    src: 'Nissan data via FastestLaps, autoevolution', url: 'https://fastestlaps.com/models/nissan-gt-r-r35-530-ps' },
  { m: /nissan gt-r(?! nismo).*(\(2008-2010\)|\b200[7-9]\b|\b2010\b)/, name: 'GT-R (R35, 2008 to 2010)',
    ps: 485, nm: 588, kg: 1740, top: 310, z100: 3.5,
    src: 'Nissan data via auto-data.net, zeperfs', url: 'https://www.auto-data.net/en/nissan-gt-r-r35-3.8-v6-485hp-awd-dct-841' },
];
/* shown in kW: worked out from the published PS (1 PS = 0.7355 kW); matches each maker's quoted kW */
SPECS.forEach(s => { if (s.ps) s.kw = Math.round(s.ps * 0.73549875); });
/* Figures from the car_specs table (index.html fills this): looked up automatically ('unverified') or checked by a
   club admin ('verified'). Checked rows come first, then this list, then unchecked rows. */
const SPEC_DB = {};
function addSpecRows(rows){ (rows || []).forEach(r => { if (!r || !r.key) return;
  const s = Object.assign({}, r); ['ps', 'nm', 'kg', 'top', 'z100', 'z200', 'i80'].forEach(k => { s[k] = s[k] == null || s[k] === '' ? null : +s[k]; });
  s.kw = s.ps ? Math.round(s.ps * 0.73549875) : null; s.db = true; s.unchecked = s.status === 'unverified'; SPEC_DB[r.key] = s; }); }
function specKey(c){ return [c.make, c.model, c.variant, c.model_year].filter(Boolean).join(' ').toLowerCase(); }
/* the figures for a car: the owner's own (modified car) on top of the published ones */
function specFor(c){
  const k = specKey(c), db = SPEC_DB[k];
  const base = (db && db.status === 'verified' ? db : null) || SPECS.find(s => s.m.test(k)) || (db && db.status === 'unverified' ? db : null) || null;
  const own = c.spec && typeof c.spec === 'object' ? c.spec : null;
  if (!base && !own) return null;
  return Object.assign({}, base || {}, own || {}, { own: !!own, factory: base });
}
if (typeof module !== 'undefined') module.exports = { SPECS, SPEC_DB, addSpecRows, specFor, specKey };
