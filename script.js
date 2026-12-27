$(document).ready(function () {
  // A central data object to hold all project URLs. This is much cleaner than multiple if/else blocks.
  const projectData = {
    1: {
      selector: "#ph1sel",
      projects: {
        1: "projects/Ironman1.html",
        2: "projects/Incrediblehulk.html",
        3: "projects/Ironman2.html",
        4: "projects/CaptainAmerica1.html",
        5: "projects/Thor1.html",
        6: "projects/Avengers1.html",
      },
    },
    2: {
      selector: "#ph2sel",
      projects: {
        1: "projects/CaptainAmerica2.html",
        2: "projects/Ironman3.html",
        3: "projects/Thor2.html",
        4: "projects/GOG1.html",
        5: "projects/Avengers2.html",
        6: "projects/Antman1.html",
      },
    },
    3: {
      selector: "#ph3sel",
      projects: {
        1: "projects/CaptainAmerica3.html",
        2: "projects/SpiderManHC.html",
        3: "projects/Doctorstrange1.html",
        4: "projects/GOG2.html",
        5: "projects/Thor3.html",
        6: "projects/BlackPanther1.html",
        7: "projects/CaptainMarvel1.html",
        8: "projects/Avengers3.html",
        9: "projects/Antman2.html",
        10: "projects/Avengers4.html",
        11: "projects/SpiderManFFH.html",
      },
    },
    4: {
      selector: "#ph4sel",
      projects: {
        1: "projects/Wandavision.html",
        2: "projects/FAWS.html",
        3: "projects/BlackWidow.html",
        4: "projects/ShangChi1.html",
        5: "projects/MsMarvel.html",
        6: "projects/LokiS1.html",
        7: "projects/Eternals.html",
        8: "projects/DoctorStrange2.html",
        9: "projects/BlackPanther2.html",
        10: "projects/Hawkeye.html",
        11: "projects/SheHulk.html",
        12: "projects/GOGHS.html",
        13: "projects/Werewolf.html",
        14: "projects/Thor4.html",
        15: "projects/SpidermanNWH.html",
        16: "projects/MoonKnight.html",
        17: "projects/WhatIfS1.html",
      },
    },
    5: {
      selector: "#ph5sel",
      projects: {
        1: "projects/Antman3.html",
        2: "projects/SecretInvasion.html",
        3: "projects/GOG3.html",
        4: "projects/LokiS2.html",
        5: "projects/Marvels.html",
        6: "projects/WhatIfS2.html",
        7: "projects/Echo.html",
        8: "projects/Deadpool3.html",
        9: "projects/AgathaAllAlong.html",
        10: "projects/WhatIfS3.html",
        11: "projects/CaptainAmerica4.html",
        12: "projects/Thunderbolts.html",
        13: "projects/Ironheart.html",
      },
    },
    6: {
      selector: "#ph6sel",
      projects: {
        1: "projects/FantasticFour.html",
        2: "projects/EyesofWakanda.html",
        3: "projects/MarvelZombies.html",
        4: "projects/Wonderman.html",
                5: "projects/DaredevilBornAgainSeason2.html",
                6: "projects/PunisherOneLastKill.html",
                7: "projects/SpiderManBrandNewDay.html",
                8: "projects/AvengersDoomsday.html",
                9: "projects/VisionQuest.html",
      },
    },
    cannon: {
      selector: "#cansel",
      projects: {
        1: "projects/AgentCarter.html",
        2: "projects/GrootS1.html",
        3: "projects/GrootS2.html",
        4: "projects/Spiderman123.html",
        5: "projects/AmazSpiderman12.html",
        6: "projects/Venom12.html",
        7: "X MEN_POSTER_DIAGRAM.pdf",
                8: "projects/YourFriendlyNeighborhoodSpiderManSeason2.html",
      },
    },
  };

  // Single event listener for all project dropdowns
  function handleProjectSelection(selector, projects) {
    // .off() prevents attaching multiple listeners to the same element
    $(selector)
      .off("change")
      .on("change", function () {
        const projectValue = $(this).val();
        const url = projects[projectValue];
        if (url) {
          window.open(url, "_blank");
          // Reset the dropdown to the placeholder after selection
          $(this).val($("option:first", this).val());
        }
      });
  }

  // Main event listener for the Phase selector
  $("#phsel").on("change", function () {
    const phaseValue = $(this).val();
    const phaseInfo = projectData[phaseValue];

    // Hide any project dropdowns that might already be visible
    $(".hidden").hide();

    if (phaseInfo) {
      // Show the correct project dropdown with a smooth fade-in effect
      $(phaseInfo.selector).fadeIn(400);

      // Set up the event listener for the newly visible dropdown
      handleProjectSelection(phaseInfo.selector, phaseInfo.projects);

      $("#hidden2").fadeIn(400);
    }
  });

  // Reset button functionality remains the same
  $("#rest").on("click", function () {
    location.reload();
  });
// Searchable catalogue built from the existing phase data.
  const searchArea = $('<div class="search-area"><p class="eyebrow">YOUR GUIDE TO THE SAGA</p><p class="intro-copy">Explore the stories, find their place in the timeline, and choose what to watch next.</p><label for="project-search">Search the collection</label><input id="project-search" type="search" placeholder="Try Iron Man or Loki" autocomplete="off"></div>');
  $('.heading').after(searchArea);
  const catalog = $('<section class="catalog" aria-labelledby="catalog-title"><div class="catalog-heading"><div><p class="eyebrow">THE COLLECTION</p><h2 id="catalog-title">Explore every story</h2></div><p id="result-count" role="status" aria-live="polite"></p></div><div id="project-grid" class="project-grid"></div><p id="empty-results" hidden>No projects found. Try another search or reset the phase.</p></section>');
  $('footer').before(catalog);
  const cards = [];
  Object.entries(projectData).forEach(([phase, info]) => $(info.selector).find('option').each(function () { const url = info.projects[$(this).val()]; if (!url) return; const title = $(this).text().replace(/^[^A-Za-z0-9]+/, '').trim(); const card = $('<a class="project-card">').attr('href', url).attr('data-phase', phase).attr('data-title', title.toLowerCase()); card.append($('<span class="card-phase">').text(phase === 'cannon' ? 'OTHER STORIES' : 'PHASE ' + phase), $('<strong>').text(title), $('<span class="card-link">').text('Explore →')); $('#project-grid').append(card); cards.push(card[0]); }));
  const filterCatalog = () => { const term = $('#project-search').val().trim().toLowerCase(); const phase = $('#phsel').val() || ''; let count = 0; cards.forEach(card => { const show = (!phase || card.dataset.phase === phase) && card.dataset.title.includes(term); card.hidden = !show; if (show) count++; }); $('#result-count').text(count + (count === 1 ? ' project' : ' projects')); $('#empty-results').prop('hidden', count !== 0); };
  $('#project-search').on('input', filterCatalog);
  $('#phsel').on('change', filterCatalog);
  filterCatalog();
  // Phase buttons make the searchable collection the primary navigation.
  const filters = $('<div class="phase-filters" role="group" aria-label="Filter projects by phase"><span>Browse by phase</span></div>');
  [['', 'All'], ['1', 'Phase 1'], ['2', 'Phase 2'], ['3', 'Phase 3'], ['4', 'Phase 4'], ['5', 'Phase 5'], ['6', 'Phase 6'], ['cannon', 'Other stories']].forEach(([value, label]) => {
    const button = $('<button type="button"></button>').text(label).attr('aria-pressed', value === '' ? 'true' : 'false');
    button.on('click', function () {
      filters.find('button').attr('aria-pressed', 'false');
      button.attr('aria-pressed', 'true');
      $('#phsel').val(value);
      filterCatalog();
    });
    filters.append(button);
  });
  searchArea.after(filters);
  $('.contentdisp').hide();
  $('#hidden2').hide();

});
