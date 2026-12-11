const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const resume='Dylan_Ma_Resume.pdf', linkedin='https://www.linkedin.com/in/dylan-ma-30100a295/', email='dylan_ma@brown.edu'
const projects=[
 {id:'simplefish',name:'SimpleFish',type:'Chess engine',tech:'Java · React · TypeScript · Supabase',url:'https://simplefishchess.vercel.app/',more:'Designed a custom 2800 ELO chess engine in Java and compiled it to WebAssembly so it can analyze a game right in the browser. It searches ahead with alpha-beta pruning, efficiently updatable neural networks, and iterative deepening, then explains the ideas behind candidate moves in plain English.',color:'#aecd87'},
 {id:'geoai',name:'GeoAI',type:'Computer vision',tech:'Python · PyTorch · OpenVINO',more:'Developed a computer vision image geolocation system using deep neural networks and multi-view ensemble learning, based on nearly 5 million images. GeoAI looks for objects, lettering and landscape clues, then maps its guesses onto a globe. The model reached a median error of 41.71 km in street-view evaluation.',color:'#9eafff'},
 {id:'nolimit',name:'NoLimit',type:'Poker trainer',tech:'Docker · Spring Boot · Spring Security',url:'https://nolimitpoker.vercel.app/',more:'I built NoLimit to make learning GTO easy. The game theory solver is my own, based on Monte Carlo equity simulation, Counterfactual Regret Minimization, and expected value calculations. I used Docker for containerization, Spring Boot for the backend, and Spring Security for authentication.',color:'#ff8e78'},
 {id:'othello',name:'Othello',type:'CS15 final project',tech:'Java · JavaFX · Minimax',more:'Using Java and JavaFX, I developed a version of the board game Othello. I added human vs human, human vs computer, and computer vs computer modes, using minimax algorithms and recursion to simulate AI.',color:'#79d7ab'},
 {id:'neurofy',name:'Neurofy',type:'Machine learning research',tech:'Python · TensorFlow · NLTK · Librosa · React',more:'I developed a multimodal deep learning system for neurodegenerative disease detection based on linguistic and acoustic features. I integrated my research into a React-based web application and worked with local organizations to provide AI-powered support for 400+ patients.',color:'#a5ccde'}
]
const icons={
 mail:'<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
 doc:'<path d="M6 2h8l5 5v15H5V2z M14 2v6h5 M9 12h6 M9 16h6"/>',
 pause:'<path stroke-width="3.4" d="M8 5v14M16 5v14"/>',
 play:'<path fill="currentColor" d="M6 4v16l13-8z"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 flag:'<path d="M7 20V3l12 4-12 4M3 21h11"/><circle cx="19" cy="18" r="2"/>',
 moon:'<path d="M21 13A9.2 9.2 0 0 1 11 3a9.2 9.2 0 1 0 10 10Z"/>',
 book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
 pc:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4 0v-4"/>',
 pin:'<path d="M12 22C8 16 4 13 4 9a8 8 0 0 1 16 0c0 4-4 7-8 13Z"/><circle cx="12" cy="9" r="2.7"/>',
 in:'<path fill="currentColor" stroke="none" d="M4 2Q2 2 2 4v16q0 2 2 2h16q2 0 2-2V4q0-2-2-2ZM5 9h3v10H5Zm1.5-4a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 1 1 0-3.4zM10 9h2.9v1.4c1.4-2.4 6.1-2.5 6.1 2.4V19h-3v-5.2c0-2.8-3-2.6-3 .1V19h-3Z" fill-rule="evenodd"/>'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`
const out=(url,label,cls='')=>`<a class="${cls}" aria-label="${url===linkedin?'LinkedIn':url===resume?'Résumé':label}" href="${url}" target="_blank" rel="noopener">${label}</a>`
const contacts=()=>`${out(resume,icon('doc')+'Résumé','resume')}${out(linkedin,icon('in')+'<span>LinkedIn</span>','social')}<a class="social" aria-label="Email" href="mailto:${email}">${icon('mail')}<span>Email</span></a>`
function media(p,controls=false){
 if(p.id==='neurofy'){
  const image='<img class="board" src="neurofy.png" alt="Neurofy science fair board on neurodegenerative disease detection and cognitive support" width="2048" height="1536">'
  return controls?`<a class="board-link" href="neurofy.png" target="_blank" rel="noopener" aria-label="View full-size Neurofy research board">${image}<span>View full size</span></a>`:image
 }
 return `<video ${controls?'controls':''} muted playsinline loop preload="metadata" poster="${p.id}.jpg" aria-label="${p.name} demo">
   <source src="${p.id}.mp4" type="video/mp4"><source src="${p.id}.webm" type="video/webm">
  </video>`
}
const openLink=p=>p.url?out(p.url,'Try '+p.name,'go'):''
const available = new Set(["simplefish", "geoai", "nolimit", "othello", "neurofy"])
function gallery(){
 return `<main id="work"><div class="archive"><header><h1>Dylan Ma</h1><p>Applied Math &amp; Computer Science at Brown</p></header>
 <h2>Selected projects</h2>
 ${projects.map(p=>`<article id="${p.id}" aria-label="${p.name}">
  ${available.has(p.id)?`<div class="cover" data-media="${p.id}">${media(p,true)}</div>`:''}
  <div><small>${p.type}</small><h3>${p.name}</h3><p>${p.more}</p><div class="actions"><small>${p.tech}</small>${openLink(p)}</div></div>
 </article>`).join('')}
 <section class="profile"><img class="hill" alt="Blue ink sketch of College Hill" src="hill.png"><h2>About me</h2><p>I’m Dylan, a first-year at Brown studying applied math and computer science. I’m interested in what a model can explain about its decisions, especially when I disagree with its next chess move.</p><p>Off the board, I play competitive golf.</p><div class="links">${contacts()}</div></section></div></main>`
}
$('#site').innerHTML=gallery()
