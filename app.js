const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const resume = 'Dylan_Ma_Resume.pdf', linkedin = 'https://www.linkedin.com/in/dylan-ma-30100a295/', email = 'dylan_ma@brown.edu';
const projects = [
    { id: 'simplefish', name: 'SimpleFish', type: 'Chess engine', tech: 'Java · React · TypeScript · Supabase', url: 'https://simplefishchess.vercel.app/', repo: 'https://github.com/dylanma13/simplefish', more: 'Designed a custom 2800 ELO chess engine in Java and compiled it to WebAssembly so it can analyze a game right in the browser. It searches ahead with alpha-beta pruning, efficiently updatable neural networks, and iterative deepening, then explains the ideas behind candidate moves in plain English.', color: '#aecd87' },
    { id: 'geoai', name: 'GeoAI', type: 'Computer vision', tech: 'Python · PyTorch · OpenVINO', repo: 'https://github.com/dylanma13/geoai', more: 'Developed a computer vision image geolocation system using deep neural networks and multi-view ensemble learning, based on nearly 5 million images. GeoAI looks for objects, lettering and landscape clues, then maps its guesses onto a globe. The model reached a median error of 41.71 km in street-view evaluation.', color: '#9eafff' },
    { id: 'nolimit', name: 'NoLimit', type: 'Poker trainer', tech: 'Docker · Spring Boot · Spring Security', url: 'https://nolimitpoker.vercel.app/', repo: 'https://github.com/dylanma13/pokergto', more: 'I built NoLimit to make learning GTO easy. The game theory solver is my own, based on Monte Carlo equity simulation, Counterfactual Regret Minimization, and expected value calculations. I used Docker for containerization, Spring Boot for the backend, and Spring Security for authentication.', color: '#ff8e78' },
    { id: 'othello', name: 'Othello', type: 'CS15 final project', tech: 'Java · JavaFX · Minimax', more: 'Using Java and JavaFX, I developed a version of the board game Othello. I added human vs human, human vs computer, and computer vs computer modes, using minimax algorithms and recursion to simulate AI.', color: '#79d7ab' },
    { id: 'neurofy', name: 'Neurofy', type: 'Machine learning research', tech: 'Python · TensorFlow · NLTK · Librosa · React', more: 'I developed a multimodal deep learning system for neurodegenerative disease detection based on linguistic and acoustic features. I integrated my research into a React-based web application and worked with local organizations to provide AI-powered support for 400+ patients.', color: '#a5ccde' }
];
const icons = {
    mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
    code: '<path d="m7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18"/>',
    doc: '<path d="M6 2h8l5 5v15H5V2z M14 2v6h5 M9 12h6 M9 16h6"/>',
    pause: '<path stroke-width="3.4" d="M8 5v14M16 5v14"/>',
    play: '<path fill="currentColor" d="M6 4v16l13-8z"/>',
    close: '<path d="m5 5 14 14M19 5 5 19"/>',
    flag: '<path d="M7 20V3l12 4-12 4M3 21h11"/><circle cx="19" cy="18" r="2"/>',
    moon: '<path d="M21 13A9.2 9.2 0 0 1 11 3a9.2 9.2 0 1 0 10 10Z"/>',
    book: '<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
    pc: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4 0v-4"/>',
    pin: '<path d="M12 22C8 16 4 13 4 9a8 8 0 0 1 16 0c0 4-4 7-8 13Z"/><circle cx="12" cy="9" r="2.7"/>',
    in: '<path fill="currentColor" stroke="none" d="M4 2Q2 2 2 4v16q0 2 2 2h16q2 0 2-2V4q0-2-2-2ZM5 9h3v10H5Zm1.5-4a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 1 1 0-3.4zM10 9h2.9v1.4c1.4-2.4 6.1-2.5 6.1 2.4V19h-3v-5.2c0-2.8-3-2.6-3 .1V19h-3Z" fill-rule="evenodd"/>'
};
const icon = k => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`;
const out = (url, label, cls = '', accessibleName = url === linkedin ? 'LinkedIn' : url === resume ? 'Résumé' : label) => `<a class="${cls}" aria-label="${accessibleName}" href="${url}" target="_blank" rel="noopener">${label}</a>`;
const contacts = () => `${out(resume, icon('doc') + 'Résumé', 'resume')}${out(linkedin, icon('in') + '<span>LinkedIn</span>', 'social')}<a class="social" aria-label="Email" href="mailto:${email}">${icon('mail')}<span>Email</span></a>`;
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
const toolbar = () => `<button data-action="pause" class="pause">${pauseText()}</button>`;
const pauseText = () => icon(paused ? 'play' : 'pause') + (paused ? 'Play demos' : 'Pause demos');
function tick() { updateDesktop(); let stamp = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }).format(new Date()); $$('time').forEach(t => t.textContent = stamp); }
setInterval(tick, 10000);
function media(p, controls = false) {
    if (p.id === 'neurofy') {
        const image = '<img class="board" src="neurofy.png" alt="Neurofy science fair board on neurodegenerative disease detection and cognitive support" width="2048" height="1536">';
        return controls ? `<a class="board-link" href="neurofy.png" target="_blank" rel="noopener" aria-label="View full-size Neurofy research board">${image}<span>View full size</span></a>` : image;
    }
    return `<video ${controls ? 'controls' : ''} muted playsinline loop preload="metadata" poster="${p.id}.jpg" aria-label="${p.name} demo">
   <source src="${p.id}.mp4" type="video/mp4"><source src="${p.id}.webm" type="video/webm">
  </video>`;
}
function projectLinks(p) {
    const demo = p.url ? out(p.url, 'Try ' + p.name, 'go') : '';
    const repo = p.repo ? out(p.repo, icon('code') + 'GitHub', 'btn', p.name + ' on GitHub') : '';
    return demo + repo;
}
const about = () => `<div class="profile"><img class="hill" alt="Blue ink sketch of College Hill" src="hill.png"><h2 >About me</h2><p>I’m Dylan, a first-year at Brown studying applied math and computer science. I’m interested in what a model can explain about its decisions, especially when I disagree with its next chess move.</p><p>Off the board, I play <button class="inline" data-open="golf">competitive golf ${icon('flag')}</button>.</p><div class="links">${contacts()}</div></div>`;
function projectFolder() {
    return `<div class="folder"><h1>Dylan Ma</h1><p>Applied Math &amp; Computer Science at Brown</p>
 <nav class="tiles" aria-label="Project shortcuts">${projects.map((p, i) => `<a class="tile" href="#${p.id}" style="--tint:${p.color}">${pixel(i)}<span>${p.name}</span></a>`).join('')}</nav></div>
 <div class="statusbar"><span>5 projects</span><a href="#work">View all ↓</a></div>`;
}
const pixel = i => `<svg class="pixel" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true" stroke="#1a2038" stroke-width="1.4">${[
    "<g stroke=\"none\"><path fill=\"#1a2038\" d=\"M3 22v-4h2v-2h2v-2h2v-2H8v1H6v1H3v-1H1V9h1V8h1V7h1V6h1V5h1V2h2v1h2V2h2v1h3v1h2v2h2v3h1v8h1v1h1v4z\"/><path fill=\"#fffbdf\" d=\"M3 12V9h1V8h1V7h1V6h2V4h1v1h2V4h3v1h2v2h1v3h1v7H8v-1h2v-2h1v-4H8v1H6v1zM5 19h15v2H5z\"/><path fill=\"#c29e76\" d=\"M14 6h2v1h1v3h1v7H9v-1h4v-2h1v-4h-1V8h1zM5 20h15v1H5z\"/><path fill=\"#1a2038\" d=\"M7 7h2v2H7zM3 10h1v1H3zM12 4h2v1h-2zM14 5h2v1h-2z\"/></g>",
    "<g stroke=\"none\"><path fill=\"#1a2038\" d=\"M8 1h8v1h2v1h2v2h1v1h1v2h1v8h-1v2h-1v1h-1v2h-2v1h-2v1H8v-1H6v-1H4v-2H3v-1H2v-2H1V8h1V6h1V5h1V3h2V2h2z\"/><path fill=\"#3e9dff\" d=\"M8 3h8v1h2v1h1v2h1v2h1v6h-1v2h-1v2h-2v1h-2v1H9v-1H7v-1H5v-2H4v-2H3V9h1V7h1V5h1V4h2z\"/><path fill=\"#265ac3\" d=\"M18 7h2v2h1v6h-1v2h-1v2h-2v1h-2v1H9v-1H7v-1h7v-2h2v-2h2z\"/><path fill=\"#8ee885\" d=\"M8 3h4v2h-2v2H8v2h3v2h2v2h2v2h-2v2h-2v2H9v-4H7v-3H5v-2H3V9h1V7h1V5h1V4h2zM15 4h3v1h1v2h1v2h-2v2h-3V8h-2V6h2zM18 14h2v2h-2z\"/><path fill=\"#d9ffb6\" d=\"M6 5h3v1H7v2H5V6h1z\"/><path fill=\"#eafaff\" d=\"M9 4h3v1H9zm-4 5h1v1H5z\"/></g>",
    "<g stroke=\"none\"><path fill=\"#1a2038\" d=\"M1 6h2V5h5V2h1V1h13v1h1v17h-1v1h-6v2h-1v1H2v-1H1z\"/><path fill=\"#ff6668\" d=\"M3 7h11v14H3z\"/><path fill=\"#fff2da\" d=\"M4 9h1v10h2v1H4z\"/><path fill=\"#1a2038\" d=\"M7 4h15v16H7z\"/><path fill=\"#fffcf2\" d=\"M9 3h12v15H9z\"/><path fill=\"#d4cce1\" d=\"M20 3h1v15H9v-1h11z\"/><path fill=\"#ed414e\" d=\"M14 6h2v2h2v2h1v1h-1v2h-2v2h-2v-2h-2v-2h-1v-1h1V8h2zM10 4h2v2h-2zm8 11h2v2h-2z\"/></g>",
    "<g stroke=\"none\"><path fill=\"#192139\" d=\"M1 1h22v22H1z\"/><path fill=\"#2bab79\" d=\"M3 3h18v18H3z\"/><path fill=\"#70d495\" d=\"M3 3h9v9H3zm9 9h9v9h-9z\"/><path fill=\"#175961\" d=\"M11 3h1v8h9v1h-9v9h-1v-9H3v-1h8z\"/><g transform=\"translate(4 4)\"><path fill=\"#176651\" d=\"M1 2h5v5H1z\"/><path fill=\"#fff9e9\" d=\"M1 0h4v1h1v4H5v1H1V5H0V1h1z\"/><path fill=\"#c5c7d1\" d=\"M1 1h3v1H2v1H1z\"/></g><g transform=\"translate(13 4)\"><path fill=\"#176651\" d=\"M1 2h5v5H1z\"/><path fill=\"#222239\" d=\"M1 0h4v1h1v4H5v1H1V5H0V1h1z\"/><path fill=\"#4e5970\" d=\"M1 1h3v1H2v1H1z\"/></g><g transform=\"translate(4 13)\"><path fill=\"#176651\" d=\"M1 2h5v5H1z\"/><path fill=\"#222239\" d=\"M1 0h4v1h1v4H5v1H1V5H0V1h1z\"/><path fill=\"#4e5970\" d=\"M1 1h3v1H2v1H1z\"/></g><g transform=\"translate(13 13)\"><path fill=\"#176651\" d=\"M1 2h5v5H1z\"/><path fill=\"#fff9e9\" d=\"M1 0h4v1h1v4H5v1H1V5H0V1h1z\"/><path fill=\"#c5c7d1\" d=\"M1 1h3v1H2v1H1z\"/></g></g>",
    "<g stroke=\"none\"><path fill=\"#1a2038\" d=\"M1 4h1V3h1V2h18v1h1v1h1v16h-1v1h-1v1H3v-1H2v-1H1z\"/><path fill=\"#715ac9\" d=\"M3 4h18v16H3z\"/><path fill=\"#bda4ff\" d=\"M3 4h18v1H3zM3 5h1v14H3z\"/><path fill=\"#4c359b\" d=\"M20 5h1v15H3v-1h17z\"/><path fill=\"#fffdf5\" d=\"M4 11h3V9h1V7h2v3h1v3h1v2h1v-4h1V9h2v2h1v1h3v2h-4v-1h-1v2h-1v2h-3v-2h-1v-2H9v-2H8v2H4z\"/></g>",
    '<path fill="#f3bb49" d="M1 5h8l3 3h10v13H1Z"/><path fill="#ffdf7a" d="M1 10h22l-2 11H1Z"/>',
    '<path fill="white" d="M4 1h11l5 5v17H4Z"/><path d="M7 9h10M7 13h10M7 17h6M15 1v5h5"/>',
    '<path fill="#fafaf2" d="M2 5h20v15H2Z"/><path fill="#a4c5fd" d="M2 5l10 9L22 5Z"/>',
    '<path fill="#82e0a6" d="M1 17h22v5H1z"/><path fill="#ff7560" d="M9 18V2l11 4-11 5Z"/>',
    '<path fill="#d1dbfd" d="M2 2h20v16H2Z M7 21h10v2H7Z"/><path d="M6 6h12v8H6z" fill="#75d7ff"/><path d="M9 8v2m6-2v2m-5 2h4"/>'
][i]}</svg>`;
const read = (k, fallback) => { try {
    return JSON.parse(localStorage.getItem('desk:' + k)) ?? fallback;
}
catch {
    return fallback;
} };
const save = (k, v) => { try {
    localStorage.setItem('desk:' + k, JSON.stringify(v));
}
catch { } };
const linked = '<svg class="pixel" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 2h18v20H3z" fill="#2374bc" stroke="#17192a" stroke-width="1.5"/><path fill="#fff" d="M6 6h3v3H6zm0 5h3v8H6zm5 0h3v1l1-1h3v2h1v6h-3v-5h-2v5h-3z"/></svg>';
const sun = '<svg viewBox="0 0 24 24" class="pixel" fill="#ffbb42" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="5.6"/><path d="M12 0v4m0 16v4M0 12h4m16 0h4M3 3l3 3m12 0 3-3M3 21l3-3m12 0 3 3"/></svg>';
function detail(p) {
    const links = projectLinks(p);
    return `<div class="detail">
  <header><h2>${p.name}</h2><small>${p.type}</small></header>
  <div class="player" data-media="${p.id}">${media(p, true)}</div>
  <div class="description"><p>${p.more}</p><div class="meta"><small>${p.tech}</small>${links ? `<div class="actions">${links}</div>` : ''}</div></div>
 </div>`;
}
const apps = {
    projects: { title: 'Projects', pic: pixel(5), render: projectFolder },
    about: { title: 'About me', pic: pixel(9), render: about },
    resume: { title: 'Résumé', pic: pixel(6), render: () => `<div class="pdfbar">${out(resume, 'Open PDF', 'btn')}<a class="go" href="${resume}" download>Download PDF</a></div><a class="paper" href="${resume}" target="_blank" rel="noopener"><img alt="Dylan Ma’s résumé. Open the accessible PDF." src="resume.png"></a>` },
    email: { title: 'Email', pic: pixel(7), render: () => `<section class="letter"><h2>Get in touch</h2><p>${email}</p><div class="links"><a class="go" href="mailto:${email}">Write email</a><button class="btn" data-action="copy">Copy email</button>${out(linkedin, 'LinkedIn')}</div></section>` },
    linkedin: { title: 'LinkedIn', pic: linked, url: linkedin },
    golf: { title: 'Fairway.exe', pic: pixel(8), render: () => '' }
};
const shortcuts = Object.keys(apps);
projects.forEach((p, i) => apps[p.id] = { title: p.name, pic: pixel(i), render: () => detail(p) });
const shortcut = (id, cls = '') => {
    const a = apps[id], content = a.pic + '<span>' + a.title + '</span>';
    return a.url ? `<a draggable="false" data-id="${id}" class="${cls}" href="${a.url}" target="_blank" rel="noopener">${content}</a>` : `<button data-id="${id}" class="${cls}" data-open="${id}">${content}</button>`;
};
function gallery() {
    return `<section tabindex="-1" id="work" aria-label="Project gallery">
 <div class="archive"><header><h2>Selected projects</h2>${toolbar()}</header>
 ${projects.map((p, i) => `<article id="${p.id}" tabindex="-1" aria-label="${p.name}">
  <button class="cover" data-detail="${i}" data-media="${p.id}" aria-label="View ${p.name} details">${media(p)}<span class="hover">View project</span></button>
  <div><small>${p.type}</small><h3>${p.name}</h3><p>${p.more}</p>
  <div class="actions"><button class="btn" data-detail="${i}">${i === 4 ? 'Research board' : 'Details'}</button>${projectLinks(p)}</div></div>
 </article>`).join('')}
 <footer><div class="contact-name"><strong>Dylan Ma</strong></div><div class="links">${contacts()}</div><button class="btn" data-action="top">Back to desktop</button></footer></div></section>`;
}
$('#site').innerHTML = `<main><section id="desktop" aria-label="Dylan Ma's desktop">
 <nav id="icons" aria-label="Desktop shortcuts">${shortcuts.map(id => shortcut(id, 'shortcut')).join('')}</nav>
 <div id="windows"></div></section>${gallery()}</main>
 <nav id="startMenu" hidden aria-label="Desktop menu"><strong>Dylan Ma</strong>${shortcuts.map(id => shortcut(id)).join('')}
 <hr><button data-action="browse">All projects</button><button data-action="arrange">Arrange windows</button><button data-action="reset">Reset icon positions</button></nav>
 <div id="bar"><button id="start" aria-label="Start" aria-controls="startMenu" aria-expanded="false" data-action="start">${pixel(9)}<span>Start</span></button>
 <nav id="tasks" aria-label="Open windows"></nav>
 <button class="system sound" data-action="sound" title="Ambient sound" aria-label="Ambient sound"></button>
 <button class="sky" data-action="light" aria-label="Night wallpaper"></button>
 <div class="clock"><span>Providence, RI</span><time></time></div>
 <button class="peek" data-action="peek" title="Show desktop" aria-label="Show desktop"></button></div>`;
const desktop = $('#desktop'), taskbar = $('#tasks'), menu = $('#startMenu');
const mobile = matchMedia('(max-width:760px)'), narrow = matchMedia('(max-width:384px)');
const localParts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', month: 'numeric', hour: 'numeric', hourCycle: 'h23' });
function providence(now) {
    const parts = Object.fromEntries(localParts.formatToParts(now).map(({ type, value }) => [type, Number(value)]));
    const month = parts.month;
    return { scene: month <= 2 || month === 12 ? 'snow' : month <= 8 ? 'green' : 'gates', night: parts.hour >= 19 || parts.hour < 7 };
}
let level = Number(read('ambienceLevel', 40));
if (!(level >= 1 && level <= 100))
    level = 40;
let scene, dark, nightOverride;
function updateDesktop(now = new Date()) {
    const here = providence(now);
    const next = here.scene;
    if (nightOverride === here.night)
        nightOverride = undefined;
    const night = nightOverride ?? here.night;
    if (next === scene && night === dark)
        return;
    scene = next;
    dark = night;
    document.body.classList.toggle('dark', dark);
    const b = $('.sky');
    b.innerHTML = dark ? icon('moon') : sun;
    b.title = 'Switch to ' + (dark ? 'day' : 'night');
    b.setAttribute('aria-pressed', dark);
    document.documentElement.style.setProperty('--wall', 'url(' + scene + '.png)');
    document.body.dataset.scene = scene;
    ambience.update();
    paintSound();
}
function paintSound() {
    const b = $('.sound'), audible = ambience.enabled;
    b.setAttribute('aria-pressed', audible);
    b.title = (audible ? 'Mute' : 'Play') + ' ambient sound · ' + ambience.label;
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 9h5l5-5v16l-5-5H2Z" fill="${audible ? '#7db8ef' : 'none'}"/>${audible ? '<path d="M15 8q4 4 0 8M18 5q7 7 0 14"/>' : '<path d="M16 9l6 6m0-6-6 6"/>'}</svg>`;
}
document.addEventListener('visibilitychange', () => { if (!document.hidden)
    tick(); });
