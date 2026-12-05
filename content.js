// Contenu des 4 fiches (le tiroir qui s'ouvre quand on clique sur une carte).
// Les clés ("template-app"…) correspondent aux data-modal des cartes dans index.html.
// Pour modifier un texte : change simplement la phrase entre les guillemets.
// Anglais BRITANNIQUE (organise, centre, customise…). Version française : content-fr.js (à modifier aussi).

const head = (num, part, title, hook) => `
    <div class="m-eyebrow">${num} · ${part}</div>
    <h2>${title}</h2>
    <p class="m-hook">${hook}</p>`;
const stats = (items) => `<div class="m-stats">${items.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>`;
const tags = (items) => `<div class="m-tags">${items.map((t) => `<span>${t}</span>`).join('')}</div>`;
const timeline = (items) => `<div class="m-timeline">${items.map(([d, t, s]) => `<div><small>${d}</small><b>${t}</b><span>${s}</span></div>`).join('')}</div>`;

// Panneau qui s'ouvre quand on clique sur l'avatar (garage)
export const meCard = `
    <div class="m-eyebrow">FOUNDER · CARZERO</div>
    <h2>Tanguy Pavat</h2>
    <p class="m-hook">Born in Steyr, based in Lille, at home in any paddock.</p>
    <div class="m-stats">
        <div><b>Early 2027</b><span>available for a 6-month end-of-studies internship</span></div>
        <div><b>Motorsport management</b><span>the one field I am aiming at</span></div>
    </div>
    <div class="me-sec">Skills</div>
    <div class="m-tags"><span>Logistics &amp; planning</span><span>Process automation</span><span>App development</span><span>Team coordination</span><span>Data &amp; reporting</span></div>
    <div class="me-sec">Languages</div>
    <div class="m-tags"><span>French · native</span><span>English · fluent</span><span>German · conversational</span><span>Lithuanian · basic</span></div>
    <div class="me-sec">Tools</div>
    <div class="m-tags"><span>Flutter</span><span>Supabase</span><span>Google Apps Script</span><span>Glide</span><span>Excel</span><span>Trello</span><span>Xero</span></div>
    <a class="m-link" href="mailto:tanguypavat8@gmail.com">Get in touch →</a>
    <a class="m-link" href="https://www.linkedin.com/in/tanguy-pavat" target="_blank" rel="noopener">LinkedIn ↗</a>
    <a class="m-link" href="docs/CV_Tanguy_Pavat.pdf" target="_blank" rel="noopener">Download CV ↓</a>
`;

export const panelsData = {

    // 01 · Moteur
    'template-app': `
        ${head('01', 'ENGINE', 'Building CarZero', 'A logistics app for rally teams, built from scratch.')}
        ${stats([
            ['5 rallies', 'run with CarZero so far'],
            ['60+ people', 'using the app across those rallies'],
            ['30 pages', 'of PDF schedules replaced']
        ])}
        <p>The engine of my journey so far: my own logistics app for motorsport.</p>
        <p>With the support of <strong>WRC driver Hayden Paddon</strong>, I set out to replace the 30-page PDF schedule files that rally teams still rely on. In the digital age, even top-tier racing teams still use this kind of tool. So I used a no-code tool called Glide to handle the logistics of a few rallies during my time at the company, while coding the same app with a much broader vision: bringing it to market.</p>
        <p>That app became <strong>CarZero</strong>: a simple, easy-to-use and fully customisable solution for rally teams. Building it meant spending hours testing and talking with mechanics, drivers and managers, to make sure it meets everyone's needs.</p>
        <p>So far, CarZero has run <strong>5 rallies</strong>, with more than <strong>60 people</strong> using it. It is available on the App Store and Google Play, used by PRG, and will be used by Overdrive Racing from next season.</p>
        <div class="m-sec">The problem: messages everywhere</div>
        <video class="m-video" controls muted playsinline preload="none" poster="photos/carzero-notifications.jpg" src="photos/carzero-notifications.mp4"></video>
        <div class="m-sec">The app</div>
        <div class="m-photos m-phones"><img src="photos/app-home.png" alt="CarZero: home" loading="lazy"><img src="photos/app-schedule.png" alt="CarZero: schedule" loading="lazy"><img src="photos/app-cars.png" alt="CarZero: cars" loading="lazy"><img src="photos/app-places.png" alt="CarZero: locations" loading="lazy"></div>
        <p class="m-note">App screenshots with demo data.</p>
        ${tags(['Flutter', 'Supabase', 'Glide', 'Product design'])}
        <div class="m-stores"><a href="https://apps.apple.com/app/carzero/id6833532484" target="_blank" rel="noopener"><img class="m-store-apple" src="assets/badges/app-store-en.svg" alt="Download on the App Store"></a><a href="https://play.google.com/store/apps/details?id=com.carzero.app&hl=en" target="_blank" rel="noopener"><img class="m-store-google" src="assets/badges/google-play-en.png" alt="Get it on Google Play"></a></div>
        <a class="m-link" href="https://carzeroapp.com" target="_blank" rel="noopener">Visit carzeroapp.com ↗</a>
    `,

    // 02 · Aileron avant
    'template-canada': `
        ${head('02', 'FRONT WING', 'International Experience', 'From Montreal at 15 to New Zealand with a WRC team.')}
        ${stats([
            ['15', 'years old for my first work trip abroad, alone'],
            ['23', 'countries visited'],
            ['5 months', 'of daily English in New Zealand']
        ])}
        <p>Like a front wing setting the direction of the airflow, my time abroad set the direction of my ambitions very early on.</p>
        <p>At 15, I set out on my own to develop my international skills, working at the Montreal Skeet Club in July and August 2019. I learned how to manage groups of international tourists, developed a high degree of independence, and took the initiative on a facility spanning several dozen hectares.</p>
        <p>That experience gave me the confidence never to be daunted by the prospect of working abroad, and to spend months in Lithuania and in <strong>New Zealand with Hayden Paddon</strong>.</p>
        ${timeline([
            ['JUL – AUG 2019 · CANADA', 'Club Employee', 'Montreal Skeet Club'],
            ['2024 – 2025 · LITHUANIA', 'Management internship (Jun – Jul 2024) and Erasmus+ year', 'Zala Arms · Vilnius University'],
            ['APR – AUG 2026 · NEW ZEALAND', 'Management Intern', 'Paddon Racing Group, Cromwell']
        ])}
        <a class="m-link" href="#" data-goto="front">See it on the globe →</a>
    `,

    // 03 · Roues
    'template-tracker': `
        ${head('03', 'WHEELS', 'Workshop Systems', 'Making the workshop move as fast as the car.')}
        ${stats([
            ['~20 h', 'saved every month in the workshop'],
            ['1 h', 'to review the team\'s timesheets, instead of a full day'],
            ['~10 h', 'saved each month by the order tracker']
        ])}
        <p>Where all the work meets the road: a workshop only performs if every order reaches the right person at the right time.</p>
        <p>At Paddon Racing Group, I overhauled management procedures and built a <strong>job tracking system</strong> and a <strong>workshop order tracker</strong> that streamlined technical workflows.</p>
        <p>These tools rely on custom <strong>Google Apps Script</strong> and Chrome extensions: they connect the management tools to each other and remove administrative friction in the workshop. Reviewing the team's timesheets now takes one hour instead of a full day (about 8 hours saved a month), the order tracker saves around 10 hours a month, and deliveries with <strong>NZ Couriers</strong> save about 2 more.</p>
        <p>I also created an automated <strong>Excel cost template</strong> that produces customer quotes.</p>
        ${tags(['Google Apps Script', 'Chrome extensions', 'Excel', 'Process automation'])}
    `,

    // 04 · Aileron arrière
    'template-leader': `
        ${head('04', 'REAR WING', 'Class Representative', 'Spokesperson of the Master\'s in International Sport Administration.')}
        ${stats([
            ['7 days', 'a week as the class\'s main contact'],
            ['SUAPS', 'student representative on the Sports Council'],
            ['University of Lille', 'Master 2, International Sport Administration']
        ])}
        <p>Like a rear wing keeping the car stable at speed, a class needs someone who keeps people and information connected.</p>
        <p>As class representative, I am the main contact between students and teaching staff. I relay every document and piece of information, organise the class's events, and handle diplomacy between students and lecturers, helping anyone who needs support, at any time.</p>
        <p>I also represent students on the Sports Council (SUAPS) of the University of Lille, championing the cohort's projects to the administration.</p>
        ${tags(['Diplomacy', 'Communication', 'Event organisation', 'Representation'])}
    `
};

