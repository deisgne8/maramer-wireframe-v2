const capabilities = [
  ['Superstructure', 'Multistory buildings, housing compounds, commercial complexes, sports stadiums, steel structures, warehouses, hotels and hospitals.', 'superstructure'],
  ['Infrastructure', 'Earthworks, soil improvement, underground utilities, pump and lift stations, electrical substations and transmission lines.', 'infrastructure'],
  ['Landscape & Green Maramer', 'Football pitches, irrigation, plant supply, Saudi native plants, nurseries and landscape maintenance.', 'green-maramer'],
  ['Industrial Projects', 'Pre-engineered buildings, plant erection and heavy steel fabrication.', 'industrial'],
  ['Modular & Prefab', 'Light-gauge steel solutions, prefabricated offices and camps.', 'modular-prefab']
];

const projects = [
  {name:'NEOM Base Economy Assets - Shigri', sector:'Superstructure', location:'Shigri, Saudi Arabia', year:'May 2023 - Jan 2024', status:'Completed'},
  {name:'NEOM Base Economy Assets - Duba', sector:'Superstructure', location:'Duba, Saudi Arabia', year:'May 2023 - Jan 2024', status:'Completed'},
  {name:'NEOM Base Economy Assets - Haql', sector:'Superstructure', location:'Haql, Saudi Arabia', year:'May 2023 - Jan 2024', status:'Completed'},
  {name:'Maraken Tower', sector:'Superstructure', location:'Riyadh, Saudi Arabia', year:'Nov 2025 - Sep 2027', status:'In progress'},
  {name:'Gymnasium Buildings - Elite Sports Center', sector:'Sports facilities', location:'Riyadh, Saudi Arabia', year:'Mar 2025 - Jan 2026', status:'In progress'},
  {name:'Dammam Museum', sector:'Superstructure', location:'Dammam, Saudi Arabia', year:'Apr 2024 - Oct 2025', status:'Completed'},
  {name:'Al-Shabab Club', sector:'Sports facilities', location:'Riyadh, Saudi Arabia', year:'Sep 2021 - Jul 2023', status:'Completed'},
  {name:'Al-Ettifaq Club', sector:'Sports facilities', location:'Khobar, Saudi Arabia', year:'Sep 2021 - Sep 2023', status:'Completed'},
  {name:'King Fahad Stadium - Bulk Excavation', sector:'Infrastructure', location:'Riyadh, Saudi Arabia', year:'Nov 2024 - Jun 2025', status:'Completed'},
  {name:'Water Quality Improvement Project', sector:'Infrastructure', location:'Qatif, Saudi Arabia', year:'May 2023 - Sep 2025', status:'Completed'},
  {name:'Potable Water Networks at Ajaweed', sector:'Infrastructure', location:'Jeddah, Saudi Arabia', year:'Apr 2022 - Apr 2024', status:'Completed'},
  {name:'Riyadh Roads Entrances Landscape Construction', sector:'Landscape', location:'Riyadh, Saudi Arabia', year:'Aug 2023 - Dec 2025', status:'Completed'},
  {name:'TSE Network - Green Riyadh Program Group 17', sector:'Infrastructure', location:'Riyadh, Saudi Arabia', year:'Apr 2024 - Dec 2025', status:'Completed'},
  {name:'Sewage Networks in Al-Kharj Governorate', sector:'Infrastructure', location:'Al-Kharj, Saudi Arabia', year:'Company profile 2026', status:'In progress'},
  {name:'TSE Pumping Facilities - Al-Urubah Park', sector:'Infrastructure', location:'Riyadh, Saudi Arabia', year:'Company profile 2026', status:'In progress'},
  {name:'TSE Pumping Facilities - King Abdulaziz Park', sector:'Infrastructure', location:'Riyadh, Saudi Arabia', year:'Company profile 2026', status:'In progress'}
];

const newsItems = [
  {type:'Project update', date:'18 August 2026', title:'Maramer reaches a new delivery milestone on a major infrastructure programme'},
  {type:'People', date:'06 July 2026', title:'Graduate engineering intake opens across Riyadh and the Eastern Province'},
  {type:'Sustainability', date:'22 June 2026', title:'Green Maramer expands its native plant nursery programme'},
  {type:'Company news', date:'14 May 2026', title:'Maramer renews its commitment to quality, safety and environmental performance'},
  {type:'Project award', date:'28 April 2026', title:'New multidisciplinary contract awarded in Riyadh'},
  {type:'Community', date:'09 March 2026', title:'Site teams support a local environmental awareness initiative'}
];

const jobs = [
  {title:'Senior Project Manager', team:'Operations', location:'Riyadh', type:'Full time'},
  {title:'Civil Site Engineer', team:'Engineering', location:'Dammam', type:'Full time'},
  {title:'HSE Officer', team:'Health & Safety', location:'Tabuk', type:'Full time'},
  {title:'Landscape Supervisor', team:'Green Maramer', location:'Riyadh', type:'Full time'},
  {title:'Quantity Surveyor', team:'Commercial', location:'Jeddah', type:'Full time'}
];

const sectionHead = (eyebrow, title, body = '') => `
  <div class="section-head">
    <div><span class="eyebrow">${eyebrow}</span><h2>${title}</h2></div>
    ${body ? `<p>${body}</p>` : ''}
  </div>`;