tick();
function toggleMenu(on = menu.hidden) { menu.hidden = !on; $('#start').setAttribute('aria-expanded', on); }
function goTop() { if (window.scrollY)
    window.scrollTo({ top: 0, behavior: 'instant' }); }
const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
const wins = new Map();
let z = 1, front = '', hiddenGroup = [];
function focusApp(id) {
    const w = wins.get(id);
    if (!w || w.hidden)
        return;
    if (fairway.active && id !== 'golf')
        return;
    if (front === id && w.classList.contains('active'))
        return;
    front = id;
    w.style.zIndex = ++z;
    for (let [k, item] of wins) {
        item.classList.toggle('active', k === id);
        item.task.setAttribute('aria-pressed', k === id);
    }
    w.task.scrollIntoView({ inline: 'nearest', block: 'nearest' });
}
function backApp() {
    const items = [...wins.values()].filter(w => !w.hidden).sort((a, b) => b.style.zIndex - a.style.zIndex);
    front = '';
    if (items.length)
        focusApp(items[0].dataset.id);
}
function minimize(id) {
    if (id === 'golf')
        fairway.pause();
    const w = wins.get(id);
    w.hidden = true;
    w.classList.remove('active');
    w.task.setAttribute('aria-pressed', 'false');
    w.task.classList.add('resting');
    if (front === id)
        backApp();
    syncMedia();
}
function closeApp(id) {
    if (id === 'golf')
        fairway.destroy();
    const w = wins.get(id);
    w.task.remove();
    w.remove();
    wins.delete(id);
    hiddenGroup = hiddenGroup.filter(k => k !== id);
    if (front === id)
        backApp();
    syncMedia();
}
function maximize(w) {
    const full = w.classList.toggle('full');
    const b = w.querySelector('[data-window="max"]');
    b.title = (full ? 'Restore ' : 'Maximize ') + apps[w.dataset.id].title;
    b.setAttribute('aria-label', b.title);
    b.textContent = full ? '❐' : '□';
    if (!full)
        position(w);
}
function position(w, coords) {
    if (w.dataset.id === 'golf' || w.hidden || w.classList.contains('full'))
        return;
    let width = desktop.clientWidth, height = desktop.clientHeight;
    const [x, y] = coords || w.anchor || [.5, .48];
    w.anchor = [x, y];
    w.style.left = Math.round(Math.max(0, width - w.offsetWidth) * x) + 'px';
    const room = Math.max(0, height - w.offsetHeight);
    let top = Math.round(room * y);
    if (mobile.matches && w.dataset.id === 'projects' && !w.moved)
        top = clamp(Math.max(top, narrow.matches ? 151 : 86), 0, room);
    w.style.top = top + 'px';
}
function arrange() {
    if (fairway.active)
        minimize('golf');
    let items = [...wins.values()].filter(w => !w.hidden);
    items.forEach((w, i) => {
        if (w.classList.contains('full'))
            maximize(w);
        w.moved = false;
        w.style.width = w.style.height = '';
        if (!mobile.matches && items.length === 2) {
            w.style.width = '48.5%';
            position(w, [i ? .975 : .025, .35]);
        }
        else
            position(w, items.length === 1 ? [.5, .48] : [.15 + .7 * (i % 4) / 3, .12 + .7 * (i % 4) / 3]);
    });
}
function openApp(id) {
    if (!apps[id])
        return;
    if (id !== 'golf' && fairway.active)
        minimize('golf');
    goTop();
    toggleMenu(false);
    const a = apps[id];
    let w = wins.get(id);
    if (!w) {
        w = document.createElement('section');
        w.className = 'window ' + id;
        w.dataset.id = id;
        w.setAttribute('aria-label', a.title + ' window');
        w.innerHTML = `<div class="handle">${a.pic}<strong>${a.title}</strong>
  <button data-window="min" title="Minimize ${a.title}" aria-label="Minimize ${a.title}">−</button>
  <button data-window="max" title="Maximize ${a.title}" aria-label="Maximize ${a.title}">□</button>
  <button data-window="close" title="Close ${a.title}" aria-label="Close ${a.title}">×</button></div>
  <div class="content">${a.render()}</div><div class="resize" aria-hidden="true"></div>`;
        $('#windows').append(w);
        const t = document.createElement('button');
        t.dataset.task = id;
        t.title = a.title;
        t.setAttribute('aria-label', a.title);
        t.innerHTML = a.pic + '<span>' + a.title + '</span>';
        taskbar.append(t);
        w.task = t;
        const n = [...wins.values()].filter(win => !win.hidden).length;
        wins.set(id, w);
        if (id === 'golf')
            fairway.mount(w);
        position(w, mobile.matches ? [.5, .42 + n % 3 * .17] : [[.46, .44], [.73, .33], [.26, .65], [.75, .73], [.22, .16]][n % 5]);
        const handle = w.querySelector('.handle');
        handle.ondblclick = e => { if (!e.target.closest('button'))
            maximize(w); };
        moveable(handle, w, 'window');
        moveable(w.querySelector('.resize'), w, 'resize');
        w.addEventListener('pointerdown', () => focusApp(id), true);
        w.addEventListener('focusin', () => focusApp(id));
        new ResizeObserver(() => { if (!w.moving && w.isConnected)
            position(w); }).observe(w);
    }
    else {
        w.hidden = false;
        w.task.classList.remove('resting');
        position(w);
    }
    focusApp(id);
    syncMedia();
    if (id === 'golf')
        fairway.resume();
}
function peek() {
    const visible = [...wins].filter(([, w]) => !w.hidden).map(([id]) => id).sort((a, b) => wins.get(a).style.zIndex - wins.get(b).style.zIndex);
    if (window.scrollY > 30) {
        goTop();
        return;
    }
    if (fairway.active) {
        minimize('golf');
        return;
    }
    if (visible.length) {
        hiddenGroup = visible;
        visible.forEach(minimize);
    }
    else {
        hiddenGroup.forEach(id => { if (wins.has(id))
            openApp(id); });
        hiddenGroup = [];
    }
}
function moveable(handle, el, kind) {
    handle.addEventListener('pointerdown', e => {
        if (e.button !== 0 || !e.isPrimary || kind !== 'icon' && (e.target.closest('button') || el.classList.contains('full')))
            return;
        let drag = false;
        const x = e.clientX, y = e.clientY, baseX = el.offsetLeft, baseY = el.offsetTop, bw = el.offsetWidth, bh = el.offsetHeight;
        const move = ev => {
            if (ev.pointerId !== e.pointerId)
                return;
            let dx = ev.clientX - x, dy = ev.clientY - y;
            if (!drag && Math.hypot(dx, dy) < 6)
                return;
            if (!drag) {
                drag = true;
                el.moving = true;
                handle.setPointerCapture(e.pointerId);
                el.classList.add('dragging');
            }
            if (kind === 'resize') {
                el.style.width = clamp(bw + dx, 330, desktop.clientWidth - baseX) + 'px';
                el.style.height = clamp(bh + dy, 180, desktop.clientHeight - baseY) + 'px';
            }
            else {
                el.style.left = clamp(baseX + dx, 0, desktop.clientWidth - bw) + 'px';
                el.style.top = clamp(baseY + dy, 0, desktop.clientHeight - bh) + 'px';
            }
        };
        const finish = ev => {
            if (ev.pointerId !== e.pointerId)
                return;
            document.removeEventListener('pointermove', move);
            document.removeEventListener('pointerup', finish);
            document.removeEventListener('pointercancel', finish);
            if (!drag)
                return;
            el.moving = false;
            el.classList.remove('dragging');
            const at = [el.offsetLeft / Math.max(1, desktop.clientWidth - el.offsetWidth), el.offsetTop / Math.max(1, desktop.clientHeight - el.offsetHeight)];
            if (kind === 'icon') {
                const positions = read(iconKey(), {});
                positions[el.dataset.id] = at;
                save(iconKey(), positions);
                const suppress = event => { event.preventDefault(); event.stopImmediatePropagation(); };
                el.addEventListener('click', suppress, { capture: true, once: true });
                setTimeout(() => el.removeEventListener('click', suppress, true), 180);
            }
            else {
                el.anchor = at;
                el.moved = true;
            }
        };
        document.addEventListener('pointermove', move);
        document.addEventListener('pointerup', finish);
        document.addEventListener('pointercancel', finish);
    });
}
function iconKey() { return mobile.matches ? 'iconsMobile' : 'iconsDesktop'; }
function layoutIcons() {
    const placements = read(iconKey(), {}), w = desktop.clientWidth, h = desktop.clientHeight;
    $$('.shortcut').forEach((el, i) => {
        const ow = el.offsetWidth, oh = el.offsetHeight, loc = placements[el.dataset.id];
        const step = Math.min(105, (h - 60) / 5);
        let x = i === 5 ? w - ow - 21 : 18, y = i === 5 ? h - oh - 23 : 22 + i * step;
        if (mobile.matches) {
            const cols = narrow.matches ? 3 : 6;
            x = (i % cols + .5) * w / cols - ow / 2;
            y = 12 + Math.floor(i / cols) * 68;
        }
        if (loc) {
            x = loc[0] * (w - ow);
            y = loc[1] * (h - oh);
        }
        el.style.left = clamp(x, 0, w - ow) + 'px';
        el.style.top = clamp(y, 0, h - oh) + 'px';
    });
}
$$('.shortcut').forEach(el => moveable(el, el, 'icon'));
new ResizeObserver(() => { layoutIcons(); wins.forEach(w => position(w)); }).observe(desktop);
// Keep visibility pauses separate from user-initiated pauses.
const players = new Map();
const observer = new IntersectionObserver(entries => {
    for (const { target: host, isIntersecting } of entries) {
        const v = host.querySelector("video"), state = players.get(v);
        if (!state)
            continue;
        state.visible = isIntersecting;
        syncPlayer(v, state);
    }
});
function syncPlayer(v, state) {
    const active = state.visible && !document.hidden && (!paused || state.manual) && !state.stopped;
    if (state.animation) {
        state.animation.hidden = !active;
        v.hidden = true;
        state.poster.hidden = active;
        if (state.control)
            state.control.textContent = active ? 'Pause demo' : 'Play demo';
        return;
    }
    if (!active) {
        if (!v.paused) {
            state.ignorePause = true;
            v.pause();
        }
        clearTimeout(state.timer);
        return;
    }
    if (!v.paused || state.pending)
        return;
    state.pending = true;
    state.timer = setTimeout(() => { if (v.isConnected && v.currentTime === 0)
        useAnimation(v, state); }, 7000);
    v.play().catch(error => {
        if (error.name !== 'AbortError' || (state.visible && !document.hidden && !paused && !state.ignorePause && !state.stopped))
            useAnimation(v, state);
    }).finally(() => { state.pending = false; });
}
function useAnimation(v, state) {
    if (!v.isConnected || state.animation)
        return;
    clearTimeout(state.timer);
    const img = new Image();
    img.className = 'demo-fallback';
    img.alt = v.getAttribute('aria-label');
    state.animation = img;
    const still = new Image();
    still.src = v.poster;
    still.alt = img.alt;
    still.className = 'demo-fallback';
    state.poster = still;
    state.host.append(img, still);
    if (v.controls) {
        const button = document.createElement('button');
        button.className = 'btn animation-control';
        button.onclick = () => {
            state.stopped = !img.hidden;
            state.manual = !state.stopped;
            syncPlayer(v, state);
        };
        state.control = button;
        state.host.append(button);
    }
    img.src = state.host.dataset.media + '.webp';
    v.pause();
    syncPlayer(v, state);
}
function syncMedia() {
    for (const [v, state] of players) {
        if (v.isConnected)
            continue;
        observer.unobserve(state.host);
        clearTimeout(state.timer);
        v.pause();
        players.delete(v);
    }
    $$('video').forEach(v => {
        let state = players.get(v);
        if (!state) {
            const host = v.parentElement;
            state = { host, visible: false };
            players.set(v, state);
            v.muted = true;
            v.addEventListener('playing', () => { clearTimeout(state.timer); if (state.animation)
                v.pause(); });
            v.addEventListener('play', () => {
                if (!state.pending) {
                    state.manual = true;
                    state.stopped = false;
                }
            });
            v.addEventListener('pause', () => {
                if (state.ignorePause) {
                    state.ignorePause = false;
                    return;
                }
                if (v.controls && !state.animation)
                    state.stopped = true;
            });
            v.addEventListener('error', () => useAnimation(v, state));
            if (v.error)
                useAnimation(v, state);
            observer.observe(host);
        }
        syncPlayer(v, state);
    });
}
document.addEventListener('visibilitychange', syncMedia);
function toggleDemos() {
    paused = !paused;
    for (const state of players.values()) {
        state.manual = false;
        state.stopped = false;
    }
    $$('.pause').forEach(b => b.innerHTML = pauseText());
    syncMedia();
}
const actions = {
    sound: () => ambience.toggle(),
    start: () => toggleMenu(), browse: () => { if (fairway.active)
        minimize('golf'); $('#work').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); },
    top: goTop, light: () => { nightOverride = !dark; updateDesktop(); },
    reset: () => { save(iconKey(), {}); layoutIcons(); goTop(); }, arrange: () => { goTop(); arrange(); }, peek,
    pause: toggleDemos,
    copy: async (b) => { try {
        await navigator.clipboard.writeText(email);
        b.textContent = 'Copied';
    }
    catch {
        const range = document.createRange();
        range.selectNodeContents($('.letter p'));
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        b.textContent = 'Email selected';
    } }
};
document.addEventListener('pointerdown', e => { if (!e.target.closest('#start,#startMenu'))
    toggleMenu(false); });