// Version courte, affichée sur le grand écran du garage quand on clique sur une boîte.
// (la fiche complète ci-dessus s'ouvre avec "Full story")
export const screenData = {
    'template-app': {
        eyebrow: '01 · ENGINE', title: 'Building CarZero',
        hook: 'A logistics app for rally teams, built from scratch.',
        stats: [['5 rallies', 'run with CarZero so far'], ['60+ people', 'using the app across those rallies'], ['iOS & Android', 'used by PRG, then Overdrive Racing']],
        text: 'With the support of WRC driver Hayden Paddon, I set out to replace the 30-page PDF schedules that rally teams still rely on. That became CarZero: a simple, fully customisable solution, tested with mechanics, drivers and managers.',
        tags: ['Flutter', 'Supabase', 'Glide', 'Product design'],
        images: ['photos/app-home.png', 'photos/app-schedule.png'],   // captures de l'app (portrait) à mettre dans le dossier photos
        link: { label: 'carzeroapp.com ↗', href: 'https://carzeroapp.com' }
    },
    'template-canada': {
        eyebrow: '02 · FRONT WING', title: 'International Experience',
        hook: 'From Montreal at 15 to New Zealand with a WRC team.',
        stats: [['15', 'years old for my first work trip abroad, alone'], ['23', 'countries visited'], ['5 months', 'of daily English in New Zealand']],
        text: 'Montreal Skeet Club (2019), a management internship and an Erasmus+ year in Lithuania (2024-2025), then Paddon Racing Group in Cromwell, New Zealand (April to August 2026).',
        tags: ['Canada', 'Lithuania', 'New Zealand'],
        goto: 'front'
    },
    'template-tracker': {
        eyebrow: '03 · WHEELS', title: 'Workshop Systems',
        hook: 'Making the workshop move as fast as the car.',
        stats: [['~20 h', 'saved every month in the workshop'], ['1 h', 'to review timesheets, instead of a full day'], ['~10 h', 'saved each month by the order tracker']],
        text: 'At Paddon Racing Group, I built a job tracking system, a workshop order tracker and a timesheet review tool. Together with smoother NZ Couriers deliveries, they save the workshop about 20 hours a month.',
        tags: ['Google Apps Script', 'Chrome extensions', 'Excel', 'Process automation']
    },
    'template-leader': {
        eyebrow: '04 · REAR WING', title: 'Class Representative',
        hook: "Spokesperson of the Master's in International Sport Administration.",
        stats: [['7 days', "a week as the class's main contact"], ['SUAPS', 'student representative on the Sports Council'], ['University of Lille', 'Master 2, International Sport Administration']],
        text: 'Main contact between students and teaching staff: I relay every document, organise the class events and handle diplomacy between students and lecturers.',
        tags: ['Diplomacy', 'Communication', 'Event organisation', 'Representation']
    }
};
