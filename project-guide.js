// Shared enhancements for the existing project guides.
const heading = document.querySelector('.heading');
const name = heading ? heading.textContent.trim() : document.title;
document.body.insertAdjacentHTML('afterbegin', '<nav class="project-nav" aria-label="Project navigation"><a href="../index.html">← All projects</a><span>MCU Timeline / Project guide</span></nav>');
if (heading) heading.insertAdjacentHTML('afterend', '<p class="project-intro">Explore this story in the timeline and find related projects.</p>');
const image = document.querySelector('#image img');
if (image && !image.alt) image.alt = name + ' poster';
document.querySelectorAll('.content .view:not(#trabut), .content2 .view:not(#trabut)').forEach(button => { const label = document.createElement('h2'); label.className = button.className; label.textContent = button.textContent; button.replaceWith(label); });
const extras = { 'ironman1.html': 'Phase 1 · Released 2008. The first MCU film in release order introduces Tony Stark and his first armor.', 'captainamerica1.html': 'Phase 1 · Released 2011. Steve Rogers’ wartime origin is an early starting point for a chronological watch.' };
const file = location.pathname.split('/').pop().toLowerCase();
const container = document.querySelector('#container');
if (container) container.insertAdjacentHTML('afterend', '<aside class="guide-note">' + (extras[file] ? '<strong>WATCH CONTEXT</strong><br>' + extras[file] + '<br><br>' : '') + 'MCU year refers to the story setting, not necessarily its release year. Related projects are a guide; chronology can be approximate.</aside>');