document.addEventListener('click', e => {
    const b = e.target.closest('button,a');
    if (!b)
        return;
    if (b.closest('#startMenu'))
        toggleMenu(false);
    const d = b.dataset;
    if (d.window) {
        const w = b.closest('.window'), id = w.dataset.id;
        if (d.window === 'min')
            minimize(id);
        if (d.window === 'max')
            maximize(w);
        if (d.window === 'close')
            closeApp(id);
    }
    if (d.task) {
        if (front === d.task && window.scrollY < 30)
            minimize(d.task);
        else
            openApp(d.task);
    }
    if (d.open)
        openApp(d.open);
    if (b.matches('.folder .tile,.statusbar a') && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
        e.preventDefault();
        const target = $(b.hash);
        target.focus({ preventScroll: true });
        const offset = target.getBoundingClientRect().top + window.scrollY;
        const space = window.innerHeight - $('#bar').offsetHeight;
        let margin = target.id === 'work' ? 0 : Math.max(0, (space - target.offsetHeight) / 2);
        // Fit the contact row alongside the final project when both fit on screen.
        if (target.nextElementSibling?.matches('footer'))
            margin = Math.max(0, Math.min(margin, space - target.offsetHeight - target.nextElementSibling.offsetHeight));
        window.scrollTo({ top: offset - margin, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
    if (d.detail !== undefined) {
        const id = projects[+d.detail].id;
        openApp(id);
        const panel = wins.get(id).querySelector('.content');
        panel.scrollTop = 0;
        panel.tabIndex = -1;
        panel.focus({ preventScroll: true });
    }
    if (d.action)
        actions[d.action](b);
});
let keys = '';
document.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey || (e.key !== 'Escape' && e.target.closest('input,video,select')))
        return;
    if (e.key === 'Escape') {
        if (!menu.hidden)
            toggleMenu(false);
        else if (front && scrollY < 20)
            minimize(front);
    }
    if (e.key.length === 1) {
        keys = (keys + e.key.toLowerCase()).slice(-7);
        if (keys.endsWith('golf') || keys === 'fairway')
            openApp('golf');
    }
    if (e.target.matches('.tile') && ['ArrowRight', 'ArrowLeft'].includes(e.key)) {
        const tiles = $$('.tile'), index = tiles.indexOf(e.target);
        e.preventDefault();
        tiles[(index + (e.key === 'ArrowRight' ? 1 : -1) + tiles.length) % tiles.length].focus();
    }
});
layoutIcons();
openApp('projects');
if (location.hash) {
    const destination = document.getElementById(location.hash.slice(1));
    if (destination?.matches('#work, .archive article'))
        destination.scrollIntoView();
}
