/* Motley Crew demo: the real app running on sample data, with a guided tour.
   Open the app with ?demo (…/Motley-Crew/?demo). Nothing here talks to the club database. */
window.MCDemo = (() => {
  const ME = 'demo-me';
  const HOSTCLUB = { cayenne: 'sa-cayenne', motley: 'motley-crew', chads: 'chads-breakfast', wlf: 'team-wlf', archive: 'archive-drivers' }[location.hostname.split('.').length > 2 ? location.hostname.split('.')[0].toLowerCase() : ''];
  const SLUG = new URLSearchParams(location.search).get('club') || HOSTCLUB || (() => { try { return localStorage.getItem('mc_club'); } catch (e) { return null; } })() || 'motley-crew';
  const REAL = location.origin + location.pathname + '?club=' + encodeURIComponent(SLUG);
  const CLUBS = [
    { id: 'c-motley', slug: 'motley-crew', name: 'Motley Crew Car Club', short_name: 'Motley Crew', accent: '#bf1e2e', heading_font: 'Rye', logo: 'logo.jpg' },
    { id: 'c-cayenne', slug: 'sa-cayenne', name: 'SA Custom Cayenne Club', short_name: 'Custom Cayenne', accent: '#d9842b', heading_font: 'Michroma', logo: 'clubs/sa-cayenne.png' },
    { id: 'c-chads', slug: 'chads-breakfast', name: "Chad's Sunday Breakfast Club", short_name: "Chad's Breakfast Club", accent: '#f26a1b', heading_font: 'Russo One', logo: 'clubs/chads-breakfast.png' },
    { id: 'c-wlf', slug: 'team-wlf', name: 'Team WLF', short_name: 'Team WLF', accent: '#d7263d', heading_font: 'Russo One', logo: 'clubs/team-wlf.png' },
    { id: 'c-archive', slug: 'archive-drivers', name: 'The Archive Drivers Club', short_name: 'Archive Drivers Club', accent: '#F9BA00', heading_font: 'Archivo Black', logo: 'clubs/archive-drivers.png' }
  ];
  const CLUB = CLUBS.find(c => c.slug === SLUG) || CLUBS[0];
  const days = n => new Date(Date.now() + n * 864e5).toISOString();
  const at = (n, h, m = 0) => { const d = new Date(Date.now() + n * 864e5); d.setHours(h, m, 0, 0); return d.toISOString(); };

  const data = {
    me: { id: ME, display_name: 'You (demo)', role: 'member' },
    cars: [{ id: 'car-1', owner_id: ME, make: 'Porsche', model: '911 Carrera S', variant: '997.2', model_year: 2011, nickname: null, photo_path: null },
           { id: 'car-2', owner_id: ME, make: 'Volvo', model: 'V60 Cross Country', variant: 'Gen 2', model_year: 2020, nickname: 'The family wagon', photo_path: null }],
    crewCars: [
      { id: 'cc1', make: 'Porsche', model: '911 GT3', variant: '991.2', model_year: 2018, nickname: null, photo_path: null, owner: { display_name: 'Pieter' } },
      { id: 'cc2', make: 'BMW', model: 'M4', variant: 'G82 Competition', model_year: 2022, nickname: null, photo_path: null, owner: { display_name: 'Marco' } },
      { id: 'cc3', make: 'Ford', model: 'Mustang GT', variant: 'S550', model_year: 2018, nickname: 'Sally', photo_path: null, owner: { display_name: 'Ryan' } },
      { id: 'cc4', make: 'Toyota', model: 'GR Supra', variant: 'A90 3.0', model_year: 2021, nickname: null, photo_path: null, owner: { display_name: 'Sam' } },
      { id: 'cc5', make: 'Audi', model: 'R8', variant: 'Gen 2', model_year: 2019, nickname: null, photo_path: null, owner: { display_name: 'Anton' } },
      { id: 'cc6', make: 'Porsche', model: 'Cayenne', variant: '958.1 S Diesel', model_year: 2014, nickname: null, photo_path: null, owner: { display_name: 'Low' } }
    ],
    tracks: [{ id: 'tk-kil', name: 'Killarney International Raceway', region: 'Cape Town, Western Cape', length_m: 3267, direction: 'clockwise', lat: -33.82333, lng: 18.52778, radius_m: 1200, min_lap_ms: 50000, sf_a_lat: null, refs: [{ label: 'Outright record', ms: 68100, car: 'Lotus 72 (Formula One)', who: 'Ian Scheckter, 1974', src: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Killarney_Motor_Racing_Complex' },
        { label: 'SupaCup race record', ms: 78326, car: 'VW Polo VI race car', who: 'Bradley Liebenberg, 2023', src: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Killarney_Motor_Racing_Complex' },
        { label: 'Road car test', ms: 77900, car: 'McLaren 650S', who: '', src: 'FastestLaps', url: 'https://fastestlaps.com/tracks/killarney' },
        { label: 'Road car test', ms: 82660, car: 'Audi R8 4.2 FSI (1st gen)', who: '', src: 'FastestLaps', url: 'https://fastestlaps.com/tracks/killarney' }] },
      { id: 'tk-kya', name: 'Kyalami Grand Prix Circuit', region: 'Midrand, Gauteng', length_m: 4522, direction: 'anticlockwise', lat: -25.99806, lng: 28.06889, radius_m: 1400, min_lap_ms: 75000, sf_a_lat: null },
      { id: 'tk-red', name: 'Red Star Raceway', region: 'Delmas, Mpumalanga', length_m: 4000, direction: 'clockwise', lat: -26.0757, lng: 28.7559, radius_m: 1500, min_lap_ms: 75000, sf_a_lat: null },
      { id: 'tk-zwa', name: 'Zwartkops Raceway', region: 'Centurion, Gauteng', length_m: 2400, direction: 'clockwise', lat: -25.810111, lng: 28.109694, radius_m: 1000, min_lap_ms: 45000, sf_a_lat: null }],
    laps: [96410, 93870, 92650, 93120, 94880].map((ms, i) => ({ track_id: 'tk-kil', lap_ms: ms, recorded_at: new Date(Date.parse(days(-10)) + i * 100000).toISOString(), car_id: 'car-1', drive_id: null }))
      .concat([95120, 94300, 94010].map((ms, i) => ({ track_id: 'tk-kil', lap_ms: ms, recorded_at: new Date(Date.parse(days(-40)) + i * 100000).toISOString(), car_id: 'car-1', drive_id: null }))),
    trackBoard: [['Pieter', '911 GT3'], ['You (demo)', '911 Carrera S', true], ['Marco', 'BMW M4'], ['Ryan', 'Sally']],
    routes: [
      { id: 'r1', club_id: null, name: 'Clarence Drive to Kleinmond', region: 'Western Cape · Overberg coast', time_text: 'Morning', summary: "The coastal road from Gordon's Bay along the cliffs of False Bay, then on through Pringle Bay and Betty's Bay to breakfast in Kleinmond.",
        stops: [{ name: "Gordon's Bay beachfront", note: 'Meet', lat: -34.166, lng: 18.859 }, { name: 'Clarence Drive (R44)', note: "Timed pass, Gordon's Bay → Rooi-Els" }, { name: 'Kogel Bay', note: 'Photo stop', lat: -34.2427, lng: 18.8517 }, { name: 'Rooi-Els', lat: -34.2994, lng: 18.8186 }, { name: 'Pringle Bay', lat: -34.346, lng: 18.827 }, { name: "Betty's Bay", lat: -34.36, lng: 18.92 }, { name: 'Kleinmond', note: 'Breakfast', lat: -34.3389, lng: 19.0285 }],
        route_url: 'https://www.google.com/maps/dir/?api=1&origin=Gordon%27s+Bay&destination=Kleinmond&waypoints=Rooi-Els%7CPringle+Bay%7CBetty%27s+Bay', tips: 'Go early on a weekend: the road fills up with cyclists and sightseers from mid-morning.', segment_ids: ['s3'] },
      { id: 'r2', club_id: null, name: 'Slanghoek Valley loop', region: 'Western Cape · Breedekloof', time_text: 'Half a day', summary: 'Over Du Toitskloof Pass to Rawsonville, up the quiet Slanghoek Valley between the mountains and vineyards, then home over Bainskloof Pass.',
        stops: [{ name: 'Paarl', note: 'Meet' }, { name: 'Du Toitskloof Pass', note: 'Take the pass, not the tunnel' }, { name: 'Rawsonville' }, { name: 'Slanghoek Valley road', note: 'Breakfast or coffee in the valley' }, { name: 'Wolseley' }, { name: 'Bainskloof Pass', note: 'Timed pass, Wolseley → Wellington' }, { name: 'Wellington', note: 'Finish' }],
        route_url: 'https://www.google.com/maps/dir/?api=1&origin=Paarl&destination=Wellington&waypoints=Rawsonville%7CSlanghoek%7CWolseley', tips: 'Bainskloof is narrow with stone walls: keep it tidy.', segment_ids: ['s2'] },
      { id: 'r4', club_id: null, name: "Chapman's Peak, Misty Cliffs and Boyes Drive", region: 'Western Cape · Cape Peninsula', time_text: 'Half a day', summary: "Round the Peninsula: Chapman's Peak from Hout Bay, past Misty Cliffs to Scarborough, across to Simon's Town and Kalk Bay, then back up over Boyes Drive.",
        stops: [{ name: 'Hout Bay', note: 'Meet' }, { name: "Chapman's Peak Drive", note: 'Toll road' }, { name: 'Kommetjie' }, { name: 'Misty Cliffs' }, { name: 'Scarborough', note: 'Coffee stop' }, { name: "Simon's Town" }, { name: 'Kalk Bay' }, { name: 'Boyes Drive', note: 'Views over False Bay' }, { name: 'Muizenberg', note: 'Finish' }],
        route_url: 'https://www.google.com/maps/dir/?api=1&origin=Hout+Bay&destination=Muizenberg', tips: "Chapman's Peak is a toll road and closes for rockfalls: check its road status first.", segment_ids: [] },
      { id: 'r5', club_id: CLUB.id, name: 'Breedtsnek: gravel over the Magaliesberg', region: 'North West · Magaliesberg, about 1½ h from Joburg', area: 'Gauteng', route_type: 'gravel', time_text: 'Half a day',
        summary: 'A rough gravel climb over the Magaliesberg from Maanhaarrand to Buffelspoort, with big views from the top.',
        trail: { grade: 3, surface: ['gravel', 'rock'], stock_ok: true, tyres: 'About 1.4 bar on the pass; high suspension setting', permit: 'None, it\'s a public road' },
        stops: [{ name: 'Fourways', note: 'Meet', lat: -26.0185, lng: 28.006 }, { name: 'Maanhaarrand, foot of the pass', note: 'Air down', lat: -25.879648, lng: 27.447977 }, { name: 'Buffelspoort, north foot', note: 'Air up', lat: -25.830521, lng: 27.443051 }, { name: 'Hartbeespoort Dam', note: 'Lunch', lat: -25.745, lng: 27.889 }], segment_ids: [], sort: 10 }],

    perfRuns: [{ kind: '0-100', ms: 4910, car_id: 'car-1', recorded_at: days(-3) }, { kind: '0-100', ms: 5240, car_id: 'car-1', recorded_at: days(-17) },
      { kind: '100-200', ms: 11820, car_id: 'car-1', recorded_at: days(-17) }, { kind: '80-120', ms: 3640, car_id: 'car-1', recorded_at: days(-3) },
      { kind: '0-100', ms: 9120, car_id: 'car-2', recorded_at: days(-9) }],
    myDrives: [
      { id: 'md1', started_at: at(-3, 8, 10), ended_at: at(-3, 9, 25), distance_m: 48200, max_speed_kmh: 104.3, rating: 5, notes: 'Perfect morning, flat sea, almost no traffic on Clarence Drive.', car_id: 'car-1', group_drive_id: 'd-last', log_path: 'demo/clarence.json', peak_brake_g: 0.48, peak_accel_g: 0.31, peak_corner_g: 0.55 },
      { id: 'md2', started_at: at(-17, 7, 40), ended_at: at(-17, 9, 5), distance_m: 61700, max_speed_kmh: 98.1, rating: 4, notes: 'Bainskloof with Sam. Roadworks near the top.', car_id: 'car-1', group_drive_id: null, log_path: 'demo/clarence.json' },
      { id: 'md3', started_at: at(-31, 16, 20), ended_at: at(-31, 17, 0), distance_m: 22400, max_speed_kmh: 87.6, rating: 3, notes: null, car_id: 'car-1', group_drive_id: null, log_path: 'demo/clarence.json' }
    ],
    segments: [
      { id: 's1', name: 'Bainskloof Pass', direction: 'Wellington → Wolseley', region: 'Boland (R301/R303)', start_a_lat: 1, finish_a_lat: 1 },
      { id: 's2', name: 'Bainskloof Pass', direction: 'Wolseley → Wellington', region: 'Boland (R301/R303)', start_a_lat: null, finish_a_lat: null },
      { id: 's3', name: 'Clarence Drive', direction: "Gordon's Bay → Rooi-Els", region: 'Overberg coast (R44)', start_a_lat: 1, finish_a_lat: 1 },
      { id: 's4', name: 'Clarence Drive', direction: "Rooi-Els → Gordon's Bay", region: 'Overberg coast (R44)', start_a_lat: 1, finish_a_lat: 1 },
      { id: 's5', name: 'Du Toitskloof Pass', direction: 'Paarl → Rawsonville', region: 'Boland (old N1 pass)', start_a_lat: null, finish_a_lat: null },
      { id: 's6', name: 'Du Toitskloof Pass', direction: 'Rawsonville → Paarl', region: 'Boland (old N1 pass)', start_a_lat: null, finish_a_lat: null },
      { id: 's7', name: 'Franschhoek Pass', direction: 'Franschhoek → Villiersdorp', region: 'Franschhoek – Villiersdorp (R45)', start_a_lat: null, finish_a_lat: null },
      { id: 's8', name: 'Franschhoek Pass', direction: 'Villiersdorp → Franschhoek', region: 'Franschhoek – Villiersdorp (R45)', start_a_lat: null, finish_a_lat: null }
    ],
    bests: [
      { segment_id: 's3', elapsed_ms: 1102340, attempts: 3, car_model: '911 Carrera S', car_nickname: null },
      { segment_id: 's1', elapsed_ms: 791880, attempts: 1, car_model: '911 Carrera S', car_nickname: null }
    ],
    runs: {
      s3: [{ elapsed_ms: 1102340, recorded_at: days(-3), car_id: 'car-1' }, { elapsed_ms: 1131020, recorded_at: days(-17), car_id: 'car-1' }, { elapsed_ms: 1164500, recorded_at: days(-31), car_id: 'car-1' }],
      s1: [{ elapsed_ms: 791880, recorded_at: days(-17), car_id: 'car-1' }]
    },
    board: {
      s3: [['Pieter', '911 GT3'], ['Marco', 'BMW M4'], ['You (demo)', '911 Carrera S', true], ['Ryan', 'Mustang GT'], ['Sam', 'GR Supra']],
      s4: [['Marco', 'BMW M4'], ['Pieter', '911 GT3']],
      s1: [['Sam', 'GR Supra'], ['You (demo)', '911 Carrera S', true], ['Anton', 'Audi R8']]
    },
    drives: [
      ...(CLUB.slug === 'sa-cayenne' ? [{ id: 'd-trail', title: 'Farm 4x4 trail day', starts_at: at(17, 8), meet_point: 'Engen, Paarl', description: 'Easy farm tracks, lunch at the dam. Bring a recovery strap.',
        route_type: '4x4', trail: { grade: 2, surface: ['gravel', 'rock'], stock_ok: true, tyres: 'Drop to 1.8 bar at the gate', water: 'One shallow drift', permit: 'Day permit at the farm gate, R150 a car', bailouts: 'Back to the tar at the halfway gate', signal: 'patchy' },
        organiser: { display_name: 'Johan Greeff' }, group_drive_rsvps: [{ member_id: 'l', status: 'going', profiles: { display_name: 'Low' }, cars: { make: 'Porsche', model: 'Cayenne', nickname: null } }],
        group_drive_segments: [], group_drive_awards: [] }] : []),
      { id: 'd-next', title: 'Bainskloof breakfast run', starts_at: at(10, 7, 30), live_started_at: new Date(Date.now() - 40 * 6e4).toISOString(), meet_lat: -33.64, meet_lng: 19.01, meet_point: 'Engen, Wellington', description: 'Route: Wellington → Bainskloof Pass → Wolseley → breakfast at Ceres',
        route_url: 'https://www.google.com/maps/dir/Wellington/Wolseley/Ceres', organiser: { display_name: 'Low' },
        group_drive_rsvps: [{ member_id: 'p', status: 'going', profiles: { display_name: 'Pieter' }, cars: { make: 'Porsche', model: '911 GT3', nickname: null } }, { member_id: 'm', status: 'going', profiles: { display_name: 'Marco' }, cars: { make: 'BMW', model: 'M4', nickname: null } }, { member_id: 'l', status: 'going', profiles: { display_name: 'Low' }, cars: { make: 'Porsche', model: 'Cayenne', nickname: null } }, { member_id: 's', status: 'maybe', profiles: { display_name: 'Sam' }, cars: { make: 'Toyota', model: 'GR Supra', nickname: null } }],
        group_drive_segments: [{ position: 1, segments: { name: 'Bainskloof Pass', direction: 'Wellington → Wolseley' } }], group_drive_awards: [] },
      { id: 'd-last', title: 'Sunday run to Kleinmond', starts_at: at(-3, 8), meet_point: "Engen, Gordon's Bay", description: "Route: Gordon's Bay → Clarence Drive → Kleinmond",
        route_url: "https://www.google.com/maps/dir/Gordon's+Bay/Kleinmond", organiser: { display_name: 'Johan Greeff' },
        group_drive_rsvps: [{ member_id: ME, status: 'going', car_id: 'car-1', profiles: { display_name: 'You (demo)' }, cars: { make: 'Porsche', model: '911 Carrera S', nickname: null } }, { member_id: 'p', status: 'going', profiles: { display_name: 'Pieter' }, cars: { make: 'Porsche', model: '911 GT3', nickname: null } }, { member_id: 'm', status: 'going', profiles: { display_name: 'Marco' }, cars: { make: 'BMW', model: 'M4', nickname: null } }, { member_id: 'r', status: 'going', profiles: { display_name: 'Ryan' }, cars: { make: 'Ford', model: 'Mustang GT', nickname: 'Sally' } }],
        group_drive_segments: [{ position: 1, segments: { name: 'Clarence Drive', direction: "Gordon's Bay → Rooi-Els" } }],
        group_drive_awards: [
          { award: 'smoothest', winner_name: 'You (demo)', car: '911 Carrera S', note: 'Not a drop of coffee spilled' },
          { award: 'most_consistent', winner_name: 'Marco', car: 'BMW M4', note: null },
          { award: 'hardest_braking', winner_name: 'Pieter', car: '911 GT3', note: 'Kogel Bay hairpin, legendary' },
          { award: 'slowest', winner_name: 'Ryan', car: 'Mustang GT', note: 'Stopped for every photo' }
        ] }
    ]
  };

  /* the Cayenne club's demo: the same story, told with Cayennes */
  if (CLUB.slug === 'sa-cayenne') {
    let j = JSON.stringify(data);
    [['"make":"BMW","model":"M4","variant":"G82 Competition","model_year":2022', '"make":"Porsche","model":"Cayenne S","variant":"9YA","model_year":2019'],
     ['"make":"Ford","model":"Mustang GT","variant":"S550","model_year":2018', '"make":"Porsche","model":"Cayenne Diesel","variant":"958.1","model_year":2013'],
     ['"make":"Toyota","model":"GR Supra","variant":"A90 3.0","model_year":2021', '"make":"Porsche","model":"Cayenne Turbo S E-Hybrid","variant":"9YA","model_year":2021'],
     ['"make":"Audi","model":"R8","variant":"Gen 2","model_year":2019', '"make":"Porsche","model":"Cayenne Coupé","variant":"9YB","model_year":2020'],
     ['"model":"911 GT3","variant":"991.2","model_year":2018', '"model":"Cayenne Turbo","variant":"958.1","model_year":2012'],
     ['"model":"911 Carrera S","variant":"997.2","model_year":2011', '"model":"Cayenne S Diesel","variant":"958.1","model_year":2013'],
     ['"make":"BMW","model":"M4"', '"make":"Porsche","model":"Cayenne S"'], ['"make":"Ford","model":"Mustang GT"', '"make":"Porsche","model":"Cayenne Diesel"'],
     ['"make":"Toyota","model":"GR Supra"', '"make":"Porsche","model":"Cayenne Turbo S E-Hybrid"'],
     ['BMW M4', 'Cayenne S'], ['Mustang GT', 'Cayenne Diesel'], ['GR Supra', 'Cayenne Turbo S E-Hybrid'], ['Audi R8', 'Cayenne Coupé'],
     ['911 GT3', 'Cayenne Turbo'], ['911 Carrera S', 'Cayenne S Diesel'], ['"model":"Cayenne","variant":"958.1 S Diesel"', '"model":"Cayenne GTS","variant":"958.2"'], ['Low (Porsche Cayenne)', 'Low (Porsche Cayenne GTS)']
    ].forEach(([a, b]) => { j = j.split(a).join(b); });
    Object.assign(data, JSON.parse(j));
  }

  /* Chad's Sunday Breakfast Club: Sunday breakfast runs, Chad organising in his GT3 RS */
  if (CLUB.slug === 'chads-breakfast') {
    let j = JSON.stringify(data);
    [['"model":"911 GT3","variant":"991.2","model_year":2018', '"model":"911 GT3 RS","variant":"991.1","model_year":2016'],
     ['"model":"Cayenne","variant":"958.1 S Diesel","model_year":2014', '"model":"718 Cayman GT4","variant":"982","model_year":2020'],
     ['"make":"Porsche","model":"Cayenne"', '"make":"Porsche","model":"718 Cayman GT4"'],
     ['"Pieter"', '"Chad"'], ['"Low"', '"Dave"'], ['"Johan Greeff"', '"Chad"'], ['911 GT3"', '911 GT3 RS"'],
     ['Bainskloof breakfast run', 'Sunday breakfast: Bainskloof to Ceres'], ['Sunday run to Kleinmond', 'Sunday breakfast at Kleinmond'],
     ['Kogel Bay hairpin, legendary', 'Kogel Bay hairpin, then first in the coffee queue']
    ].forEach(([a, b]) => { j = j.split(a).join(b); });
    Object.assign(data, JSON.parse(j));
    /* breakfast runs are on Sundays: the next one this coming Sunday, the last one last Sunday */
    const sun = (k, h, m) => { const d = new Date(); d.setDate(d.getDate() + ((7 - d.getDay()) % 7 || 7) + 7 * k); d.setHours(h, m || 0, 0, 0); return d.toISOString(); };
    data.drives.forEach(d => { if (d.id === 'd-next') d.starts_at = sun(0, 7, 30); if (d.id === 'd-last') d.starts_at = sun(-1, 8); });
  }

  /* The Archive Drivers Club: their first run together, Group A to Gydo Pass on Sunday 13 December */
  if (CLUB.slug === 'archive-drivers') {
    const g = data.drives.find(d => d.id === 'd-next');
    if (g) Object.assign(g, { title: 'Group A breakfast run to Gydo Pass', starts_at: '2026-12-13T04:00:00Z', live_started_at: null,
      meet_point: 'The Archive, 5 Clare Street, Gardens', meet_lat: -33.9325, meet_lng: 18.411, organiser: { display_name: 'Richard' },
      description: 'One last proper drive before we wrap up the year.\n\n01/ The Archive, Gardens: meet 05:30-05:45, depart 06:00 sharp\n02/ Engen Wemmershoek, Paarl: meet 06:45, depart 07:00 sharp\n\nRoute: Slanghoek Road → Gydo Pass → breakfast at SIP café, Slagboom farm',
      route_url: 'https://maps.app.goo.gl/9ZgTfJpB84VprkXv6', group_drive_segments: [] });
    if (g && new URLSearchParams(location.search).has('live')) g.live_started_at = new Date(Date.now() - 40 * 6e4).toISOString();   /* ?demo&live: the run as if it's on now */
    let j = JSON.stringify(data);
    [['"Low"', '"Tiaan"'], ['Low (Porsche', 'Tiaan (Porsche']].forEach(([a, b]) => { j = j.split(a).join(b); });
    Object.assign(data, JSON.parse(j));
    data.liveCrew = [['Richard', '911 GT3', 0, 0], ['Pieter', '911 GT3', 1, 0], ['Tiaan', 'Cayenne', 2, 0], ['You (demo)', '911 Carrera S', 3, 0, true], ['Sam', 'GR Supra', 7, 190]];
  }

  /* Team WLF: iLamuna race weekends and a practice day, the team's race car shared in the Garage */
  if (CLUB.slug === 'team-wlf') {
    const rs = (n, s) => ({ member_id: n === 'You (demo)' ? ME : 'w-' + n, status: s, car_id: 'car-wlf', profiles: { display_name: n }, cars: { make: 'BMW', model: '325i', nickname: 'The Lemon' } });
    data.cars.push({ id: 'car-wlf', owner_id: 'w-Byron', make: 'BMW', model: '325i', variant: 'E36', model_year: 1994, nickname: 'The Lemon', photo_path: null, team_club_id: 'c-wlf' });
    const base = { organiser: { display_name: 'Johan Greeff' }, group_drive_segments: [], group_drive_awards: [], route_type: 'road', organiser_id: ME };
    data.drives.unshift(
      { ...base, id: 'r-24', title: '24 Hours of iLamuna, Red Star', event_type: 'race', race_hours: 24, date_tbc: true, track_id: 'tk-red', meet_point: 'Red Star Raceway',
        starts_at: '2027-10-30T12:00:00Z', description: 'iLamuna Endurance Series, 24-hour race. 2027 date not announced yet; the 2026 race was 30 October to 1 November.',
        group_drive_rsvps: [rs('You (demo)', 'going'), rs('Byron', 'going'), rs('Ian', 'going'), rs('Pieter', 'going')],
        stints: [['Byron', 120], ['Ian', 120], ['You (demo)', 120], ['Pieter', 120], ['Byron', 120], ['Ian', 120], ['You (demo)', 120], ['Pieter', 120], ['Byron', 120], ['Ian', 120], ['You (demo)', 120], ['Pieter', 120]].map(([name, min]) => ({ name, min })) },
      { ...base, id: 'r-prac', title: 'Practice at Red Star Raceway', event_type: 'practice', track_id: 'tk-red', meet_point: 'Red Star Raceway', starts_at: at(9, 8),
        description: 'Open track day. Shake-down for the new brake pads.', group_drive_rsvps: [rs('Byron', 'going'), rs('Ian', 'maybe')] },
      { ...base, id: 'r-9k', title: '9 Hours of iLamuna, Killarney', event_type: 'race', race_hours: 9, date_tbc: true, track_id: 'tk-kil', meet_point: 'Killarney International Raceway',
        starts_at: '2027-05-15T08:00:00Z', description: 'iLamuna Endurance Series, 9-hour race in Cape Town. 2027 date not announced yet. Trailer the Lemon down the week before.',
        group_drive_rsvps: [rs('You (demo)', 'going'), rs('Byron', 'going'), rs('Ian', 'maybe')], stints: [] });

    /* the crew and their own cars (the Lemon is the team's) */
    data.crewCars = [
      { id: 'cc1', make: 'Nissan', model: 'GT-R', variant: 'R35', model_year: 2017, nickname: null, photo_path: null, owner: { display_name: 'Ian' } },
      { id: 'cc2', make: 'Volkswagen', model: 'Golf GTI', variant: 'Mk7', model_year: 2018, nickname: null, photo_path: null, owner: { display_name: 'Byron' } },
      { id: 'cc3', make: 'BMW', model: 'M3', variant: 'E92', model_year: 2010, nickname: null, photo_path: null, owner: { display_name: 'Pieter' } },
      { id: 'cc4', make: 'Toyota', model: 'GR Yaris', variant: 'Circuit Pack', model_year: 2022, nickname: null, photo_path: null, owner: { display_name: 'Thabo' } },
      { id: 'cc5', make: 'Ford', model: 'Ranger Raptor', variant: '2nd gen', model_year: 2023, nickname: 'The tow car', photo_path: null, owner: { display_name: 'Kyle' } }
    ];
    const rv = (n, make, model, nick) => ({ member_id: n === 'You (demo)' ? ME : 'w-' + n, status: 'going', car_id: n === 'You (demo)' ? 'car-1' : null, profiles: { display_name: n }, cars: { make, model, nickname: nick || null } });
    data.drives = data.drives.filter(d => !['d-next', 'd-last', 'd-trail'].includes(d.id)).concat([
      { id: 'd-next', title: 'Cradle of Humankind breakfast run', starts_at: at(10, 7), live_started_at: new Date(Date.now() - 40 * 6e4).toISOString(), meet_lat: -26.0185, meet_lng: 28.006, meet_point: 'Fourways (Engen on William Nicol)',
        description: 'Out on the R563 through the Cradle to breakfast at Maropeng. Easy pace, back by 11.', route_url: 'https://www.google.com/maps/dir/Fourways/Sterkfontein+Caves/Maropeng', organiser: { display_name: 'Byron' },
        group_drive_rsvps: [rv('Ian', 'Nissan', 'GT-R'), rv('Byron', 'Volkswagen', 'Golf GTI'), rv('Thabo', 'Toyota', 'GR Yaris'), rv('You (demo)', 'Porsche', '911 Carrera S')], group_drive_segments: [], group_drive_awards: [], route_type: 'road' },
      { id: 'd-last', title: 'Black Horse via Hekpoort Pass', starts_at: at(-3, 8), meet_point: 'Fourways (Engen on William Nicol)', description: 'Route: Fourways → Cradle → Hekpoort Pass → Magaliesburg → lunch at Black Horse',
        route_url: 'https://www.google.com/maps/dir/Fourways/Maropeng/Hekpoort/Black+Horse+Magaliesburg', organiser: { display_name: 'Johan Greeff' }, route_type: 'road',
        group_drive_rsvps: [rv('You (demo)', 'Porsche', '911 Carrera S'), rv('Ian', 'Nissan', 'GT-R'), rv('Pieter', 'BMW', 'M3'), rv('Byron', 'Volkswagen', 'Golf GTI'), rv('Kyle', 'Ford', 'Ranger Raptor', 'The tow car')],
        group_drive_segments: [{ position: 1, segments: { name: 'Hekpoort Pass', direction: 'Krugersdorp → Hekpoort' } }],
        group_drive_awards: [
          { award: 'smoothest', winner_name: 'Pieter', car: 'BMW M3', note: 'Smooth as a 24-hour stint' },
          { award: 'most_consistent', winner_name: 'You (demo)', car: '911 Carrera S', note: null },
          { award: 'hardest_braking', winner_name: 'Ian', car: 'Nissan GT-R', note: 'The hairpin below the summit' },
          { award: 'slowest', winner_name: 'Kyle', car: 'Ranger Raptor', note: 'Towing practice, apparently' }] }]);

    /* the passes up north */
    data.segments = [
      { id: 'sh1', name: 'Hekpoort Pass', direction: 'Krugersdorp → Hekpoort', region: 'Magaliesberg (R563)', start_a_lat: 1, finish_a_lat: 1 },
      { id: 'sh2', name: 'Hekpoort Pass', direction: 'Hekpoort → Krugersdorp', region: 'Magaliesberg (R563)', start_a_lat: 1, finish_a_lat: 1 }];
    data.bests = [{ segment_id: 'sh1', elapsed_ms: 412300, attempts: 2, car_model: '911 Carrera S', car_nickname: null }];
    data.runs = { sh1: [{ elapsed_ms: 412300, recorded_at: days(-3), car_id: 'car-1' }, { elapsed_ms: 438900, recorded_at: days(-24), car_id: 'car-1' }] };
    data.board = { sh1: [['Ian', 'Nissan GT-R'], ['You (demo)', '911 Carrera S', true], ['Pieter', 'BMW M3'], ['Byron', 'Golf GTI']], sh2: [['Thabo', 'GR Yaris'], ['Ian', 'Nissan GT-R']] };

    /* the team's laps in the Lemon at Red Star, and the team leaderboard there */
    data.laps = [131420, 128870, 127640, 128110, 129930].map((ms, i) => ({ track_id: 'tk-red', lap_ms: ms, recorded_at: new Date(Date.parse(days(-12)) + i * 140000).toISOString(), car_id: 'car-wlf', drive_id: null }));
    data.boardTrack = 'tk-red'; data.trackBoard = [['Ian', 'The Lemon'], ['You (demo)', 'The Lemon', true], ['Byron', 'The Lemon'], ['Pieter', 'The Lemon']]; data.trackTimes = [126950, 127640, 128420, 130110];

    /* drives on the phone, round Joburg */
    data.myDrives = [
      { ...data.myDrives[0], notes: 'Hekpoort with the crew. Clear road over the top.', group_drive_id: 'd-last' },
      { ...data.myDrives[1], notes: 'Early run out to the Cradle on my own.' },
      { ...data.myDrives[2], notes: null }];
    data.liveCrew = [['Ian', 'GT-R', 0, 0], ['Byron', 'Golf GTI', 1, 0], ['Thabo', 'GR Yaris', 2, 0], ['You (demo)', '911 Carrera S', 3, 0, true], ['Pieter', 'M3', 7, 190]];
    data.suggestion = { name: 'Olifantsnek Pass', region: 'Hartbeespoort (R24)', from_place: 'Hartbeespoort', to_place: 'Rustenburg', length_m: 1800, notes: 'Short, but a good climb past the dam wall.' };

    /* the Joburg drives in the library first */
    data.routes = data.routes.filter(r => r.id !== 'r5');
    data.drives.sort((x, y) => x.starts_at.localeCompare(y.starts_at));
  }
  if (CLUB.slug !== 'sa-cayenne') data.routes = data.routes.filter(r => r.id !== 'r5');
  const JHB = [
      { id: 'rg1', club_id: null, name: 'Cradle of Humankind breakfast run', region: 'Gauteng · Cradle of Humankind', area: 'Gauteng', time_text: 'Morning', summary: 'Out of Fourways on the R563 through the Cradle, past Sterkfontein Caves to breakfast at Maropeng.',
        stops: [{ name: 'Fourways', note: 'Meet', lat: -26.0185, lng: 28.006 }, { name: 'Lanseria', lat: -25.938, lng: 27.926 }, { name: 'Sterkfontein Caves', lat: -26.016, lng: 27.734 }, { name: 'Maropeng', note: 'Breakfast', lat: -25.968, lng: 27.663 }],
        route_url: 'https://www.google.com/maps/dir/Fourways/Sterkfontein+Caves/Maropeng', tips: 'Go early on a Sunday: the R563 fills with cyclists by mid-morning.', segment_ids: [] },
      { id: 'rg2', club_id: null, name: 'Black Horse, Magaliesburg, over Hekpoort Pass', region: 'Gauteng · Magaliesberg', area: 'Gauteng', time_text: 'Half a day', summary: 'Through the Cradle and over Hekpoort Pass, then the R560 to lunch at Black Horse in Magaliesburg.',
        stops: [{ name: 'Fourways', note: 'Meet', lat: -26.0185, lng: 28.006 }, { name: 'Maropeng', lat: -25.968, lng: 27.663 }, { name: 'Hekpoort Pass', note: 'Timed, Krugersdorp → Hekpoort', lat: -25.947, lng: 27.668, via: [-25.8876, 27.611] }, { name: 'Black Horse, Magaliesburg', note: 'Lunch', lat: -25.9533, lng: 27.5372 }],
        route_url: 'https://www.google.com/maps/dir/Fourways/Maropeng/Hekpoort/Black+Horse+Magaliesburg', tips: 'Black Horse is open Friday to Sunday.', segment_ids: ['sh1'] }];
  data.routes = CLUB.slug === 'team-wlf' ? JHB.concat(data.routes) : data.routes.concat(JHB);
  if (CLUB.slug === 'sa-cayenne') {   /* the Cayenne club's gravel and 4x4 drives, and the GTS's runs */
    data.routes = [
      { id: 'r6', club_id: CLUB.id, name: 'Sani Pass to the roof of Africa', region: 'KwaZulu-Natal · Southern Drakensberg', area: 'KwaZulu-Natal', route_type: '4x4', time_text: 'Weekend trip',
        summary: 'The famous gravel and rock climb from KwaZulu-Natal up into Lesotho: about 9 km between the two border posts, with tight switchbacks below the summit at 2,876 m.',
        trail: { grade: 4, surface: ['gravel', 'rock'], permit: 'Passport for everyone; car papers and insurance may be asked for', water: 'Small stream crossings', signal: 'patchy' },
        stops: [{ name: 'Underberg', note: 'Fuel and meet', lat: -29.7911, lng: 29.4975 }, { name: 'Himeville', lat: -29.7444, lng: 29.5223 }, { name: 'South African border post', note: 'Passports out', lat: -29.6566, lng: 29.4583 }, { name: 'Sani Top, Lesotho border', note: 'Lodge at the top', lat: -29.588, lng: 29.288 }],
        route_url: 'https://www.google.com/maps/dir/Underberg/Himeville/Sani+Pass+Border+Post/Sani+Mountain+Lodge', tips: 'South African officials only let 4x4s up; a Cayenne has no low range, so go in the dry.', segment_ids: [], sort: 5 },
      { id: 'r7', club_id: CLUB.id, name: 'Swartberg Pass: Oudtshoorn to Prince Albert', region: 'Western Cape · Klein Karoo', area: 'Western Cape', route_type: 'gravel', time_text: 'Full day',
        summary: 'Thomas Bain’s 1888 gravel pass over the Swartberg, with hairpins held up by dry-stone walls.', trail: { grade: 1, surface: ['gravel'], stock_ok: true, tyres: 'Normal pressures', permit: 'None' },
        stops: [{ name: 'Oudtshoorn', note: 'Meet and fuel', lat: -33.5926, lng: 22.2006 }, { name: 'Swartberg Pass summit', lat: -33.3487, lng: 22.0577 }, { name: 'Prince Albert', note: 'Lunch', lat: -33.2238, lng: 22.0305 }],
        route_url: 'https://www.google.com/maps/dir/Oudtshoorn/Swartberg+Pass/Prince+Albert', segment_ids: [], sort: 6 }].concat(data.routes);
    data.cars = data.cars.filter(c => c.id === 'car-1').map(c => ({ ...c, photo_path: 'demo/cayenne-s-diesel.jpg' }));   /* Johan's own Cayenne (his photo) */
    data.perfRuns = [{ kind: '0-100', ms: 5620, car_id: 'car-1', recorded_at: days(-3) }, { kind: '0-100', ms: 5840, car_id: 'car-1', recorded_at: days(-17) }, { kind: '80-120', ms: 4280, car_id: 'car-1', recorded_at: days(-3) }];
  }
  /* your 911's runs (every demo where the sample car is the 911): the latest launch beats Porsche's 4.7 s */
  if ((data.cars || []).some(c => c.id === 'car-1' && /911 Carrera S/.test(c.model)))
    data.perfRuns = [{ kind: '0-100', ms: 4620, car_id: 'car-1', recorded_at: days(-3) }, { kind: '0-100', ms: 4910, car_id: 'car-1', recorded_at: days(-17) },
      { kind: '100-200', ms: 11640, car_id: 'car-1', recorded_at: days(-3) }, { kind: '80-120', ms: 3480, car_id: 'car-1', recorded_at: days(-3) }];

  /* a rough sample route: Gordon's Bay along Clarence Drive to Kleinmond (Team WLF: Fourways out through the Cradle) */
  const ARCHIVE_TRACK = [[-33.369,19.310],[-33.352,19.312],[-33.336,19.316],[-33.320,19.320],[-33.305,19.323],[-33.290,19.325],[-33.278,19.327],[-33.266,19.326],[-33.256,19.330],[-33.247,19.327],[-33.240,19.333],[-33.234,19.331],[-33.226,19.329],[-33.218,19.326]];   /* rough: Ceres up the R303 over Gydo Pass, hand-placed */
  const TRACK = CLUB.slug === 'archive-drivers' ? ARCHIVE_TRACK : CLUB.slug === 'team-wlf' ? [[-26.0185,28.006],[-26.008,27.985],[-25.996,27.968],[-25.984,27.952],[-25.97,27.94],[-25.955,27.931],[-25.94,27.92],[-25.948,27.9],[-25.958,27.878],[-25.97,27.855],[-25.982,27.83],[-25.994,27.806],[-26.004,27.782],[-26.012,27.758],[-26.016,27.734],[-26.008,27.715],[-25.996,27.698],[-25.985,27.683],[-25.975,27.672],[-25.968,27.663]] : [[-34.158,18.866],[-34.168,18.861],[-34.181,18.852],[-34.195,18.842],[-34.208,18.836],[-34.222,18.829],[-34.238,18.823],[-34.252,18.822],[-34.266,18.818],[-34.281,18.815],[-34.298,18.817],[-34.312,18.826],[-34.328,18.835],[-34.343,18.852],[-34.352,18.880],[-34.358,18.910],[-34.356,18.945],[-34.350,18.980],[-34.342,19.010],[-34.338,19.030]];
  let toastT;
  function toast(msg) {
    let t = document.getElementById('demo-toast');
    if (!t) { t = document.createElement('div'); t.id = 'demo-toast'; t.setAttribute('role', 'status');
      t.style.cssText = 'position:fixed;left:50%;top:84px;transform:translateX(-50%);z-index:20;background:#f4f1ec;color:#0b0b0b;font:600 14px Archivo,sans-serif;padding:10px 16px;border-radius:999px;max-width:90vw;text-align:center';
      document.body.appendChild(t); }
    t.textContent = msg; t.style.display = 'block'; clearTimeout(toastT); toastT = setTimeout(() => t.style.display = 'none', 2600);
  }

  function answer(st) {
    if (st.op !== 'select') {
      const row = st.payload;
      if (st.table === 'pass_suggestions' && st.op === 'insert') { toast('Demo: suggestion not sent'); return { data: null, error: null }; }
      if (st.table === 'cars' && st.op === 'insert') { const c = { id: 'car-' + Date.now(), owner_id: ME, photo_path: null, ...row }; data.cars.push(c); toast('Demo: your car shows here, nothing is saved'); return { data: st.single ? c : [c], error: null }; }
      if (st.table === 'cars' && st.op === 'update') { const c = data.cars.find(c => c.id === st.filters.id); if (c) Object.assign(c, row); toast('Demo: your figures show here, nothing is saved'); return { data: null, error: null }; }
      if (st.table === 'group_drives' && st.op === 'update') { const g = data.drives.find(d => d.id === st.filters.id); if (g) Object.assign(g, row); toast('Demo: shown here, nothing is saved'); return { data: null, error: null }; }
      if (st.table === 'cars' && st.op === 'delete') { data.cars = data.cars.filter(c => c.id !== st.filters.id); return { data: null, error: null }; }
      if (st.table === 'group_drive_rsvps') {
        const g = data.drives.find(d => d.id === row.group_drive_id);
        if (g) { const c = data.cars.find(c => c.id === row.car_id); g.group_drive_rsvps = g.group_drive_rsvps.filter(r => r.member_id !== ME); g.group_drive_rsvps.push({ member_id: ME, status: row.status, car_id: row.car_id, profiles: { display_name: 'You (demo)' }, cars: c || null }); }
        toast({ going: 'You’re in. In the real app the crew sees it straight away.', maybe: 'Marked as maybe', not_going: 'Marked as can’t make it' }[row.status] || 'Saved');
        return { data: null, error: null };
      }
      toast('Demo: nothing is saved'); return { data: st.single ? { id: 'demo-' + Date.now() } : [], error: null };
    }
    switch (st.table) {
      case 'profiles': return { data: st.single ? data.me : [data.me], error: null };
      case 'clubs': { const k = st.filters.slug || ('subdomain' in st.filters ? ({ cayenne: 'sa-cayenne', motley: 'motley-crew', chads: 'chads-breakfast', wlf: 'team-wlf', archive: 'archive-drivers' }[st.filters.subdomain] || '-') : null);
        const c = k ? (CLUBS.find(x => x.slug === k) || null) : CLUBS; return { data: st.single ? c : (Array.isArray(c) ? c : [c]), error: null }; }
      case 'club_members': return st.filters.user_id ? { data: [{ club_id: CLUB.id, role: 'member', clubs: CLUB }], error: null }
        : { data: data.crewCars.map((c, i) => ({ user_id: 'u' + i })), error: null };
      case 'cars': return { data: st.neq ? data.crewCars : data.cars, error: null };
      case 'tracks': return st.filters.id ? { data: data.tracks.find(t => t.id === st.filters.id) || null, error: null } : { data: data.tracks, error: null };
      case 'lap_times': return { data: data.laps.filter(l => !st.filters.track_id || l.track_id === st.filters.track_id), error: null };
      case 'routes': return { data: data.routes, error: null };
      case 'performance_runs': return { data: data.perfRuns.filter(r => !st.filters.drive_id), error: null };
      case 'segments': return { data: data.segments, error: null };
      case 'pass_suggestions': { const tr = TRACK.slice(10, 70), sa = tr[0], fi = tr[tr.length - 1];
        return { data: [{ id: 'ps1', club_id: CLUB.id, member_id: ME, segment_id: null, name: 'Franschhoek Pass', region: 'Franschhoek (R45)', from_place: 'Franschhoek', to_place: 'Villiersdorp',
          both_ways: true, length_m: 16800, status: 'pending', created_at: new Date(Date.now() - 2*864e5).toISOString(), notes: 'Lovely on a weekday morning, busy on Sundays.', ...(data.suggestion || {}),
          start_a_lat: sa[0] + 0.0003, start_a_lng: sa[1] - 0.0003, start_b_lat: sa[0] - 0.0003, start_b_lng: sa[1] + 0.0003,
          finish_a_lat: fi[0] + 0.0003, finish_a_lng: fi[1] - 0.0003, finish_b_lat: fi[0] - 0.0003, finish_b_lng: fi[1] + 0.0003,
          track: tr, profiles: { display_name: 'Low' }, segments: null }], error: null }; }
      case 'my_segment_bests': return { data: data.bests, error: null };
      case 'segment_efforts': return { data: data.runs[st.filters.segment_id] || [], error: null };
      case 'group_drives': return st.single && st.filters.id ? { data: data.drives.find(g => g.id === st.filters.id) || null, error: null }
        : { data: st.inn && st.inn[0] === 'event_type' ? data.drives.filter(g => st.inn[1].includes(g.event_type || 'drive')).sort((a, b) => a.starts_at.localeCompare(b.starts_at)) : data.drives, error: null };
      case 'drives': { const rows = data.myDrives.map(x => ({ ...x, group_drives: x.group_drive_id ? { title: data.drives.find(g => g.id === x.group_drive_id)?.title } : null }));
        return st.filters.id ? { data: rows.find(x => x.id === st.filters.id) || null, error: null } : { data: rows, error: null }; }
      default: return { data: [], error: null };
    }
  }
  function from(table) {
    const st = { table, op: 'select', filters: {}, single: false, payload: null };
    const b = {
      select() { return b; }, gte() { return b; }, lte() { return b; }, neq(k, v) { st.neq = [k, v]; return b; }, in(k, v) { st.inn = [k, v]; return b; }, order() { return b; }, or() { return b; }, limit() { return b; },
      eq(k, v) { st.filters[k] = v; return b; },
      single() { st.single = true; return b; }, maybeSingle() { st.single = true; return b; },
      insert(p) { st.op = 'insert'; st.payload = Array.isArray(p) ? p[0] : p; return b; },
      upsert(p) { st.op = 'upsert'; st.payload = Array.isArray(p) ? p[0] : p; return b; },
      update(p) { st.op = 'update'; st.payload = p; return b; },
      delete() { st.op = 'delete'; return b; },
      then(ok, bad) { return Promise.resolve(answer(st)).then(ok, bad); }
    };
    return b;
  }
  function client() {
    const session = { user: { id: ME, email: 'demo@motleycrew' } };
    return {
      from,
      rpc(name, args) {
        if (name === 'live_positions') {   /* the crew moving along a sample route */
          const k = Date.now() / 6000, pt = i => { const x = (k + i * 1.3) % (TRACK.length - 1), j = Math.floor(x), f = x - j; return [TRACK[j][0] + (TRACK[j + 1][0] - TRACK[j][0]) * f, TRACK[j][1] + (TRACK[j + 1][1] - TRACK[j][1]) * f]; };
          const crew = data.liveCrew || [['Pieter', '911 GT3', 0, 0], ['Marco', 'M4', 1, 0], ['Low', 'Cayenne', 2, 0], ['You (demo)', '911 Carrera S', 3, 0, true], ['Sam', 'GR Supra', 7, 190]];
          const now = new Date();
          return Promise.resolve({ data: { live: true, now: now.toISOString(), riders: crew.map(([n, car, i, lag, me]) => { const [lat, lng] = pt(i); return { user_id: 'lv' + i, name: n, car, lat, lng, at: new Date(now - lag * 1000 - 2000).toISOString(), is_me: !!me, speed_kmh: null }; }) }, error: null });
        }
        if (name.startsWith('live_')) return Promise.resolve({ data: true, error: null });
        if (name === 'club_track_leaderboard') return Promise.resolve({ data: args.p_track === (data.boardTrack || 'tk-kil') ? data.trackBoard.map(([n, car, me], i) => ({ pos: i + 1, member_id: me ? ME : 'x' + i, display_name: n, car, is_me: !!me, lap_ms: (data.trackTimes || [89870, 92650, 93410, 97220])[i] })) : [], error: null });
        const rows = (data.board[args.p_segment] || []).map(([n, car, me], i) => ({ pos: i + 1, member_id: me ? ME : 'x' + i, display_name: n, car, is_me: !!me, elapsed_ms: me ? (data.bests.find(b => b.segment_id === args.p_segment)?.elapsed_ms ?? null) : null }));
        return Promise.resolve({ data: rows, error: null });
      },
      auth: {
        getSession: () => Promise.resolve({ data: { session } }),
        onAuthStateChange(cb) { setTimeout(() => cb('INITIAL_SESSION', session), 0); return { data: { subscription: { unsubscribe() {} } } }; },
        signOut() { location.href = REAL; return Promise.resolve({}); },
        signUp: () => Promise.resolve({ data: {}, error: null }), signInWithPassword: () => Promise.resolve({ error: null })
      },
      storage: { from: () => ({
        upload: () => { toast('Demo: photos aren’t uploaded'); return Promise.resolve({ data: {}, error: null }); },
        createSignedUrls: paths => Promise.resolve({ data: (paths || []).filter(x => x.startsWith('demo/')).map(x => ({ path: x, signedUrl: 'demo-cars/' + x.slice(5) })), error: null }),   /* demo car photos live in demo-cars/ */ remove: () => Promise.resolve({ data: [], error: null }),
        download: () => Promise.resolve({ data: new Blob([JSON.stringify({ points: TRACK.map(([lat, lng], i) => ({ lat, lng, acc: 8, alt: [20,40,90,150,120,60,30,80,140,110,50,20,10,60,130,200,260,210,150,120][i], spd: [30,55,80,95,70,60,85,110,125,100,75,50,40,65,90,115,130,105,70,35][i] })) })]), error: null }) }) },
      functions: { invoke: (n, o) => Promise.resolve({ data: { url: o?.body?.url }, error: null }) }
    };
  }

  /* ---------- the guided tour ---------- */
  const STEPS = [
    { hash: 'garage', title: 'Welcome to the club app', text: 'This is a demo with sample data, so tap around freely: nothing is saved. Follow the steps here, then join for real at the end.' },
    { hash: 'garage', title: '1. Add your car', text: 'This is the club garage: your cars at the top, the whole crew’s below. Tap Add a car and pick the make, model and generation, with a photo.' },
    { hash: 'drives', title: '2. Say if you’re in', text: 'Every club drive is posted here and shared to WhatsApp. Tap I’m in, Maybe or Can’t make it, and open the route in Google Maps.' },
    { hash: 'record', title: '3. Record any drive', text: 'Out on your own or with the crew: phone in a mount, screen on, tap Start recording. Your G-meter runs on top, and every drive lands in My drives with its route on a map. Only you and the club admins see them.' },
    { hash: 'routes', title: '4. Good drives and passes', text: 'A library of the best drives, with the stops and the timed passes on the way. Open one in Google Maps and go. Tap Passes for your best times: the crew sees positions only.' },
    { hash: 'drive-d-last', title: '5. The awards', text: 'After each drive the awards are announced: smoothest, most consistent, hardest braking and a few more. Scroll down to see last Sunday’s.' },
    { hash: null, title: 'Ready? Join the club', text: 'Sign up with your name and email. A club admin approves you, then you add your car.', join: true }
  ];
  function tour(club) {
    if (club) STEPS[0].title = 'Welcome to the ' + club.short_name + ' app';
    if (club?.slug === 'team-wlf') {   /* a race team: the race weekends and the team car come first */
      STEPS[1] = { hash: 'garage', title: '1. Your car and the team car', find: 'Team cars', text: 'Your own cars at the top, then the team car everyone shares: the Lemon. Anyone in the team can enter it in a race or practice day. The crew’s own cars are below.' };
      STEPS.splice(2, 0, { hash: 'tracks', title: '2. Race weekends and practice', text: 'The next iLamuna races with the stint plan (who drives when, and who’s in the car now), and practice days anyone can put on. Tap a circuit for the team’s lap leaderboard.' });
      STEPS[3] = { ...STEPS[3], find: 'Cradle of Humankind breakfast run', title: '3. Club drives', text: 'Between races: breakfast runs and drives out to the Magaliesberg. Say if you’re in, open the route in Google Maps, and follow the crew on the live map on the day.' };
      STEPS[4] = { ...STEPS[4], title: '4. Record any drive', text: 'Phone in a mount, tap Start recording. Your G-meter runs on top and the drive lands in My drives with its route. For the road, not the race car.' };
      STEPS[5] = { ...STEPS[5], title: '5. Good drives and passes', text: 'The Cradle, Black Horse over Hekpoort Pass and more, with a Gauteng / Western Cape switch. Tap Passes for Hekpoort times: the crew sees positions only.' };
      STEPS[6] = { ...STEPS[6], title: '6. The awards', text: 'After each drive the awards go out: smoothest, most consistent, hardest braking and Tail-end Charlie. Scroll down to see the Hekpoort run’s.' };
    }
    let i = 0;
    const css = document.createElement('style');
    css.textContent = `body{padding-bottom:calc(250px + env(safe-area-inset-bottom))!important}
      #tour{position:fixed;left:0;right:0;bottom:calc(64px + env(safe-area-inset-bottom));z-index:7;padding:0 max(3vw,10px) 10px}
      #tour .tc{max-width:720px;margin:0 auto;background:#f4f1ec;color:#0b0b0b;border-radius:16px;padding:14px 16px;border:3px solid var(--red)}
      #tour h3{font:400 calc(20px * var(--hsize,1))/1.15 var(--hfont,Rye),Georgia,serif;margin:0 0 6px;color:#222}
      #tour p{margin:0 0 10px;font-size:15px;line-height:1.45}
      #tour .tr{display:flex;gap:8px;align-items:center}
      #tour .dots{margin-right:auto;font-size:13px;color:#555}
      #tour button{min-height:44px}
      #tour .back{background:transparent;color:#0b0b0b;border:1px solid #999}
      #tour a.join{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:10px 18px;border-radius:999px;background:var(--red);color:#fff;font:600 16px Archivo,sans-serif;text-decoration:none}
      .demo-flag{position:fixed;top:calc(8px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:8;background:var(--red);color:#fff;font:600 11px Archivo,sans-serif;padding:3px 10px;border-radius:999px;pointer-events:none}`;
    document.head.appendChild(css);
    const flag = document.createElement('div'); flag.className = 'demo-flag'; flag.textContent = 'Demo · sample data'; document.body.appendChild(flag);
    const box = document.createElement('div'); box.id = 'tour'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box);
    const show = () => {
      const s = STEPS[i];
      box.innerHTML = `<div class="tc"><h3>${s.title}</h3><p>${s.text}</p><div class="tr"><span class="dots">Step ${i + 1} of ${STEPS.length}</span>
        ${i ? '<button class="sm back" id="tb">Back</button>' : ''}
        ${s.join ? `<a class="join" href="${REAL}">Join the club</a>` : '<button class="sm" id="tn">Next</button>'}
        ${i ? '' : '<button class="sm back" id="tx">Hide</button>'}</div></div>`;
      const n = document.getElementById('tn'), b = document.getElementById('tb'), x = document.getElementById('tx');
      if (n) n.onclick = () => { i++; go(); };
      if (b) b.onclick = () => { i--; go(); };
      if (x) x.onclick = () => { box.remove(); document.body.style.setProperty('padding-bottom', '', 'important'); css.textContent = css.textContent.replace(/body\{[^}]*\}/, ''); };
    };
    const go = () => { const h = STEPS[i].hash, f = STEPS[i].find; if (h && location.hash.slice(1) !== h) location.hash = h; show();
      if (f) setTimeout(() => { const el = [...document.querySelectorAll('h2,h3')].find(x => x.textContent.trim() === f); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 110, behavior: 'smooth' }); }, 500);
      if (h === 'drive-d-last') setTimeout(() => document.getElementById('drive-d-last')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 400); };
    go();
  }
  return { client, tour };
})();
