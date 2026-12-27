// First-episode dates: https://en.wikipedia.org/wiki/Outline_of_the_Marvel_Cinematic_Universe#Television_series
// U.S. theatrical dates: https://en.wikipedia.org/wiki/List_of_Marvel_Cinematic_Universe_films
const PROJECT_RELEASES = {
  "ironman1.html": [
    "Film",
    "May 2, 2008"
  ],
  "incrediblehulk.html": [
    "Film",
    "June 13, 2008"
  ],
  "ironman2.html": [
    "Film",
    "May 7, 2010"
  ],
  "thor1.html": [
    "Film",
    "May 6, 2011"
  ],
  "captainamerica1.html": [
    "Film",
    "July 22, 2011"
  ],
  "avengers1.html": [
    "Film",
    "May 4, 2012"
  ],
  "ironman3.html": [
    "Film",
    "May 3, 2013"
  ],
  "thor2.html": [
    "Film",
    "November 8, 2013"
  ],
  "captainamerica2.html": [
    "Film",
    "April 4, 2014"
  ],
  "gog1.html": [
    "Film",
    "August 1, 2014"
  ],
  "avengers2.html": [
    "Film",
    "May 1, 2015"
  ],
  "antman1.html": [
    "Film",
    "July 17, 2015"
  ],
  "captainamerica3.html": [
    "Film",
    "May 6, 2016"
  ],
  "doctorstrange1.html": [
    "Film",
    "November 4, 2016"
  ],
  "gog2.html": [
    "Film",
    "May 5, 2017"
  ],
  "spidermanhc.html": [
    "Film",
    "July 7, 2017"
  ],
  "thor3.html": [
    "Film",
    "November 3, 2017"
  ],
  "blackpanther1.html": [
    "Film",
    "February 16, 2018"
  ],
  "avengers3.html": [
    "Film",
    "April 27, 2018"
  ],
  "antman2.html": [
    "Film",
    "July 6, 2018"
  ],
  "captainmarvel1.html": [
    "Film",
    "March 8, 2019"
  ],
  "avengers4.html": [
    "Film",
    "April 26, 2019"
  ],
  "spidermanffh.html": [
    "Film",
    "July 2, 2019"
  ],
  "blackwidow.html": [
    "Film",
    "July 9, 2021"
  ],
  "shangchi1.html": [
    "Film",
    "September 3, 2021"
  ],
  "eternals.html": [
    "Film",
    "November 5, 2021"
  ],
  "spidermannwh.html": [
    "Film",
    "December 17, 2021"
  ],
  "doctorstrange2.html": [
    "Film",
    "May 6, 2022"
  ],
  "thor4.html": [
    "Film",
    "July 8, 2022"
  ],
  "blackpanther2.html": [
    "Film",
    "November 11, 2022"
  ],
  "antman3.html": [
    "Film",
    "February 17, 2023"
  ],
  "gog3.html": [
    "Film",
    "May 5, 2023"
  ],
  "marvels.html": [
    "Film",
    "November 10, 2023"
  ],
  "deadpool3.html": [
    "Film",
    "July 26, 2024"
  ],
  "captainamerica4.html": [
    "Film",
    "February 14, 2025"
  ],
  "thunderbolts.html": [
    "Film",
    "May 2, 2025"
  ],
  "fantasticfour.html": [
    "Film",
    "July 25, 2025"
  ],
  "wandavision.html": [
    "Series",
    "January 15, 2021"
  ],
  "faws.html": [
    "Series",
    "March 19, 2021"
  ],
  "lokis1.html": [
    "Series",
    "June 9, 2021"
  ],
  "whatifs1.html": [
    "Animated series",
    "August 11, 2021"
  ],
  "hawkeye.html": [
    "Series",
    "November 24, 2021"
  ],
  "moonknight.html": [
    "Series",
    "March 30, 2022"
  ],
  "msmarvel.html": [
    "Series",
    "June 8, 2022"
  ],
  "shehulk.html": [
    "Series",
    "August 18, 2022"
  ],
  "secretinvasion.html": [
    "Series",
    "June 21, 2023"
  ],
  "lokis2.html": [
    "Series",
    "October 5, 2023"
  ],
  "whatifs2.html": [
    "Animated series",
    "December 22, 2023"
  ],
  "echo.html": [
    "Series",
    "January 9, 2024"
  ],
  "agathaallalong.html": [
    "Series",
    "September 18, 2024"
  ],
  "whatifs3.html": [
    "Animated series",
    "December 22, 2024"
  ],
  "ironheart.html": [
    "Series",
    "June 24, 2025"
  ],
  "eyesofwakanda.html": [
    "Animated series",
    "August 1, 2025"
  ],
  "marvelzombies.html": [
    "Animated series",
    "September 24, 2025"
  ],
  "wonderman.html": [
    "Series",
    "January 27, 2026"
  ],
  "agentcarter.html": [
    "Series",
    "January 6, 2015"
  ],
  "groots1.html": [
    "Animated series",
    "August 10, 2022"
  ],
  "groots2.html": [
    "Animated series",
    "September 6, 2023"
  ],
  "goghs.html": [
    "Special",
    "November 25, 2022"
  ],
  "werewolf.html": [
    "Special",
    "October 7, 2022"
  ],
  "spiderman123.html": [
    "Film collection",
    "2002 \u00b7 2004 \u00b7 2007"
  ],
  "amazspiderman12.html": [
    "Film collection",
    "2012 \u00b7 2014"
  ],
  "venom12.html": [
    "Film collection",
    "2018 \u00b7 2021"
  ]
};
// Present legacy guides in the same layout as the newer release guides.
(() => {
  const heading = document.querySelector('.heading');
  const container = document.querySelector('#container');
  const image = document.querySelector('#image img');
  const plot = document.querySelector('#plotxt');
  const year = document.querySelector('#mcuyear');
  const details = document.querySelector('#text');
  if (!heading || !container || !image || !plot || !year || !details) return;
  const title = document.title || heading.textContent.trim();
  const nav = document.createElement('nav');
  nav.className = 'project-nav'; nav.setAttribute('aria-label', 'Project navigation');
  nav.innerHTML = '<a href="../index.html">← All projects</a><span>MCU Timeline / Project guide</span>';
  const main = document.createElement('main'); main.className = 'new-guide';
  const hero = document.createElement('div'); hero.className = 'new-hero';
  const copy = document.createElement('div');
  const eyebrow = document.createElement('p'); eyebrow.className = 'new-eyebrow'; eyebrow.textContent = 'Project guide';
  const h1 = document.createElement('h1'); h1.textContent = title;
  const plotLabel = document.createElement('p'); plotLabel.className = 'new-eyebrow plot-label'; plotLabel.textContent = 'Plot and synopsis';
  const lede = document.createElement('div'); lede.className = 'new-lede'; while (plot.firstChild) lede.appendChild(plot.firstChild);
  const meta = document.createElement('div'); meta.className = 'new-meta';
  const filename = decodeURIComponent(location.pathname.split('/').pop()).toLowerCase();
  const releaseInfo = PROJECT_RELEASES[filename];
  if (releaseInfo) { [['Format', releaseInfo[0].startsWith('Film') ? 'Movie' : releaseInfo[0]], [(releaseInfo[0] === 'Series' || releaseInfo[0] === 'Animated series') ? 'First episode' : releaseInfo[0] === 'Film collection' ? 'Release years' : 'Released', releaseInfo[1]]].forEach(([label, value]) => { const card = document.createElement('div'); const name = document.createElement('span'); const text = document.createElement('strong'); name.textContent = label; text.textContent = value; card.append(name, text); meta.appendChild(card); }); }
  const timeline = document.createElement('div'); const timelineLabel = document.createElement('span'); timelineLabel.textContent = releaseInfo && releaseInfo[0] === 'Film collection' ? 'Story setting · separate continuity' : 'MCU timeline';
  const timelineValue = document.createElement('strong'); if (filename === 'werewolf.html') timelineValue.textContent = 'Exact year unspecified'; else while (year.firstChild) timelineValue.appendChild(year.firstChild);
  timeline.append(timelineLabel, timelineValue); meta.append(timeline);
  const actions = document.createElement('div'); actions.className = 'guide-actions';
  const chart = document.querySelector('#poster a'); if (chart) { chart.className = 'guide-chart'; chart.rel = 'noopener'; actions.appendChild(chart); }
  const trailer = document.querySelector('#trabut'); if (trailer) actions.appendChild(trailer);
  const additionalTrailers = {"spiderman123.html": ["https://www.youtube.com/watch?v=t06RUxPbp_c", "Spider-Man (2002) trailer"], "amazspiderman12.html": ["https://www.youtube.com/watch?v=upwf8RsyNqQ", "The Amazing Spider-Man trailer"], "venom12.html": ["https://www.youtube.com/watch?v=u9Mv98Gr5pY", "Venom trailer"], "agentcarter.html": ["https://www.youtube.com/watch?v=5XkkRVeyVnw", "Official preview"]};
  if (!trailer && additionalTrailers[filename]) { const link = document.createElement('a'); link.className = 'guide-trailer'; link.href = additionalTrailers[filename][0]; link.target = '_blank'; link.rel = 'noopener'; link.textContent = additionalTrailers[filename][1]; actions.appendChild(link); }
  copy.append(eyebrow, h1, plotLabel, lede, meta, actions);
  image.className = 'new-poster'; if (!image.alt) image.alt = title + ' poster';
  hero.append(copy, image); main.appendChild(hero);
  Array.from(details.children).forEach(block => {
    const label = block.querySelector('.view'); const answer = block.querySelector('.answer, .answer2');
    if (!label || !answer || answer.contains(year) || answer.contains(plot) || !answer.textContent.trim()) return;
    const panel = document.createElement('section'); panel.className = 'new-panel';
    const h2 = document.createElement('h2'); h2.textContent = label.textContent.trim();
    panel.append(h2, answer); main.appendChild(panel);
  });
  const note = document.createElement('section'); note.className = 'new-panel';
  const noteTitle = document.createElement('h2'); noteTitle.textContent = 'Watch context';
  const noteText = document.createElement('p'); noteText.textContent = 'MCU year refers to the story setting, not necessarily its release year. Related projects are a guide; chronology can be approximate.';
  const extras = { 'ironman1.html': 'Phase 1 · The first MCU film in release order introduces Tony Stark and his first armor.', 'captainamerica1.html': 'Phase 1 · Steve Rogers’ wartime origin is an early starting point for a chronological watch.' };
  if (extras[filename]) noteText.textContent = extras[filename] + ' ' + noteText.textContent;
  if (releaseInfo && releaseInfo[0] === 'Film collection') noteText.textContent = 'These films are from a separate continuity, not the main MCU timeline. The listed story years are approximate.';
  if (filename === 'werewolf.html') noteText.textContent = 'The special does not specify an exact year. Disney+ places it after Thor: Love and Thunder.';
  note.append(noteTitle, noteText); main.appendChild(note);
  document.body.prepend(nav); heading.replaceWith(main); container.remove();
})();