const media = (label = 'Image / video placeholder') => `<div class="media-placeholder"><span>${label}</span></div>`;
const breadcrumb = (current) => `<div class="breadcrumb">Home / ${current}</div>`;
const pageHero = (current, title, body) => `<section class="page-hero">${breadcrumb(current)}<h1>${title}</h1><p>${body}</p></section>`;
const cta = () => `<section class="section cta-band"><div><h2>Start a conversation about your next project.</h2><p>Route commercial enquiries to the appropriate Maramer team.</p></div><button class="button" data-page="contact">Request a quote</button></section>`;
const clientStrip = () => `<section class="section compact">${sectionHead('Trusted relationships','Major clients','Selected organizations shown in the Maramer Company Profile 2026.')}<div class="logo-strip">${['NEOM','Ministry of Defense','Royal Commission for Riyadh City','Diriyah Company','National Water Company','Ministry of Sport'].map(x=>`<div class="logo-chip">${x}</div>`).join('')}</div><p class="source-note">Client names: Maramer Company Profile 2026, page 9. Use of client logos remains subject to approval.</p></section>`;
const deliveryProcess = () => `<section class="section">${sectionHead('How we work','A controlled path from brief to handover','A process module adds clarity for prospective clients and supports Maramer’s reliability positioning.')}<div class="process-grid">${[['01','Discover','Objectives, constraints and site conditions'],['02','Plan','Scope, programme, risk and resources'],['03','Mobilise','Teams, supply chain and site controls'],['04','Deliver','Construction, reporting and quality assurance'],['05','Handover','Testing, documentation and aftercare']].map(x=>`<div class="process-step"><span class="number">${x[0]}</span><strong>${x[1]}</strong><p>${x[2]}.</p></div>`).join('')}</div></section>`;
const faq = (items) => `<section class="section">${sectionHead('Frequently asked questions','Helpful information')}<div class="faq-list">${items.map(x=>`<details class="faq-item"><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}</div></section>`;
const quote = (text='“Maramer’s teams combine practical delivery knowledge with a clear focus on quality, safety and programme certainty.”', cite='Illustrative client testimonial · Replace with approved quote') => `<section class="section"><div class="quote-block"><blockquote>${text}<cite>${cite}</cite></blockquote><span class="number">“</span></div></section>`;
const profileDownload = () => `<section class="section compact"><div class="download-card"><div><span class="eyebrow">Company profile</span><h3>Maramer Company Profile 2026</h3><p>49 pages covering company facts, services, certificates, organization, group companies, clients and project experience.</p></div><button class="button button-outline">Download PDF · 17.9 MB</button></div></section>`;
const newsletter = () => `<section class="section newsletter"><div><span class="eyebrow">Stay informed</span><h2>Maramer updates in your inbox.</h2><p>Project milestones, company news and career opportunities.</p></div><form class="newsletter-form"><input class="form-control" type="email" placeholder="Work email address" aria-label="Work email address"><button class="button" type="button">Subscribe</button></form></section>`;
const legalPage = (title, intro, sections) => `${pageHero('Legal / '+title,title,intro)}<section class="section"><div class="split" style="align-items:start"><aside class="card"><strong>On this page</strong><ul class="list-check">${sections.map(x=>`<li>${x[0]}</li>`).join('')}</ul><p class="note">Last updated: 09 September 2026 · Illustrative copy for legal review.</p></aside><div>${sections.map(x=>`<article style="margin-bottom:38px"><h2>${x[0]}</h2><p>${x[1]}</p></article>`).join('')}</div></div></section>`;

const templates = {
  home: () => `
    <section class="home-hero" aria-labelledby="hero-title">
      <img class="hero-image" src="assets/projects/neom.webp" alt="Aerial view of Maramer's NEOM Base Economy Assets project" width="1206" height="552">
      <div class="hero-shade"></div><div class="hero-grid" aria-hidden="true"></div>
      <div class="hero-content">
        <span class="eyebrow reveal">Building Saudi Arabia’s future</span>
        <h1 id="hero-title"><span class="line"><span>Integrated construction.</span></span><span class="line"><span>Enduring impact.</span></span></h1>
        <div class="hero-lower reveal"><p>Maramer delivers complex building, infrastructure, landscape, industrial and modular projects across the Kingdom.</p><div class="actions"><button class="button button-light" data-page="projects">Explore projects <span aria-hidden="true">↗</span></button><button class="button button-ghost" data-page="capabilities">Our capabilities</button></div></div>
      </div>
      <div class="hero-index" aria-hidden="true"><span>38 years</span><span>24°42′N / Saudi Arabia</span></div>
      <a class="scroll-cue" href="#scale"><span>Scroll to explore</span><i></i></a>
    </section>

    <section class="scale-story" id="scale" aria-labelledby="scale-title">
      <div class="scale-intro reveal"><span class="eyebrow">The scale of Maramer</span><h2 id="scale-title">Built to mobilise.<br>Trusted to deliver.</h2><p>Nearly four decades of Saudi experience, backed by the people, plant and capital to execute complex work.</p></div>
      <div class="scale-numbers">
        <article class="scale-stat reveal"><span class="stat-kicker">Established</span><strong data-count="1988">1988</strong><p>Experience grounded in the Kingdom</p></article>
        <article class="scale-stat reveal"><span class="stat-kicker">Capital</span><strong data-count="100" data-prefix="SAR " data-suffix="M">SAR 100M</strong><p>Saudi riyal capital</p></article>
        <article class="scale-stat reveal"><span class="stat-kicker">People</span><strong data-count="2500" data-suffix="+">2,500+</strong><p>Workforce across disciplines</p></article>
        <article class="scale-stat reveal"><span class="stat-kicker">Technical depth</span><strong data-count="150" data-suffix="+">150+</strong><p>Engineers</p></article>
        <article class="scale-stat reveal"><span class="stat-kicker">Operational strength</span><strong data-count="3000" data-suffix="+">3,000+</strong><p>Equipment fleet</p></article>
      </div>
    </section>

    <section class="capability-story" aria-labelledby="capability-title">
      <div class="capability-copy">
        <div class="section-intro reveal"><span class="eyebrow">Integrated capability</span><h2 id="capability-title">One partner.<br>Multiple disciplines.</h2></div>
        <div class="capability-list" role="list">
          ${[
            ['Superstructure','Buildings, commercial towers, sports, hospitality and institutional facilities.','maraken-tower.webp','superstructure'],
            ['Infrastructure','Earthworks, utility networks, pumping facilities, substations and transmission lines.','qatif-water.webp','infrastructure'],
            ['Landscape & Green Maramer','Native planting, irrigation, nurseries, sports pitches and long-term maintenance.','riyadh-landscape.webp','green-maramer'],
            ['Industrial Projects','Pre-engineered buildings, plant erection and heavy steel fabrication.','industrial.webp','industrial'],
            ['Modular & Prefab','Light-gauge steel systems, prefabricated offices, accommodation and camps.','neom.webp','modular-prefab']
          ].map((c,i)=>`<button class="capability-item ${i===0?'active':''}" role="listitem" data-capability-image="assets/projects/${c[2]}" data-page="${c[3]}"><span>0${i+1}</span><span><strong>${c[0]}</strong><small>${c[1]}</small></span><i aria-hidden="true">↗</i></button>`).join('')}
        </div>
      </div>
      <div class="capability-media reveal"><img id="capability-image" src="assets/projects/maraken-tower.webp" alt="Maraken Tower project representing Maramer superstructure capability" width="1206" height="948" loading="lazy"><div class="media-caption"><span id="capability-caption">Superstructure</span><span>Riyadh / KSA</span></div></div>
    </section>

    <section class="projects-story" aria-labelledby="projects-title">
      <div class="projects-heading reveal"><span class="eyebrow">Selected work</span><h2 id="projects-title">Proof, built at scale.</h2><p>Across buildings, culture, utilities, landscape and sport, every project adds another layer to Maramer’s delivery record.</p></div>
      <div class="project-editorial">
        ${[
          ['NEOM Base Economy Assets','Shigri, Duba & Haql','Superstructure','Completed · 2024','neom.webp'],
          ['Maraken Tower','Riyadh','Superstructure','In progress · 2025–2027','maraken-tower.webp'],
          ['Dammam Museum','Dammam','Culture / Superstructure','Completed · 2025','dammam-museum.webp'],
          ['King Salman Science Oasis','Riyadh','Institutional / Superstructure','Completed · 2021','science-oasis.webp'],
          ['Water Quality Improvement Project','Qatif','Infrastructure','Completed · 2025','qatif-water.webp'],
          ['Riyadh Roads Entrances','Riyadh','Landscape','Completed · 2025','riyadh-landscape.webp'],
          ['Elite Sports Center','Riyadh','Sports facilities','In progress · 2025–2026','sports.webp']
        ].map((p,i)=>`<article class="project-feature reveal"><button class="project-image" data-page="project-detail" aria-label="View ${p[0]} project"><img src="assets/projects/${p[4]}" alt="${p[0]} project photography" width="1206" height="${p[4]==='maraken-tower.webp'||p[4]==='sports.webp'?'948':'552'}" loading="lazy"></button><div class="project-detail"><span class="project-no">0${i+1}</span><div><p>${p[2]} · ${p[1]}</p><h3>${p[0]}</h3><span>${p[3]}</span></div><button class="circle-link" data-page="project-detail" aria-label="View ${p[0]}">↗</button></div></article>`).join('')}
      </div>
      <button class="text-link reveal" data-page="projects">View the full project portfolio <span>↗</span></button>
    </section>

    <section class="presence-story" aria-labelledby="presence-title">
      <div class="presence-copy reveal"><span class="eyebrow">Kingdom-wide presence</span><h2 id="presence-title">National reach.<br>Local knowledge.</h2><p>Headquartered in Riyadh, with branches in Dammam, Jeddah and Tabuk—positioning teams and resources closer to opportunity.</p><button class="text-link light" data-page="presence">Explore our presence <span>↗</span></button></div>
      <div class="saudi-map reveal" aria-label="Maramer locations in Saudi Arabia">
        <svg viewBox="0 0 640 620" role="img" aria-label="Simplified map of Saudi Arabia with Maramer office locations"><path class="map-shape" d="M103 132 176 80l93 22 45-50 81 45 78-20 51 91-14 84 58 103-52 52-31 98-112 46-79-35-65 32-79-71-5-86-46-74 35-80-11-105Z"/><path class="map-route" d="M298 282 C240 245 190 205 165 151 M298 282 C374 258 438 269 484 309 M298 282 C246 354 205 415 172 472"/><g class="map-point capital"><circle cx="298" cy="282" r="8"/><circle cx="298" cy="282" r="18"/><text x="320" y="277">Riyadh</text><text x="320" y="296">Head office</text></g><g class="map-point"><circle cx="484" cy="309" r="7"/><text x="500" y="304">Dammam</text></g><g class="map-point"><circle cx="172" cy="472" r="7"/><text x="190" y="478">Jeddah</text></g><g class="map-point"><circle cx="165" cy="151" r="7"/><text x="182" y="147">Tabuk</text></g></svg>
        <div class="map-coordinate">24.7136° N<br>46.6753° E</div>
      </div>
    </section>

    <section class="green-story" aria-labelledby="green-title">
      <div class="green-image reveal"><img src="assets/projects/green-maramer.webp" alt="Landscape work delivered by Green Maramer" width="1206" height="552" loading="lazy"></div>
      <div class="green-copy reveal"><span class="eyebrow">Green Maramer</span><h2 id="green-title">Where infrastructure becomes living landscape.</h2><p>Specialist teams integrate native planting, irrigation, nurseries, sports pitches and long-term care into resilient Saudi places.</p><div class="green-services"><span>Landscape construction</span><span>Native plants & nurseries</span><span>Irrigation systems</span><span>Sports pitches</span></div><button class="button button-dark" data-page="green-maramer">Explore Green Maramer <span>↗</span></button></div>
    </section>

    <section class="trust-story" aria-labelledby="trust-title">
      <div class="trust-heading reveal"><span class="eyebrow">Trusted to deliver</span><h2 id="trust-title">The standards behind the scale.</h2><p>Maramer’s delivery platform is supported by corporate classification and management-system credentials. Public certificate details remain subject to client confirmation.</p></div>
      <div class="credential-row reveal" aria-label="Credentials"><span>Class-A contractor</span><span>Quality management</span><span>Health & safety</span><span>Environmental management</span><span>Information security</span></div>
      <div class="client-marquee" aria-label="Selected clients"><div class="client-track"><span>NEOM</span><span>Ministry of Defence</span><span>Royal Commission for Riyadh City</span><span>Diriyah Company</span><span>National Water Company</span><span>Ministry of Sport</span><span>Ministry of Culture</span><span>Green Riyadh</span><span aria-hidden="true">NEOM</span><span aria-hidden="true">Ministry of Defence</span><span aria-hidden="true">Royal Commission for Riyadh City</span></div></div>
    </section>

    <section class="final-cta" aria-labelledby="cta-title"><div class="reveal"><span class="eyebrow">Start a conversation</span><h2 id="cta-title">Let’s build what<br>comes next.</h2></div><div class="cta-actions reveal"><button class="button button-light" data-page="request-quote">Discuss a project <span>↗</span></button><button class="button button-ghost" data-page="tender-procurement">Tender & procurement enquiry</button></div></section>`,

  capabilities: () => `${pageHero('Capabilities','Built to deliver at every scale.','Explore Maramer’s integrated construction capabilities, specialist teams and delivery strengths.')}
    <section class="section">${sectionHead('Capability families','Five connected disciplines','Each card opens a reusable capability-detail template with services, proof points and related projects.')}
      <div class="grid grid-2">${capabilities.map((c,i)=>`<article class="card"><span class="number">0${i+1}</span><h3>${c[0]}</h3><p>${c[1]}</p><button class="text-button card-link" data-page="${c[2]}">Explore ${c[0]} →</button></article>`).join('')}</div>
    </section><section class="section split"><div><span class="eyebrow">Integrated delivery</span><h2>From early works to handover.</h2><p>Dedicated divisions coordinate planning, procurement, construction, commissioning and aftercare through one delivery structure.</p><ul class="list-check"><li>Single-point accountability</li><li>Integrated quality and HSE controls</li><li>Local supply-chain knowledge</li><li>Programme and commercial reporting</li></ul></div>${media('Integrated delivery model graphic')}</section>
    <section class="section">${sectionHead('Sector experience','Where we work')}<div class="pill-row">${['Government','Urban development','Sports & leisure','Commercial','Residential','Industrial','Utilities','Public realm','Hospitality','Education'].map(x=>`<span class="pill">${x}</span>`).join('')}</div></section>
    ${deliveryProcess()}
    <section class="section split"><div>${media('Plant, equipment and site teams')}</div><div><span class="eyebrow">Delivery resources</span><h2>People, plant and systems ready to mobilise.</h2><p>The 2026 company profile records a substantial in-house resource base supporting projects across Saudi Arabia.</p><div class="feature-list"><div class="feature-item"><strong>2,500+ workforce</strong><span>Company Profile 2026.</span></div><div class="feature-item"><strong>150+ engineers</strong><span>Company Profile 2026.</span></div><div class="feature-item"><strong>3,000+ equipment</strong><span>Company Profile 2026.</span></div><div class="feature-item"><strong>Four Saudi locations</strong><span>Riyadh, Dammam, Jeddah and Tabuk.</span></div></div></div></section>
    ${clientStrip()}
    ${faq([['Can Maramer deliver multidisciplinary packages?','Yes. The proposed content should explain how specialist divisions coordinate under a single programme and governance structure.'],['Which regions does Maramer serve?','The wireframe presents nationwide capability, supported by offices and project experience across Riyadh, Dammam, Jeddah and Tabuk.'],['How can clients request prequalification information?','A dedicated tender and procurement enquiry route should provide the correct document checklist and internal routing.']])}${cta()}`,

  'capability-detail': () => `${pageHero('Capabilities / Infrastructure','Infrastructure','End-to-end infrastructure delivery for complex urban, industrial and public environments.')}
    <section class="section split"><div><span class="eyebrow">Overview</span><h2>Essential systems, delivered with precision.</h2><p>Maramer’s infrastructure teams deliver enabling works and utility systems for complex urban, industrial and public environments.</p><ul class="list-check"><li>Earthworks, grading and soil improvement</li><li>Wet and dry utility networks</li><li>Pump and lift stations</li><li>Electrical substations</li></ul></div>${media('Infrastructure capability hero image')}</section>
    <section class="section compact"><div class="stats"><div class="stat"><strong>4</strong><span>Core service lines</span></div><div class="stat"><strong>24/7</strong><span>Site controls</span></div><div class="stat"><strong>QHSE</strong><span>Integrated management</span></div><div class="stat"><strong>KSA</strong><span>Regional delivery</span></div></div></section>
    <section class="section">${sectionHead('Services','Infrastructure scope')}<div class="grid grid-4">${[['Earthworks & soil improvement','Earthworks, soil improvement, fencing and boundaries.','earthworks'],['Underground utilities','Underground utility networks and associated civil works.','utilities'],['Pump & lift stations','Pump stations, lift stations and connected works.','pump-lift-stations'],['Electrical substations','Civil and structural works for electrical substations.','substations'],['Transmission lines','Infrastructure works supporting transmission-line programmes.','transmission-lines']].map((x,i)=>`<article class="card"><span class="number">0${i+1}</span><h3>${x[0]}</h3><p>${x[1]}</p><button class="text-button card-link" data-page="${x[2]}">View service →</button></article>`).join('')}</div><p class="source-note">Service scope: Maramer Company Profile 2026, page 2.</p></section>
    ${deliveryProcess()}
    <section class="section split"><div><span class="eyebrow">Quality & safety</span><h2>Controls built into delivery.</h2><p>The final page can surface method statements, inspection plans, permit controls and environmental monitoring without exposing confidential project data.</p><ul class="list-check"><li>Project quality plans</li><li>Inspection and test plans</li><li>Daily HSE coordination</li><li>Digital progress reporting</li></ul></div>${media('Quality inspection / site safety image')}</section>
    <section class="section">${sectionHead('Proof','Related infrastructure projects')}<div class="grid grid-3">${projects.filter(x=>x.sector==='Infrastructure').map(x=>`<article class="card project-card">${media('Project image')}<div class="card-body"><span class="tag">${x.sector}</span><h3>${x.name}</h3><p>${x.location} · ${x.status}</p><button class="text-button card-link" data-page="project-detail">View project →</button></div></article>`).join('')}</div></section>
    ${faq([['What infrastructure packages can Maramer deliver?','Earthworks, underground utilities, pump and lift stations, substations and associated civil works.'],['Can the team work within live environments?','The final content should describe approved logistics, stakeholder, permit and continuity controls using relevant project examples.'],['Are design-and-build services available?','This should be confirmed by capability and project, with the enquiry form capturing the preferred procurement route.']])}${cta()}`,

  projects: () => `${pageHero('Projects','Projects','Filter Maramer’s portfolio by capability, location and project status.')}
    <section class="section split"><div>${media('Featured project image')}</div><div><span class="eyebrow">Featured project</span><h2>${projects[0].name}</h2><p>A completed design-and-build project included in Maramer’s NEOM Base Economy Assets portfolio across Shigri, Duba and Haql.</p><div class="article-meta"><span>${projects[0].location}</span><span>${projects[0].year}</span><span>${projects[0].status}</span></div><button class="button button-outline" data-page="project-detail" style="margin-top:22px">View case study</button></div></section>
    <section class="section compact"><div class="filter-bar"><input class="field" aria-label="Search projects" placeholder="Search projects"><select class="field" aria-label="Capability"><option>All capabilities</option></select><select class="field" aria-label="Location"><option>All locations</option></select><select class="field" aria-label="Status"><option>All statuses</option></select><button class="button">Apply</button></div>
      <div class="note">i &nbsp; Filters update the URL and support shareable, crawlable category views.</div>
    </section>
    <section class="section compact"><div class="section-head"><div><span class="eyebrow">Portfolio</span><h2>Showing ${projects.length} profile projects</h2></div><select class="field" aria-label="Sort projects" style="max-width:190px"><option>Newest first</option><option>A–Z</option></select></div>
      <div class="grid grid-3">${projects.map((x,i)=>`<article class="card project-card">${media(`Project image ${i+1}`)}<div class="card-body"><span class="tag">${x.sector}</span><h3>${x.name}</h3><p>${x.location}</p><div class="article-meta"><span>${x.year}</span><span>${x.status}</span></div><button class="text-button card-link" data-page="project-detail">View project →</button></div></article>`).join('')}</div>
      <div class="actions" style="justify-content:center"><button class="button button-outline">Load more projects</button></div>
    </section>
    <section class="section">${sectionHead('Portfolio at a glance','Explore by sector')}<div class="grid grid-4">${[['Infrastructure','Water, drainage, TSE and civil works','category-infrastructure'],['Buildings','Government, commercial, hospitality and museums','category-superstructure'],['Landscape','Public realm, sports facilities and planting','category-landscape'],['Industrial','Factories, steel and plant projects','category-industrial']].map((x,i)=>`<article class="card"><span class="number">0${i+1}</span><h3>${x[0]}</h3><p>${x[1]}</p><button class="text-button card-link" data-page="${x[2]}">Explore sector →</button></article>`).join('')}</div></section>
    ${clientStrip()}${cta()}`,

  'project-detail': () => `${pageHero('Projects / NEOM Base Economy Assets - Shigri','NEOM Base Economy Assets - Shigri','A design-and-build project delivered in Shigri, Saudi Arabia, from May 2023 to January 2024.')}
    ${media('Full-width project hero image / video')}
    <div class="detail-meta"><div><small>Procurement</small><strong>Design & build</strong></div><div><small>Location</small><strong>Shigri, Saudi Arabia</strong></div><div><small>Programme</small><strong>May 2023 - Jan 2024</strong></div><div><small>Status</small><strong>Completed</strong></div></div>
    <section class="section split"><div><span class="eyebrow">Overview</span><h2>Part of Maramer’s NEOM Base Economy Assets portfolio.</h2><p>The 2026 company profile lists the Shigri project alongside related design-and-build assets in Duba and Haql.</p><p>Additional scope, client and performance information should be published only after project-owner approval.</p></div><div><h3>Verified project information</h3><ul class="list-check"><li>Design-and-build delivery</li><li>Shigri, Saudi Arabia</li><li>Started May 2023</li><li>Completed January 2024</li></ul></div></section>
    <section class="section">${sectionHead('Case study','Challenge, response and outcome')}<div class="grid grid-3"><article class="card"><span class="number">01</span><h3>Challenge</h3><p>Remote-site logistics, multiple interfaces and a demanding delivery programme.</p></article><article class="card"><span class="number">02</span><h3>Response</h3><p>Phased mobilisation, coordinated work fronts and disciplined progress controls.</p></article><article class="card"><span class="number">03</span><h3>Outcome</h3><p>Planned works delivered with a focus on quality, safety and stakeholder coordination.</p></article></div></section>
    <section class="section compact"><div class="stats"><div class="stat"><strong>May 2023</strong><span>Start date</span></div><div class="stat"><strong>Jan 2024</strong><span>End date</span></div><div class="stat"><strong>Design & Build</strong><span>Delivery route</span></div><div class="stat"><strong>Completed</strong><span>Profile status</span></div></div><p class="source-note">Source: Maramer Company Profile 2026, page 11.</p></section>
    <section class="section split"><div><span class="eyebrow">Delivery journey</span><h2>Key milestones</h2><p>A simple timeline helps visitors understand project progression and Maramer’s involvement.</p></div><ol class="timeline"><li><strong>Mobilisation</strong><span>Site set-up, logistics planning and permits.</span></li><li><strong>Enabling works</strong><span>Earthworks, access and temporary systems.</span></li><li><strong>Main works</strong><span>Coordinated civil and utility delivery.</span></li><li><strong>Handover</strong><span>Testing, records and close-out.</span></li></ol></section>
    <section class="section">${sectionHead('Gallery','Project highlights')}<div class="grid grid-3">${[1,2,3,4,5,6].map(i=>media(`Gallery image ${i}`)).join('')}</div></section>
    ${quote('“The project page should pair verified delivery outcomes with an approved client perspective.”','Sample testimonial placement · Approval required')}
    <section class="section">${sectionHead('More work','Related projects')}<div class="grid grid-3">${projects.slice(1,4).map(x=>`<article class="card"><span class="tag">${x.sector}</span><h3>${x.name}</h3><p>${x.location} · ${x.status}</p><button class="text-button card-link" data-page="project-detail">View project →</button></article>`).join('')}</div></section>${cta()}`,

  sustainability: () => `${pageHero('Sustainability','Building with responsibility.','Maramer’s published values include sustainability, while Green Maramer focuses on environmental improvement, health and safety, and Saudi Arabia’s green transformation.')}
    <section class="section split">${media('Green Maramer programme image')}<div><span class="eyebrow">Green Maramer</span><h2>Local growth, lasting value.</h2><p>Green Maramer brings together landscape delivery, irrigation systems, nurseries, Saudi native plants and long-term maintenance.</p><div class="pill-row"><span class="pill">Landscape projects</span><span class="pill">Nurseries</span><span class="pill">Irrigation systems</span><span class="pill">Maintenance</span></div><button class="button button-outline" data-page="green-maramer" style="margin-top:22px">Explore Green Maramer</button></div></section>
    <section class="section">${sectionHead('Commitments','Our sustainability framework')}<div class="grid grid-3">${[['Saudi Green Initiative','Alignment and contributions'],['Quality','Systems, certification and assurance'],['Health & Safety','People-first operational culture'],['Environment','Resource and impact management'],['Community','Local participation and benefit'],['Governance','Policies, controls and reporting']].map((x,i)=>`<article class="card"><span class="number">0${i+1}</span><h3>${x[0]}</h3><p>${x[1]} with supporting evidence and downloadable policies.</p></article>`).join('')}</div></section>
    <section class="section compact"><div class="stats"><div class="stat"><strong>30+ years</strong><span>Construction and infrastructure experience</span></div><div class="stat"><strong>40+ years</strong><span>Team landscape expertise</span></div><div class="stat"><strong>Saudi native</strong><span>Plant knowledge</span></div><div class="stat"><strong>Design + build</strong><span>Consultancy and supervision</span></div></div><p class="source-note">Source: Green Maramer page on maramer.sa.</p></section>
    <section class="section split"><div><span class="eyebrow">Environmental action</span><h2>From policy to project controls.</h2><p>Show how environmental commitments translate into practical site-level behaviours and measurable outcomes.</p><div class="feature-list"><div class="feature-item"><strong>Resource efficiency</strong><span>Material, water and energy planning.</span></div><div class="feature-item"><strong>Biodiversity</strong><span>Native species and habitat-sensitive delivery.</span></div><div class="feature-item"><strong>Waste controls</strong><span>Segregation, tracking and responsible disposal.</span></div><div class="feature-item"><strong>Site monitoring</strong><span>Inspections, records and corrective actions.</span></div></div></div>${media('Environmental programme / native planting')}</section>
    <section class="section">${sectionHead('Standards','Management systems & downloads')}<div class="grid grid-3">${[['ISO 9001','Management-system certification'],['ISO 45001','Occupational health and safety'],['ISO 27001','Information security management']].map(x=>`<article class="card"><span class="tag">Profile-listed</span><h3>${x[0]}</h3><p>${x[1]}. Confirm current certificate scope and validity before publication.</p><button class="text-button card-link" data-page="certifications">View certification record →</button></article>`).join('')}</div></section>
    <section class="section split">${media('Sustainability case study image')}<div><span class="eyebrow">Case study</span><h2>Riyadh roads entrance landscape works.</h2><p>A project story can demonstrate native planting, irrigation efficiency, public-realm quality and maintenance planning.</p><button class="button button-outline" data-page="project-detail">View case study</button></div></section>
    ${faq([['What is Green Maramer?','A specialist landscape platform covering hardscape and softscape, nurseries, irrigation systems, Saudi native plants and maintenance.'],['How does Maramer manage environmental performance?','The final content should connect the environmental management system with project planning, monitoring, reporting and corrective action.'],['Where can clients find certificates and policies?','Current approved documents should be available in a controlled downloads library with clear issue and expiry dates.']])}${cta()}`,

  about: () => `${pageHero('About','About Maramer','A Saudi-based, Class-A contracting company with more than 37 years of proven construction-sector experience.')}
    <section class="section split"><div><span class="eyebrow">Company overview</span><h2>Multidisciplinary and resourceful.</h2><p>Maramer provides specialist services across infrastructure, high-rise buildings, industrial projects and landscaping for public- and private-sector clients.</p><p>Dedicated divisions deliver complex projects with a stated commitment to programme, scope, reliability, quality and safety.</p></div>${media('Corporate / team image')}</section>
    <section class="section compact"><div class="stats"><div class="stat"><strong>1988</strong><span>Established</span></div><div class="stat"><strong>2,500+</strong><span>Workforce</span></div><div class="stat"><strong>150+</strong><span>Engineers</span></div><div class="stat"><strong>3,000+</strong><span>Equipment</span></div></div><p class="source-note">Source: Maramer Company Profile, August 2026.</p></section>
    <section class="section"><div class="grid grid-2"><article class="card"><span class="eyebrow">Vision</span><h3>Contribute to the Kingdom’s ambitious growth.</h3><p>Deliver diverse, quality- and safety-compliant projects that add value for communities, clients and employees.</p></article><article class="card"><span class="eyebrow">Mission</span><h3>Be a leading company in the construction sector.</h3><p>Translate the approved mission into proof through people, projects, systems and long-term client relationships.</p></article></div></section>
    <section class="section">${sectionHead('Values','How Maramer works')}<div class="grid grid-3">${['Integrity','Transparency','Quality','Commitment','Sustainability'].map((x,i)=>`<article class="card"><span class="number">0${i+1}</span><h3>${x}</h3><p>A short behavioural statement and one practical example should support this value.</p></article>`).join('')}</div></section>
    <section class="section split"><div><span class="eyebrow">Milestones</span><h2>Company history</h2><p>A visual timeline demonstrates longevity and evolution, a strong feature on peer contractor websites.</p></div><ol class="timeline"><li><strong>1988 · Foundation</strong><span>Maramer established in Saudi Arabia.</span></li><li><strong>Capability expansion</strong><span>Infrastructure, industrial and landscape divisions developed.</span></li><li><strong>National portfolio</strong><span>Public and private sector project experience grows.</span></li><li><strong>2026 · Today</strong><span>More than 2,000 people supporting a multidisciplinary project portfolio.</span></li></ol></section>
    <section class="section split"><div>${media('Leadership portrait / team image')}</div><div><span class="eyebrow">Leadership</span><h2>Accountable, experienced direction.</h2><p>Add the approved CEO message, leadership biographies and governance responsibilities. Keep profiles concise and relevant to clients, candidates and partners.</p><button class="button button-outline" data-page="leadership">Meet the leadership team</button></div></section>
    <section class="section">${sectionHead('Presence','Across the Kingdom')}<div class="grid grid-4">${['Riyadh','Dammam','Jeddah','Tabuk'].map(x=>`<article class="card"><h3>${x}</h3><p>Office / operational presence and coverage.</p></article>`).join('')}</div></section>
    <section class="section">${sectionHead('Trust','Certifications & accreditations')}<div class="grid grid-3">${[['ISO 9001','Management-system certification'],['ISO 45001','Occupational health and safety'],['ISO 27001','Information security management']].map(x=>`<article class="card">${media('Certificate preview')}<h3>${x[0]}</h3><p>${x[1]}. Confirm current certificate scope and validity before publication.</p></article>`).join('')}</div><p class="source-note">Certifications listed in the Maramer Company Profile 2026.</p></section>
    ${clientStrip()}${profileDownload()}${cta()}`,

  media: () => `${pageHero('Media & Insights','Media & Insights','News, project stories and visual content from across Maramer’s operations.')}
    <section class="section compact"><div class="filter-bar media-filter"><input class="field" placeholder="Search news" aria-label="Search news"><select class="field"><option>All topics</option></select><select class="field"><option>All years</option></select><button class="button">Search</button></div></section>
    <section class="section compact">${sectionHead('Featured','Latest update')}<div class="split">${media('Featured news image')}<div><span class="tag">${newsItems[0].type}</span><h2>${newsItems[0].title}</h2><div class="article-meta"><span>${newsItems[0].date}</span><span>4 min read</span></div><p>Sample introduction: project teams have achieved a significant programme milestone while maintaining focus on safe delivery, quality assurance and stakeholder coordination.</p><button class="button button-outline" data-page="article">Read story</button></div></div></section>
    <section class="section">${sectionHead('News','All updates')}<div class="grid grid-3">${newsItems.map(x=>`<article class="card">${media('Article thumbnail')}<span class="tag">${x.type}</span><h3>${x.title}</h3><div class="article-meta"><span>${x.date}</span><span>3 min read</span></div><button class="text-button card-link" data-page="article">Read more →</button></article>`).join('')}</div></section>
    <section class="section">${sectionHead('Insights','Explore by topic')}<div class="grid grid-4">${[['Project stories','Behind the delivery'],['Engineering insights','Methods and innovation'],['People & culture','Teams and development'],['Sustainability','Green Maramer and HSE']].map((x,i)=>`<article class="card"><span class="number">0${i+1}</span><h3>${x[0]}</h3><p>${x[1]}.</p><a class="card-link" href="#media">Explore topic →</a></article>`).join('')}</div></section>
    <section class="section">${sectionHead('Gallery','Photo & video library')}<div class="grid grid-4">${[1,2,3,4,5,6,7,8].map(i=>media(`Gallery item ${i}`)).join('')}</div></section>
    <section class="section split"><div><span class="eyebrow">Media resources</span><h2>Corporate downloads.</h2><p>Provide approved brand assets, company facts, leadership biographies and media contact information.</p><div class="actions"><button class="button button-outline">Download fact sheet</button><button class="button button-outline">Media enquiry</button></div></div>${media('Press kit / document previews')}</section>${newsletter()}`,

  careers: () => `${pageHero('Careers','Build a promising career that lasts.','Become an integral part of Maramer and help shape tomorrow’s legacy.')}
    <section class="section split">${media('People and culture image')}<div><span class="eyebrow">Life at Maramer</span><h2>Explore your talent and growth opportunities.</h2><p>Maramer states that it focuses on the continuous development of team members’ career paths by enhancing and sharpening their competencies and capabilities.</p><ul class="list-check"><li>Meaningful national projects</li><li>Multidisciplinary teams</li><li>Professional and technical development</li><li>Quality- and safety-led culture</li></ul><p class="source-note">Source: Careers page on maramer.sa.</p></div></section>
    <section class="section">${sectionHead('Employee experience','Why join Maramer?')}<div class="grid grid-4">${[['Grow','Structured learning and project exposure'],['Contribute','Work that supports national development'],['Collaborate','Experienced multidisciplinary teams'],['Belong','Inclusive, respectful site and office culture']].map((x,i)=>`<article class="card"><span class="number">0${i+1}</span><h3>${x[0]}</h3><p>${x[1]}.</p></article>`).join('')}</div></section>
    <section class="section">${sectionHead('Teams','Find your path')}<div class="pill-row">${['Project management','Engineering','Commercial','Health & safety','Quality','Landscape','Plant & logistics','Finance','People & culture','Digital & IT'].map(x=>`<span class="pill">${x}</span>`).join('')}</div></section>
    <section class="section">${sectionHead('Open positions','Current sample opportunities')}<div class="filter-bar"><input class="field" placeholder="Search jobs"><select class="field"><option>All functions</option></select><select class="field"><option>All locations</option></select><select class="field"><option>All types</option></select><button class="button">Search</button></div><div class="grid">${jobs.map(x=>`<article class="card job-row"><div><span class="tag">${x.team}</span><h3>${x.title}</h3><p>${x.location} · ${x.type}</p></div><button class="button button-outline" data-page="job-detail">View role</button></article>`).join('')}</div></section>
    <section class="section">${sectionHead('Candidate journey','What to expect')}<div class="process-grid">${[['01','Apply','Submit profile and CV'],['02','Review','Recruitment team screening'],['03','Interview','Role and technical discussion'],['04','Offer','Terms and onboarding plan'],['05','Join','Induction and mobilisation']].map(x=>`<div class="process-step"><span class="number">${x[0]}</span><strong>${x[1]}</strong><p>${x[2]}.</p></div>`).join('')}</div></section>
    ${quote('“Show a genuine employee voice here—what the work, team and learning experience feel like.”','Sample employee testimonial placement')}
    ${faq([['How do I apply?','Open a vacancy, review the role requirements and submit the online application with your CV.'],['Can I submit a general application?','The final site may include a talent-community form if Maramer’s recruitment workflow supports unsolicited applications.'],['How will my data be used?','The application form should link to a candidate privacy notice covering purpose, retention and applicant rights.']])}
    <section class="section compact"><div class="note">i &nbsp; Vacancy data is illustrative. Job detail pages require responsibilities, requirements, location, application form, CV upload and consent.</div></section>${cta()}`,

  contact: () => `${pageHero('Contact','How can we help?','Choose the enquiry type so your message reaches the right Maramer team.')}
    <section class="section"><div class="grid grid-3"><article class="card"><span class="number">01</span><h3>Request a quote</h3><p>New project and commercial enquiries.</p><button class="text-button card-link" data-page="request-quote">Start enquiry →</button></article><article class="card"><span class="number">02</span><h3>Tender & procurement</h3><p>Supplier, tender and prequalification enquiries.</p><button class="text-button card-link" data-page="tender-procurement">Start enquiry →</button></article><article class="card"><span class="number">03</span><h3>General enquiry</h3><p>Corporate and other enquiries.</p><button class="text-button card-link" data-page="general-enquiries">Start enquiry →</button></article></div></section>
    <section class="section split"><form aria-label="Enquiry form"><span class="eyebrow">Enquiry form</span><h2>Send us a message</h2><div class="form-grid"><label class="form-group"><span class="form-label">Full name</span><input class="form-control" placeholder="e.g. Ahmed Al Saud"></label><label class="form-group"><span class="form-label">Work email</span><input class="form-control" type="email" placeholder="name@company.com"></label><label class="form-group"><span class="form-label">Company</span><input class="form-control" placeholder="Company name"></label><label class="form-group"><span class="form-label">Telephone</span><input class="form-control" placeholder="+966"></label><label class="form-group"><span class="form-label">Enquiry type</span><select class="form-control"><option>Request a quote</option><option>Tender & procurement</option><option>General enquiry</option><option>Media enquiry</option><option>Career enquiry</option></select></label><label class="form-group"><span class="form-label">Project location</span><select class="form-control"><option>Select region</option><option>Riyadh</option><option>Eastern Province</option><option>Western Province</option><option>Northern Region</option></select></label><label class="form-group full"><span class="form-label">Message</span><textarea class="form-control" placeholder="Tell us about your requirement"></textarea></label><label class="form-group full"><span><input type="checkbox"> I agree to the privacy notice and consent to Maramer processing this enquiry.</span></label><div class="form-group full"><button class="button" type="button">Submit enquiry</button></div></div><p class="note">i &nbsp; CRM integration, spam protection, consent and success-state required.</p></form><div><span class="eyebrow">Head office</span><h2>Riyadh</h2><div class="office-list"><div class="office"><strong>Postal address</strong><span>PO Box 57644, Riyadh 11584, Saudi Arabia</span></div><div class="office"><strong>Telephone</strong><span>+966 11 491 0999</span></div><div class="office"><strong>Fax</strong><span>+966 11 493 1029</span></div><div class="office"><strong>Email</strong><span>info@maramer.sa</span></div></div></div></section>
    <section class="section split"><div>${media('Interactive office map')}</div><div><span class="eyebrow">Regional presence</span><h2>Closer to every project.</h2><div class="office-list">${[['Riyadh','Head office and Central Region'],['Dammam','Eastern Region operations'],['Jeddah','Western Region operations'],['Tabuk','Northern Region project support']].map(x=>`<div class="office"><strong>${x[0]}</strong><span>${x[1]} · Address and map link to be confirmed</span></div>`).join('')}</div></div></section>
    ${faq([['Which enquiry type should I choose?','Use Request a Quote for new project opportunities, Tender & Procurement for supply-chain matters, and General Enquiry for corporate questions.'],['Can I send tender documents through the website?','The final workflow should define permitted file types, size limits, security scanning and the correct internal destination.'],['Where is Maramer’s head office?','The current website lists PO Box 57644, Riyadh 11584, Saudi Arabia. A verified street address and map pin should be added before launch.']])}`,

  privacy: () => legalPage('Privacy Notice','How Maramer may collect and use information submitted through this website.',[
    ['Information we collect','Contact details, company information, enquiry content, recruitment information and basic technical usage data may be collected when users interact with the website.'],
    ['How information is used','Information may be used to respond to enquiries, manage supplier or recruitment workflows, improve the website and meet legal obligations.'],
    ['Retention and security','Final retention periods, system locations and security measures must be confirmed with legal, IT and process owners.'],
    ['Your choices','The approved notice should explain access, correction and deletion rights, marketing choices and how to contact the responsible team.']
  ]),

  terms: () => legalPage('Terms of Use','The conditions that apply when visitors access and use the Maramer website.',[
    ['Website information','Content is provided for general corporate information and may be updated without notice.'],
    ['Intellectual property','Logos, text, photographs, project materials and documents remain subject to applicable ownership and usage rights.'],
    ['External links','Links to external services are provided for convenience and require an approved disclaimer.'],
    ['Liability and governing law','Final wording must be prepared and approved by Maramer’s legal advisers.']
  ]),

  cookies: () => legalPage('Cookie Notice','How essential, analytics and preference technologies may be used.',[
    ['Essential cookies','Required for security, language preferences and core website operation.'],
    ['Analytics cookies','Used only after the approved consent mechanism to understand aggregate website usage.'],
    ['Managing preferences','Visitors should be able to accept, reject or revise non-essential cookie choices.'],
    ['Cookie register','The final page should list provider, purpose, duration and category for each active cookie.']
  ]),

  sitemap: () => `${pageHero('Sitemap','HTML Sitemap','Every public destination in the interactive website prototype.')}
    <section class="section"><div class="sitemap-tree">${[
      ['Home',[['Home','home']]],
      ['Capabilities',[['Overview','capabilities'],['Superstructure','superstructure'],['Infrastructure','infrastructure'],['Industrial Projects','industrial'],['Modular & Prefab','modular-prefab']]],
      ['Specialist Services',Object.entries(serviceRoutes).map(([label,slug])=>[label,slug])],
      ['Green Maramer',[['Overview','green-maramer'],['Landscape Projects','landscape-projects'],['Nurseries & Native Plants','nurseries'],['Irrigation Systems','irrigation'],['Landscape Maintenance','landscape-maintenance']]],
      ['Projects',[['All Projects','projects'],['Project Detail','project-detail'],['Ongoing Projects','ongoing-projects'],['Completed Projects','completed-projects'],['Superstructure Projects','category-superstructure'],['Infrastructure Projects','category-infrastructure'],['Landscape Projects','category-landscape'],['Industrial Projects','category-industrial'],['Modular & Prefab Projects','category-modular']]],
      ['Sustainability',[['Overview','sustainability'],['Saudi Green Initiative','saudi-green-initiative'],['Quality','quality'],['Health & Safety','health-safety'],['Environmental Management','environment']]],
      ['About',[['Overview','about'],['Company Overview','company-overview'],['Vision, Mission & Values','vision-values'],['Vision','vision'],['Mission','mission'],['Core Values','core-values'],['History & Milestones','history'],['Leadership','leadership'],['Geographic Presence','presence'],['Group Companies','group-companies'],['Certifications','certifications'],['Clients & Partners','clients-partners'],['Downloads','downloads']]],
      ['Media & Insights',[['Overview','media'],['News & Updates','news'],['Article Detail','article'],['Gallery','gallery'],['Media Resources','media-resources']]],
      ['Careers',[['Overview','careers'],['Life at Maramer','life-at-maramer'],['Open Positions','open-positions'],['Job Detail','job-detail'],['Apply','apply']]],
      ['Contact',[['Contact Hub','contact'],['Request a Quote','request-quote'],['Tender & Procurement','tender-procurement'],['General Enquiries','general-enquiries'],['Office Locations','offices']]],
      ['Legal & Utility',[['Privacy Notice','privacy'],['Terms of Use','terms'],['Cookie Notice','cookies'],['Accessibility','accessibility'],['HTML Sitemap','sitemap']]]
    ].map(g=>`<div class="sitemap-group"><h3>${g[0]}</h3><ul>${g[1].map(i=>`<li><button class="sitemap-link" data-page="${i[1]}">${i[0]}</button></li>`).join('')}</ul></div>`).join('')}</div></section>`,

  admin: () => `${pageHero('CMS','Admin Panel — CMS Concept','A role-based content workspace supporting the public website and bilingual publishing workflow.')}
    <section class="section compact"><div class="stats"><div class="stat"><strong>24</strong><span>Draft items</span></div><div class="stat"><strong>8</strong><span>Awaiting approval</span></div><div class="stat"><strong>3</strong><span>Scheduled</span></div><div class="stat"><strong>2</strong><span>Translation gaps</span></div></div></section>
    <section class="section">${sectionHead('Content operations','CMS modules','Conceptual only — platform selection and permissions require technical discovery.')}<div class="grid grid-3">${[['Multilingual content','Page content and equivalent EN/AR relationships'],['Projects','Structured project records, categories and galleries'],['Careers','Vacancies, applications and status'],['Media library','Images, documents, video and metadata'],['SEO management','Titles, descriptions, canonicals and redirects'],['Analytics','Core traffic and conversion reporting'],['Users & roles','Role-based access and approvals'],['Publishing workflow','Draft, review, approve, schedule and archive'],['Forms','Enquiry routing, consent and exports']].map((x,i)=>`<article class="card"><span class="number">0${i+1}</span><h3>${x[0]}</h3><p>${x[1]}.</p></article>`).join('')}</div></section>
    <section class="section split"><div><span class="eyebrow">Workflow</span><h2>Controlled bilingual publishing</h2><ol class="timeline"><li><strong>Draft</strong><span>Editor prepares English content.</span></li><li><strong>Translate</strong><span>Arabic equivalent is linked and reviewed.</span></li><li><strong>Approve</strong><span>Authorized reviewer signs off.</span></li><li><strong>Publish</strong><span>Content is scheduled with audit history.</span></li></ol></div>${media('CMS dashboard / content preview')}</section>
    <section class="section">${sectionHead('Recent activity','Content requiring attention')}<div class="grid">${[['NEOM Shigri project','Project · English','Awaiting Arabic'],['Graduate intake 2026','Career · English + Arabic','Awaiting approval'],['ISO 14001 certificate','Document','Expiry review'],['Green Maramer update','News · English','Draft']].map(x=>`<article class="card admin-row"><strong>${x[0]}</strong><span>${x[1]}</span><span class="tag">${x[2]}</span></article>`).join('')}</div></section>
    <section class="section">${sectionHead('Platform connections','Integrations to define')}<div class="grid grid-4">${[['CRM','Enquiry routing and lead status'],['Analytics','Events, conversions and dashboards'],['Maps','Office locations and directions'],['Recruitment','Vacancy and candidate workflow']].map((x,i)=>`<article class="card"><span class="number">0${i+1}</span><h3>${x[0]}</h3><p>${x[1]}.</p></article>`).join('')}</div></section>`
};

// Inner-page factories keep the prototype consistent while giving every sitemap
// destination its own URL, content hierarchy and call to action.
const serviceRoutes = {
  'Multistory buildings':'buildings', 'Housing compounds':'housing-compounds', 'Commercial complexes':'commercial', 'Strip malls and exhibition centers':'strip-malls-exhibitions', 'Indoor and outdoor sports stadiums':'sports-facilities', 'Steel structures and warehouses':'steel-structures', 'Hotels':'hotels', 'Hospitals':'hospitals',
  'Earthworks, soil improvement, fencing and boundaries':'earthworks', 'Underground utilities':'utilities', 'Pump and lift stations':'pump-lift-stations', 'Electrical substations':'substations', 'Transmission lines':'transmission-lines',
  'Pre-engineered buildings':'pre-engineered-buildings', 'Plant erection':'plant-erection', 'Steel fabrication':'steel-fabrication', 'Industrial civil works':'industrial-civil-works',
  'Light-gauge steel solutions':'light-gauge-steel', 'Prefabricated offices':'prefab-offices', 'Camps':'workforce-camps',
  'Hardscape construction':'hardscape', 'Softscape installation':'softscape', 'Public realm interfaces':'public-realm', 'Landscape establishment':'landscape-establishment',
  'Native plant propagation':'native-plants', 'Project plant supply':'plant-supply', 'Acclimatisation':'acclimatisation', 'Quality and biosecurity':'biosecurity',
  'Network design coordination':'irrigation-design', 'Pumping and controls':'pumping-controls', 'Drip and spray systems':'drip-spray-systems', 'Testing and commissioning':'irrigation-commissioning',
  'Horticultural care':'horticultural-care', 'Irrigation monitoring':'irrigation-monitoring', 'Seasonal programmes':'seasonal-programmes', 'Performance reporting':'maintenance-reporting'
};
const greenServiceSlugs = ['hardscape','softscape','public-realm','landscape-establishment','native-plants','plant-supply','acclimatisation','biosecurity','irrigation-design','pumping-controls','drip-spray-systems','irrigation-commissioning','horticultural-care','irrigation-monitoring','seasonal-programmes','maintenance-reporting'];
const servicePage = ({crumb, title, intro, services, proof, parent='capabilities'}) => `${pageHero(crumb,title,intro)}
  <section class="section split"><div><span class="eyebrow">Overview</span><h2>${proof}</h2><p>${intro}</p><ul class="list-check">${services.map(x=>`<li>${x}</li>`).join('')}</ul></div>${media(`${title} project image`)}</section>
  <section class="section">${sectionHead('What we deliver',`${title} services`,'A clear service breakdown helps clients quickly match Maramer’s experience to their requirements.')}<div class="grid grid-3">${services.map((x,i)=>`<article class="card"><span class="number">0${i+1}</span><h3>${x}</h3><p>Planning, specialist resources, controlled execution, quality verification and coordinated handover.</p>${serviceRoutes[x] ? `<button class="text-button card-link" data-page="${serviceRoutes[x]}">View service →</button>` : ''}</article>`).join('')}</div></section>
  ${deliveryProcess()}
  <section class="section split">${media(`${title} team and equipment`)}<div><span class="eyebrow">Delivery strengths</span><h2>Built around programme certainty.</h2><div class="feature-list"><div class="feature-item"><strong>Specialist teams</strong><span>Experienced discipline leadership and site resources.</span></div><div class="feature-item"><strong>Integrated QHSE</strong><span>Quality, safety and environmental controls.</span></div><div class="feature-item"><strong>Supply chain</strong><span>Qualified local partners and procurement planning.</span></div><div class="feature-item"><strong>Transparent reporting</strong><span>Progress, risk and commercial visibility.</span></div></div></div></section>
  <section class="section">${sectionHead('Related work','Selected projects')}<div class="grid grid-3">${projects.slice(0,3).map((x,i)=>`<article class="card project-card">${media(`${title} project ${i+1}`)}<div class="card-body"><span class="tag">${x.sector}</span><h3>${x.name}</h3><p>${x.location} · ${x.status}</p><button class="text-button card-link" data-page="project-detail">View project →</button></div></article>`).join('')}</div></section>
  ${faq([[`Can Maramer tailor a ${title.toLowerCase()} package?`,'Yes. The enquiry route captures scope, location, programme and procurement requirements for review by the relevant team.'],['How is quality controlled?','Project quality plans, inspection and test plans, material approvals and close-out records are integrated into delivery.']])}${cta()}`;

const corporatePage = ({crumb, title, intro, heading, points, mediaLabel=title}) => `${pageHero(crumb,title,intro)}
  <section class="section split"><div><span class="eyebrow">${title}</span><h2>${heading}</h2><p>${intro}</p><ul class="list-check">${points.map(x=>`<li>${x}</li>`).join('')}</ul></div>${media(mediaLabel)}</section>
  <section class="section">${sectionHead('At a glance','What this page includes')}<div class="grid grid-3">${points.map((x,i)=>`<article class="card"><span class="number">0${i+1}</span><h3>${x}</h3><p>Approved narrative, supporting facts, relevant proof and a clear next action.</p></article>`).join('')}</div></section>
  ${cta()}`;

const projectListing = (status) => `${pageHero(`Projects / ${status}`,`${status} projects`,`Browse Maramer’s ${status.toLowerCase()} portfolio across capabilities and regions.`)}
  <section class="section compact"><div class="filter-bar"><input class="field" placeholder="Search projects" aria-label="Search projects"><select class="field"><option>All capabilities</option></select><select class="field"><option>All locations</option></select><select class="field"><option>${status}</option></select><button class="button">Apply</button></div></section>
  <section class="section compact">${sectionHead('Portfolio',`${projects.filter(x=>status==='Ongoing' ? x.status==='In progress' : x.status==='Completed').length} profile results`)}<div class="grid grid-3">${projects.filter(x=>status==='Ongoing' ? x.status==='In progress' : x.status==='Completed').map((x,i)=>`<article class="card project-card">${media(`Project image ${i+1}`)}<div class="card-body"><span class="tag">${x.sector}</span><h3>${x.name}</h3><p>${x.location} · ${x.year}</p><button class="text-button card-link" data-page="project-detail">View project →</button></div></article>`).join('')}</div><p class="source-note">Project status follows the Maramer Company Profile 2026.</p></section>${cta()}`;

Object.assign(templates, {
  superstructure: () => servicePage({crumb:'Capabilities / Superstructure',title:'Superstructure',intro:'Integrated delivery across buildings, housing, commercial, hospitality, healthcare, sports and specialist structures.',proof:'Structures that perform for the long term.',services:['Multistory buildings','Housing compounds','Commercial complexes','Strip malls and exhibition centers','Indoor and outdoor sports stadiums','Steel structures and warehouses','Hotels','Hospitals']}),
  infrastructure: () => templates['capability-detail'](),
  industrial: () => servicePage({crumb:'Capabilities / Industrial Projects',title:'Industrial Projects',intro:'Coordinated civil, structural and installation works for demanding industrial environments.',proof:'Industrial delivery with rigorous controls.',services:['Pre-engineered buildings','Plant erection','Steel fabrication','Industrial civil works']}),
  'modular-prefab': () => servicePage({crumb:'Capabilities / Modular & Prefab',title:'Modular & Prefab',intro:'Light-gauge steel and prefabricated solutions for operational and workforce needs.',proof:'Faster deployment without compromising control.',services:['Light-gauge steel solutions','Prefabricated offices','Camps']}),

  'green-maramer': () => `${pageHero('Green Maramer','Green Maramer','A leading landscaping, irrigation and plant-nursery business with extensive understanding of Saudi native plants.')}
    <section class="section split">${media('Green Maramer hero landscape')}<div><span class="eyebrow">Introduction</span><h2>Experience in construction, infrastructure and landscape.</h2><p>Green Maramer draws on more than 30 years of construction and infrastructure experience and a highly qualified team with more than 40 years of local and international landscaping expertise.</p><p>Its published mission places the Saudi Green Initiative’s targets at the core of helping advance the Kingdom’s green transformation.</p><div class="actions"><button class="button" data-page="landscape-projects">Explore projects</button><button class="button button-outline" data-page="nurseries">Visit nurseries</button></div><p class="source-note">Source: Green Maramer page on maramer.sa.</p></div></section>
    <section class="section">${sectionHead('Specialist services','From nursery to long-term care')}<div class="grid grid-4">${[['Landscape projects','landscape-projects'],['Nurseries & native plants','nurseries'],['Irrigation systems','irrigation'],['Landscape maintenance','landscape-maintenance']].map((x,i)=>`<article class="card"><span class="number">0${i+1}</span><h3>${x[0]}</h3><p>Specialist teams, materials, installation controls and measurable aftercare.</p><button class="text-button card-link" data-page="${x[1]}">Explore service →</button></article>`).join('')}</div></section>
    <section class="section compact"><div class="stats"><div class="stat"><strong>4</strong><span>Connected service lines</span></div><div class="stat"><strong>KSA</strong><span>Climate-led solutions</span></div><div class="stat"><strong>Native</strong><span>Plant selection focus</span></div><div class="stat"><strong>Lifecycle</strong><span>Maintenance planning</span></div></div></section>
    <section class="section split"><div><span class="eyebrow">Saudi Green Initiative</span><h2>Landscape delivery aligned with national ambition.</h2><p>Feature approved evidence on native planting, water efficiency, biodiversity and greener public spaces.</p><button class="button button-outline" data-page="saudi-green-initiative">Read our approach</button></div>${media('Native plants and public realm')}</section>
    ${deliveryProcess()}${cta()}`,
  'landscape-projects': () => servicePage({crumb:'Green Maramer / Landscape Projects',title:'Landscape Projects',intro:'Hardscape and softscape delivery for public realm, roads, communities and major developments.',proof:'Public spaces made resilient and welcoming.',services:['Hardscape construction','Softscape installation','Public realm interfaces','Landscape establishment'],parent:'green-maramer'}),
  nurseries: () => servicePage({crumb:'Green Maramer / Nurseries',title:'Nurseries & Native Plants',intro:'Plant sourcing, propagation and acclimatisation selected for Saudi landscapes and project programmes.',proof:'The right plants, ready for the right place.',services:['Native plant propagation','Project plant supply','Acclimatisation','Quality and biosecurity'],parent:'green-maramer'}),
  irrigation: () => servicePage({crumb:'Green Maramer / Irrigation',title:'Irrigation Systems',intro:'Water-conscious irrigation networks designed, installed and commissioned for reliable landscape performance.',proof:'Efficient water delivery by design.',services:['Network design coordination','Pumping and controls','Drip and spray systems','Testing and commissioning'],parent:'green-maramer'}),
  'landscape-maintenance': () => servicePage({crumb:'Green Maramer / Maintenance',title:'Landscape Maintenance',intro:'Planned horticultural care, irrigation monitoring and asset upkeep that protect landscape value.',proof:'Landscape quality sustained after handover.',services:['Horticultural care','Irrigation monitoring','Seasonal programmes','Performance reporting'],parent:'green-maramer'}),

  'ongoing-projects': () => projectListing('Ongoing'),
  'completed-projects': () => projectListing('Completed'),

  'company-overview': () => corporatePage({crumb:'About / Company Overview',title:'Company Overview',intro:'Maramer Contracting Co. is a Saudi closed joint-stock company and Class-A contractor headquartered in Riyadh.',heading:'Experience grounded in Saudi Arabia.',points:['Established in 1988','2,500+ workforce','150+ engineers','3,000+ equipment','Branches in Dammam, Jeddah and Tabuk']}),
  'vision-values': () => corporatePage({crumb:'About / Vision, Mission & Values',title:'Vision, Mission & Values',intro:'The principles that guide how Maramer grows, delivers and builds long-term relationships.',heading:'Ambition with clear principles.',points:['Vision 2030 contribution','Client value','Integrity and transparency','Quality and commitment','Sustainability']}),
  history: () => `${pageHero('About / History','History & Milestones','A timeline of Maramer’s growth from its 1988 foundation to a multidisciplinary Saudi contractor.')}<section class="section split"><div><span class="eyebrow">Since 1988</span><h2>Built through consistent delivery.</h2><p>Approved milestones should highlight capability growth, important projects, regional expansion and organisational progress.</p></div><ol class="timeline"><li><strong>1988 · Foundation</strong><span>Maramer established in Saudi Arabia.</span></li><li><strong>Capability expansion</strong><span>Infrastructure, industrial and landscape operations grow.</span></li><li><strong>National portfolio</strong><span>Delivery experience expands across the Kingdom.</span></li><li><strong>2026 · Today</strong><span>A workforce of more than 2,000 supports current programmes.</span></li></ol></section>${profileDownload()}${cta()}`,
  leadership: () => corporatePage({crumb:'About / Leadership',title:'Leadership',intro:'Meet the executives responsible for Maramer’s strategy, governance and operational performance.',heading:'Experienced direction. Clear accountability.',points:['CEO message','Executive leadership','Operational leadership','Governance responsibilities'],mediaLabel:'Leadership portraits'}),
  presence: () => `${pageHero('About / Geographic Presence','Geographic Presence','Maramer supports projects through offices and operational teams across Saudi Arabia.')}<section class="section split">${media('Saudi Arabia locations map')}<div><span class="eyebrow">Kingdom-wide</span><h2>Regional knowledge, central standards.</h2><div class="office-list">${[['Riyadh','Head office and Central Region'],['Dammam','Eastern Region'],['Jeddah','Western Region'],['Tabuk','Northern Region']].map(x=>`<button class="office office-button" data-page="offices"><strong>${x[0]}</strong><span>${x[1]} · View contact details</span></button>`).join('')}</div></div></section>${cta()}`,
  'group-companies': () => corporatePage({crumb:'About / Group Companies',title:'Group Companies',intro:'The 2026 profile identifies specialist businesses supporting construction, landscaping, MEP, recycling, trading, modular buildings and materials supply.',heading:'Connected expertise across complementary sectors.',points:['Maramer Green - nurseries and landscaping','Dawar Al Sharq Ltd. - MEP contractor','Suhul Al-Beeah Ltd. - recycling and city cleaning','WAMCO - Wadi Maramer Trading','UNIFAB Ltd. - modular buildings manufacturer','Lawazem - advanced construction material supply']}),
  certifications: () => `${pageHero('About / Certifications','Certifications & Accreditations','The company profile lists international certifications and includes certificate records for corporate review.')}<section class="section"><div class="grid grid-3">${[['ISO 9001','Management-system certification'],['ISO 45001','Occupational health and safety'],['ISO 18001','Listed in the 2026 company profile'],['ISO 27001','Information security management'],['Class-A','Saudi contractor classification'],['Corporate certificates','Registration and classification records']].map(x=>`<article class="card">${media('Certificate preview')}<span class="tag">Profile-listed</span><h3>${x[0]}</h3><p>${x[1]}. Confirm certificate version and validity before public download.</p><button class="text-button card-link">View document →</button></article>`).join('')}</div><p class="source-note">Source: Maramer Company Profile 2026, pages 2 and 4-6. Certificate validity requires final corporate confirmation.</p></section>${cta()}`,
  'clients-partners': () => `${pageHero('About / Clients & Partners','Clients & Partners','Relationships built through dependable delivery, transparent collaboration and shared standards.')}${clientStrip()}${quote()}${cta()}`,
  downloads: () => `${pageHero('About / Downloads','Downloads','Approved corporate information, certificates, policies and media resources.')}<section class="section"><div class="grid grid-3">${[['Company Profile 2026','Corporate profile · PDF'],['Quality Policy','Policy · PDF'],['HSE Policy','Policy · PDF'],['Environmental Policy','Policy · PDF'],['ISO Certificates','Certificates · ZIP'],['Media Fact Sheet','Media resource · PDF']].map(x=>`<article class="card"><span class="tag">Download</span><h3>${x[0]}</h3><p>${x[1]} · File size and issue date shown when approved.</p><button class="text-button card-link">Download →</button></article>`).join('')}</div></section>`,

  'saudi-green-initiative': () => corporatePage({crumb:'Sustainability / Saudi Green Initiative',title:'Saudi Green Initiative',intro:'How Maramer and Green Maramer can support greener places, responsible delivery and national environmental priorities.',heading:'Practical action aligned with national ambition.',points:['Native planting','Water efficiency','Greener public realm','Biodiversity support']}),
  quality: () => corporatePage({crumb:'Sustainability / Quality',title:'Quality',intro:'A management-led approach to planning, inspection, assurance and continual improvement.',heading:'Quality planned into every work package.',points:['Project quality plans','Material approvals','Inspection and test plans','Nonconformance controls','Handover records']}),
  'health-safety': () => corporatePage({crumb:'Sustainability / Health & Safety',title:'Health & Safety',intro:'Systems, leadership and everyday behaviours designed to protect people across offices and sites.',heading:'Every person. Every task. Every day.',points:['Leadership visibility','Risk assessment','Training and competency','Permit controls','Learning and reporting']}),
  environment: () => corporatePage({crumb:'Sustainability / Environmental Management',title:'Environmental Management',intro:'Site controls for resources, waste, emissions, water, biodiversity and regulatory compliance.',heading:'Environmental commitments made operational.',points:['Environmental planning','Waste management','Resource efficiency','Monitoring and inspections','Corrective action']}),

  news: () => `${pageHero('Media & Insights / News','News & Updates','Company announcements, project milestones, people stories and sustainability updates.')}<section class="section compact"><div class="filter-bar media-filter"><input class="field" placeholder="Search news"><select class="field"><option>All topics</option></select><select class="field"><option>2026</option></select><button class="button">Search</button></div><div class="grid grid-3">${newsItems.map(x=>`<article class="card">${media('News image')}<span class="tag">${x.type}</span><h3>${x.title}</h3><p>${x.date} · 3 min read</p><button class="text-button card-link" data-page="article">Read article →</button></article>`).join('')}</div></section>${newsletter()}`,
  article: () => `${pageHero('Media & Insights / News','Infrastructure programme reaches a new milestone','18 August 2026 · Project update · 4 min read')}${media('Article hero image')}<section class="section"><div class="article-layout"><article><p class="lead">Maramer’s project team has reached a key programme milestone while maintaining its focus on safe execution, quality assurance and coordinated delivery.</p><h2>Coordinated progress</h2><p>This dummy article demonstrates the layout for approved news copy, milestone facts, project context and stakeholder quotations.</p><h2>People and performance</h2><p>The final story should credit the relevant teams, describe measurable outcomes and link readers to the related capability and project pages.</p></article><aside class="card"><strong>Article information</strong><ul class="list-check"><li>Project update</li><li>18 August 2026</li><li>Riyadh, Saudi Arabia</li><li>Share links</li></ul></aside></div></section><section class="section">${sectionHead('Related','More updates')}<div class="grid grid-3">${newsItems.slice(1,4).map(x=>`<article class="card"><span class="tag">${x.type}</span><h3>${x.title}</h3><button class="text-button card-link" data-page="article">Read article →</button></article>`).join('')}</div></section>${newsletter()}`,
  gallery: () => `${pageHero('Media & Insights / Gallery','Gallery','Approved photographs and videos from Maramer’s projects, people and community activities.')}<section class="section compact"><div class="filter-bar media-filter"><input class="field" placeholder="Search gallery"><select class="field"><option>All categories</option></select><select class="field"><option>All years</option></select><button class="button">Filter</button></div><div class="gallery-grid">${Array.from({length:12},(_,i)=>media(`Gallery item ${i+1}`)).join('')}</div></section>`,
  'media-resources': () => `${pageHero('Media & Insights / Resources','Media Resources','Approved company facts, brand assets, leadership information and media contact details.')}<section class="section split"><div><span class="eyebrow">Press kit</span><h2>Accurate resources for media use.</h2><p>Downloads should include version dates, usage guidance and a named route for media enquiries.</p><div class="actions"><button class="button">Download press kit</button><button class="button button-outline" data-page="general-enquiries">Media enquiry</button></div></div>${media('Press kit document previews')}</section><section class="section"><div class="grid grid-3">${[['Company fact sheet','PDF · approved facts'],['Leadership biographies','PDF · approved profiles'],['Brand assets','ZIP · logos and guidance']].map(x=>`<article class="card"><span class="tag">Media download</span><h3>${x[0]}</h3><p>${x[1]}.</p><button class="text-button card-link">Download →</button></article>`).join('')}</div></section>`,

  'life-at-maramer': () => corporatePage({crumb:'Careers / Life at Maramer',title:'Life at Maramer',intro:'A look at Maramer’s teams, working culture, learning opportunities and project environment.',heading:'Grow through meaningful work.',points:['Project exposure','Learning and development','Inclusive teams','Safety-led culture','Employee stories'],mediaLabel:'People at Maramer'}),
  'open-positions': () => templates.careers(),
  'job-detail': () => `${pageHero('Careers / Open Positions','Senior Project Manager','Operations · Riyadh · Full time')}<section class="section"><div class="article-layout"><article><span class="eyebrow">The opportunity</span><h2>Lead multidisciplinary project delivery.</h2><p>This sample role is responsible for programme, commercial, safety, quality and stakeholder performance from mobilisation through handover.</p><h3>Key responsibilities</h3><ul class="list-check"><li>Lead the project delivery team</li><li>Own programme, risk and reporting</li><li>Coordinate client and consultant interfaces</li><li>Maintain QHSE and commercial controls</li></ul><h3>Experience required</h3><ul class="list-check"><li>Relevant engineering or construction degree</li><li>12+ years of major-project experience</li><li>Strong Saudi market and contract knowledge</li><li>Clear leadership and communication skills</li></ul></article><aside class="card"><strong>Role summary</strong><p>Operations<br>Riyadh<br>Full time<br>Reference: MAR-PM-026</p><button class="button" data-page="apply" style="width:100%;margin-top:18px">Apply now</button></aside></div></section>${cta()}`,
  apply: () => `${pageHero('Careers / Apply','Apply for this role','Senior Project Manager · Reference MAR-PM-026')}<section class="section split"><form><span class="eyebrow">Application form</span><h2>Your details</h2><div class="form-grid"><label class="form-group"><span class="form-label">Full name</span><input class="form-control"></label><label class="form-group"><span class="form-label">Email</span><input type="email" class="form-control"></label><label class="form-group"><span class="form-label">Telephone</span><input class="form-control" placeholder="+966"></label><label class="form-group"><span class="form-label">Current location</span><input class="form-control"></label><label class="form-group full"><span class="form-label">CV / résumé</span><input type="file" class="form-control"></label><label class="form-group full"><span class="form-label">Cover note</span><textarea class="form-control"></textarea></label><label class="form-group full"><input type="checkbox"> I agree to the candidate privacy notice.</label><button class="button" type="button">Submit application</button></div></form><aside class="card"><h3>Before you apply</h3><ul class="list-check"><li>Review the role requirements</li><li>Prepare an up-to-date CV</li><li>Use PDF or DOCX format</li><li>Maximum file size: 10 MB</li></ul><p class="note">Applications shown in this wireframe are not submitted.</p></aside></section>`,

  'request-quote': () => enquiryPage('Request a Quote','Tell us about your project opportunity, intended scope, location and programme.','Project type'),
  'tender-procurement': () => enquiryPage('Tender & Procurement','Connect with Maramer’s tender or supply-chain team for invitations, prequalification and supplier enquiries.','Enquiry category'),
  'general-enquiries': () => enquiryPage('General Enquiries','Send a corporate, partnership or other general message to the appropriate team.','Subject'),
  offices: () => `${pageHero('Contact / Offices','Office Locations','Find Maramer’s head office and regional operating presence.')}<section class="section split">${media('Interactive Saudi Arabia office map')}<div class="office-list">${[['Riyadh','PO Box 57644, Riyadh 11584','+966 11 491 0999'],['Dammam','Regional address to be confirmed','Telephone to be confirmed'],['Jeddah','Regional address to be confirmed','Telephone to be confirmed'],['Tabuk','Project support address to be confirmed','Telephone to be confirmed']].map(x=>`<article class="office"><span class="eyebrow">${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p><button class="text-button card-link">Get directions →</button></article>`).join('')}</div></section>`,
  accessibility: () => legalPage('Accessibility Statement','Maramer’s intended approach to making its website usable for the widest practical audience.',[['Our commitment','The website should support keyboard navigation, semantic structure, readable contrast, responsive zoom and meaningful alternative text.'],['Standards','The final build should be reviewed against WCAG 2.2 AA and applicable organisational requirements.'],['Known limitations','Any content or third-party feature that does not fully conform should be recorded with a remediation plan.'],['Feedback','Visitors should be able to report an accessibility barrier through a dedicated contact route.']])
});

// Lowest-level sitemap destinations: each specialist service has a full screen,
// its own hash URL and a route back into the relevant capability family.
Object.entries(serviceRoutes).forEach(([title, slug]) => {
  const isGreen = greenServiceSlugs.includes(slug);
  templates[slug] = () => `${pageHero(`${isGreen ? 'Green Maramer' : 'Capabilities'} / ${title}`,title,`Specialist ${title.toLowerCase()} planning and delivery for projects across Saudi Arabia.`)}
    <section class="section split"><div><span class="eyebrow">Service overview</span><h2>Practical expertise from planning to handover.</h2><p>Maramer combines experienced teams, approved methods, coordinated procurement and disciplined site controls to deliver ${title.toLowerCase()} work safely and efficiently.</p><ul class="list-check"><li>Scope and constructability review</li><li>Programme and resource planning</li><li>Controlled installation and inspection</li><li>Testing, records and handover</li></ul></div>${media(`${title} delivery image`)}</section>
    <section class="section">${sectionHead('Delivery scope','What clients can expect')}<div class="grid grid-4">${[['Plan','Requirements, interfaces and risks'],['Prepare','Resources, materials and approvals'],['Deliver','Supervised execution and coordination'],['Assure','Inspection, testing and close-out']].map((x,i)=>`<article class="card"><span class="number">0${i+1}</span><h3>${x[0]}</h3><p>${x[1]}.</p></article>`).join('')}</div></section>
    <section class="section split">${media(`${title} quality detail`)}<div><span class="eyebrow">Quality & HSE</span><h2>Clear controls at every work front.</h2><p>Method statements, inspection points, competence checks and progress reporting should be tailored to the specific project environment.</p><div class="actions"><button class="button button-outline" data-page="${isGreen ? 'green-maramer' : 'capabilities'}">Back to ${isGreen ? 'Green Maramer' : 'capabilities'}</button><button class="button" data-page="request-quote">Discuss a requirement</button></div></div></section>${cta()}`;
});

Object.assign(templates, {
  vision: () => corporatePage({crumb:'About / Vision',title:'Vision',intro:'Maramer’s long-term ambition for leadership, client value and contribution to Saudi Arabia’s growth.',heading:'To help build the Kingdom’s next chapter.',points:['Sector leadership','National contribution','Responsible growth','Long-term relationships']}),
  mission: () => corporatePage({crumb:'About / Mission',title:'Mission',intro:'How Maramer turns ambition into reliable project delivery and enduring stakeholder value.',heading:'Deliver diverse projects to exacting standards.',points:['Client focus','Quality and safety','Skilled people','Delivery discipline']}),
  'core-values': () => corporatePage({crumb:'About / Core Values',title:'Core Values',intro:'The behaviours expected across every Maramer office, site and relationship.',heading:'Principles visible in everyday decisions.',points:['Integrity','Transparency','Quality','Commitment','Sustainability']}),
  'category-superstructure': () => categoryPage('Superstructure'),
  'category-infrastructure': () => categoryPage('Infrastructure'),
  'category-landscape': () => categoryPage('Landscape'),
  'category-industrial': () => categoryPage('Industrial'),
  'category-modular': () => categoryPage('Modular & Prefab')
});

function categoryPage(category) {
  const pool = projects.filter(x => x.sector.toLowerCase().includes(category.split(' ')[0].toLowerCase()));
  const shown = pool.length ? pool : projects.slice(0,3);
  return `${pageHero(`Projects / ${category}`,`${category} Projects`,`Explore selected ${category.toLowerCase()} work, delivery experience and related capabilities.`)}<section class="section compact"><div class="filter-bar"><input class="field" placeholder="Search ${category.toLowerCase()} projects"><select class="field"><option>All locations</option></select><select class="field"><option>All years</option></select><select class="field"><option>All statuses</option></select><button class="button">Apply</button></div><div class="grid grid-3">${shown.map((x,i)=>`<article class="card project-card">${media(`${category} project ${i+1}`)}<div class="card-body"><span class="tag">${category}</span><h3>${x.name}</h3><p>${x.location} · ${x.status}</p><button class="text-button card-link" data-page="project-detail">View project →</button></div></article>`).join('')}</div></section>${cta()}`;
}

function enquiryPage(title, intro, subjectLabel) {
  return `${pageHero(`Contact / ${title}`,title,intro)}<section class="section split"><form><span class="eyebrow">${title}</span><h2>Send your enquiry</h2><div class="form-grid"><label class="form-group"><span class="form-label">Full name</span><input class="form-control"></label><label class="form-group"><span class="form-label">Work email</span><input type="email" class="form-control"></label><label class="form-group"><span class="form-label">Company</span><input class="form-control"></label><label class="form-group"><span class="form-label">Telephone</span><input class="form-control" placeholder="+966"></label><label class="form-group full"><span class="form-label">${subjectLabel}</span><select class="form-control"><option>Select an option</option><option>New project</option><option>Prequalification</option><option>Supplier enquiry</option><option>Other</option></select></label><label class="form-group full"><span class="form-label">Message</span><textarea class="form-control"></textarea></label><label class="form-group full"><input type="checkbox"> I agree to the privacy notice.</label><button class="button" type="button">Submit enquiry</button></div></form><aside><span class="eyebrow">What happens next</span><h2>Routed to the right team.</h2><ol class="timeline"><li><strong>Submit</strong><span>Your details are securely captured.</span></li><li><strong>Route</strong><span>The enquiry is assigned by type and region.</span></li><li><strong>Review</strong><span>A responsible team member assesses the request.</span></li><li><strong>Respond</strong><span>Maramer contacts you using the details provided.</span></li></ol></aside></section>`;
}

const main = document.querySelector('#main-content');
const device = document.querySelector('#device-frame');

function setPage(id, updateHash = true) {
  if (!templates[id]) id = 'home';
  main.innerHTML = templates[id]();
  document.body.classList.toggle('is-home', id === 'home');
  const parentGroups = {
    capabilities: ['capability-detail','superstructure','infrastructure','industrial','modular-prefab',...Object.values(serviceRoutes).filter(slug=>!greenServiceSlugs.includes(slug))],
    'green-maramer': ['landscape-projects','nurseries','irrigation','landscape-maintenance',...greenServiceSlugs],
    projects: ['project-detail','ongoing-projects','completed-projects','category-superstructure','category-infrastructure','category-landscape','category-industrial','category-modular'],
    sustainability: ['saudi-green-initiative','quality','health-safety','environment'],
    about: ['company-overview','vision-values','vision','mission','core-values','history','leadership','presence','group-companies','certifications','clients-partners','downloads'],
    media: ['news','article','gallery','media-resources'],
    careers: ['life-at-maramer','open-positions','job-detail','apply'],
    contact: ['request-quote','tender-procurement','general-enquiries','offices']
  };
  const parentPage = Object.keys(parentGroups).find(parent => parentGroups[parent].includes(id)) || id;
  document.querySelectorAll('[data-page]').forEach(el => {
    const isPrimary = el.parentElement?.classList.contains('nav-item') || el.parentElement?.id === 'site-links';
    el.classList.toggle('active', el.dataset.page === id || (isPrimary && el.dataset.page === parentPage));
  });
  if (updateHash) history.replaceState(null, '', `#${id}`);
  window.scrollTo({ top: 0, left: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  document.querySelector('#site-links').classList.remove('open');
  document.querySelector('#mobile-menu').setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
  bindPageLinks();
  requestAnimationFrame(initPageInteractions);
}

function bindPageLinks() {
  document.querySelectorAll('[data-page]').forEach(el => {
    el.onclick = () => setPage(el.dataset.page);
  });
}

document.querySelector('#mobile-menu').addEventListener('click', e => {
  document.querySelector('#site-links').classList.toggle('open');
  const isOpen = document.querySelector('#site-links').classList.contains('open');
  e.currentTarget.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});

document.querySelector('.menu-close').addEventListener('click', () => {
  document.querySelector('#site-links').classList.remove('open');
  document.querySelector('#mobile-menu').setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
});

document.querySelector('#language-toggle').addEventListener('click', e => {
  device.classList.toggle('rtl');
  e.currentTarget.textContent = device.classList.contains('rtl') ? 'English' : 'العربية';
  document.documentElement.dir = device.classList.contains('rtl') ? 'rtl' : 'ltr';
});

document.querySelector('#footer-language-toggle').addEventListener('click', () => {
  document.querySelector('#language-toggle').click();
  document.querySelector('#footer-language-toggle').textContent = device.classList.contains('rtl') ? 'English' : 'العربية';
});

const header = document.querySelector('#site-header');
function updateHeader() { header.classList.toggle('scrolled', window.scrollY > 24); }
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

function initPageInteractions() {
  updateHeader();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');
  if (reduceMotion) {
    revealItems.forEach(item => item.classList.add('in-view'));
  } else {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -7% 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  }

  document.querySelectorAll('[data-count]').forEach(counter => {
    const finalValue = Number(counter.dataset.count);
    const prefix = counter.dataset.prefix || '';
    const suffix = counter.dataset.suffix || '';
    if (reduceMotion || finalValue === 1988) return;
    const counterObserver = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      const started = performance.now();
      const duration = 1200;
      const tick = now => {
        const progress = Math.min((now - started) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = `${prefix}${Math.round(finalValue * eased).toLocaleString('en-US')}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.disconnect();
    }, { threshold: .7 });
    counterObserver.observe(counter);
  });

  const capabilityImage = document.querySelector('#capability-image');
  const capabilityCaption = document.querySelector('#capability-caption');
  const capabilityMedia = document.querySelector('.capability-media');
  document.querySelectorAll('.capability-item').forEach(item => {
    const activate = () => {
      if (!capabilityImage || item.classList.contains('active')) return;
      document.querySelectorAll('.capability-item').forEach(other => other.classList.remove('active'));
      item.classList.add('active');
      capabilityMedia.classList.add('changing');
      const nextImage = new Image();
      nextImage.onload = () => {
        capabilityImage.src = item.dataset.capabilityImage;
        capabilityImage.alt = `${item.querySelector('strong').textContent} project photography`;
        capabilityCaption.textContent = item.querySelector('strong').textContent;
        requestAnimationFrame(() => capabilityMedia.classList.remove('changing'));
      };
      nextImage.src = item.dataset.capabilityImage;
    };
    item.addEventListener('pointerenter', activate);
    item.addEventListener('focus', activate);
  });
}

window.addEventListener('hashchange', () => setPage(location.hash.slice(1) || 'home', false));
setPage(location.hash.slice(1) || 'home', false);
