/* Luxury Coastal Retreat · Fort Lauderdale · Boutique Coastal Luxury Concierge Modules (Beach Planner, Half-Day Adventures, Live Events, Upgrades, Unified Date Night, Emergency Drawer) */
(function () {
  "use strict";
  const FC = window.FC;
  if (!FC) return;
  const $ = id => document.getElementById(id);
  const esc = FC.esc;
  const byId = FC.byId;
  const HOME = FC.HOME;

  function jump(id) {
    if (window.FC2 && FC2.jumpToSpot) FC2.jumpToSpot(id);
    else FC.openSheet(id);
  }

  function dirLinks(lat, lng) {
    const o = encodeURIComponent(HOME.dirOrigin || HOME.address);
    const d = lat + "," + lng;
    return {
      apple: "https://maps.apple.com/?saddr=" + o + "&daddr=" + d + "&dirflg=d",
      google: "https://www.google.com/maps/dir/?api=1&origin=" + o + "&destination=" + d + "&travelmode=driving"
    };
  }

  /* =========================================================================
     1. UNIFIED DATE NIGHT EXPERIENCE (Browse Spots | Build Your Evening | Surprise)
     ========================================================================= */
  const dnModeTabs = $("dnModeTabs");
  const dnPaneBrowse = $("dnPaneBrowse");
  const dnPanePlans = $("dnPanePlans");

  function renderDateBrowse() {
    const grid = $("dnBrowseGrid");
    if (!grid) return;
    const sec = (window.FC_SECTIONS || []).find(s => s.id === "datenight");
    if (!sec) return;
    grid.innerHTML = sec.items.map(it => {
      const s = byId[it.id];
      if (!s) return "";
      return '<button class="gcard" type="button" data-jump-spot="' + s.id + '">' +
        '<div class="gimg"><img loading="lazy" src="' + s.photo + '" alt="' + esc(s.name) + '">' +
        (it.badge ? '<span class="gtag">' + esc(it.badge) + '</span>' : '') +
        (s.price ? '<span class="gimg-price">' + esc(s.price) + '</span>' : '') +
        '</div>' +
        '<div class="gbody"><div class="gnm">' + esc(s.name) + '</div>' +
        '<div class="gwhy">' + esc(it.why) + '</div>' +
        '<div class="gmeta"><span>' + esc(s.time) + (s.price ? ' · <b class="gprice">' + esc(s.price) + '</b>' : '') + '</span>' +
        (s.yelp ? '<a class="g-yelp" href="' + esc(s.yelp) + '" target="_blank" rel="noopener">Yelp ↗</a>' : '<span class="go">View on map ›</span>') +
        '</div></div></button>';
    }).join("");
    grid.addEventListener("click", e => {
      if (e.target.closest("a")) return;
      const b = e.target.closest("[data-jump-spot]");
      if (b) jump(b.dataset.jumpSpot);
    });
  }
  renderDateBrowse();

  if (dnModeTabs) {
    dnModeTabs.addEventListener("click", e => {
      const b = e.target.closest("[data-dn-mode]");
      if (!b) return;
      const mode = b.dataset.dnMode;
      if (mode === "surprise") {
        if (window.FC_CONCIERGE && FC_CONCIERGE.openSurprise) FC_CONCIERGE.openSurprise("date");
        return;
      }
      dnModeTabs.querySelectorAll("[data-dn-mode]").forEach(x => {
        const on = x === b;
        x.classList.toggle("active", on);
        x.setAttribute("aria-selected", String(on));
      });
      if (dnPaneBrowse) dnPaneBrowse.hidden = mode !== "browse";
      if (dnPanePlans) dnPanePlans.hidden = mode !== "plans";
    });
  }

  /* =========================================================================
     2. BEACH DAY PLANNER
     ========================================================================= */
  const BEACHES = [
    {
      "id": "ftlbeach",
      "tag": "Closest Beach · Passport Stop #3",
      "access": "Walk-on access along the wave wall promenade on A1A at Sunrise Blvd — about 4–7 minutes by car or a 15–20 minute walk from the house, with city lifeguard towers.",
      "parking": "Fort Lauderdale Beach metered street & lot parking runs about $4/hr (pay by app or kiosk); arrive before 10 AM on weekends.",
      "facilities": "Public restrooms and outdoor rinse showers along the beach promenade.",
      "rentals": "Bring the complimentary beach chairs & umbrella from the house; seasonal chair and umbrella vendors also operate on the sand.",
      "dining": [
        "takato",
        "lona",
        "steak954"
      ],
      "sunset": "Walk a few blocks south to TAKATO or Lona for golden-hour drinks on the oceanfront."
    },
    {
      "id": "lasolasbeach",
      "tag": "Weekend Market · Oceanside Park",
      "access": "Las Olas Oceanside Park at Las Olas Blvd & A1A — a landscaped lawn and plaza opening onto the central beach.",
      "parking": "Las Olas Garage (Las Olas Blvd & A1A) about $4/hr — the easiest covered parking on the central beach.",
      "facilities": "Restrooms, rinse showers, shaded lawn, and the weekend MKT farmers & artisan market.",
      "rentals": "Seasonal chair and umbrella vendors on the sand; plenty of room for your own setup.",
      "dining": [
        "coconuts",
        "lona",
        "casasensei"
      ],
      "sunset": "Cross the Las Olas bridge to Casa Sensei for canal-side dinner as the lights come on."
    },
    {
      "id": "hughtaylor",
      "tag": "Nature Beach · Passport Stop #1",
      "access": "Enter the state park at 3109 E Sunrise Blvd, then walk the pedestrian tunnel under A1A to a quieter stretch of sand.",
      "parking": "Florida State Parks entry about $6 per vehicle; parking inside the park near the trails and café.",
      "facilities": "Restrooms, picnic pavilions, trails, and The Grill at The Grove café with bike & kayak rentals.",
      "rentals": "Kayaks and bikes at The Grill at The Grove; bring your own beach chairs from the house.",
      "dining": [
        "parkocean",
        "seasons52",
        "capitalgrille"
      ],
      "sunset": "Paddle the freshwater lagoon in the late afternoon, then walk to dinner at The Capital Grille near the house."
    },
    {
      "id": "lbts",
      "tag": "Pier & Reef · Passport Stop #5",
      "access": "Small-town beach at 4201 Ocean Dr beside Anglin’s Fishing Pier, with a near-shore reef popular with snorkelers on calm days.",
      "parking": "Lauderdale-by-the-Sea metered parking about $4/hr in town lots and along the side streets.",
      "facilities": "Public restrooms and showers near the pier and village shops.",
      "rentals": "Village dive and beach shops rent snorkel gear and chairs seasonally; bring the house beach chairs.",
      "dining": [
        "kaluz",
        "greekislands",
        "ladolcevita"
      ],
      "sunset": "Drive 5–10 minutes to Kaluz on Commercial Blvd for a sunset patio table on the Intracoastal."
    }
  ];

  let activeBeach = BEACHES[0].id;
  function renderBeachPlanner() {
    const tabs = $("beachTabs"), panel = $("beachPanel");
    if (!tabs || !panel) return;
    tabs.innerHTML = BEACHES.map(b => {
      const s = byId[b.id];
      return '<button type="button" class="bp-tab' + (b.id === activeBeach ? ' active' : '') + '" role="tab" aria-selected="' + (b.id === activeBeach) + '" data-beach="' + b.id + '">' + esc(s ? s.name : b.id) + '</button>';
    }).join("");

    const cur = BEACHES.find(b => b.id === activeBeach) || BEACHES[0];
    const s = byId[cur.id];
    if (!s) return;
    const d = dirLinks(s.lat, s.lng);
    const nearbyHtml = cur.dining.map(id => {
      const r = byId[id];
      return r ? '<button type="button" class="bp-chip" data-jump-spot="' + r.id + '">' + esc(r.name) + (r.price ? ' <span>' + esc(r.price) + '</span>' : '') + '</button>' : '';
    }).join("");

    panel.innerHTML =
      '<div class="bp-card">' +
        '<div class="bp-hero">' +
          '<img loading="lazy" src="' + s.photo + '" alt="' + esc(s.name) + '">' +
          '<span class="gtag">' + esc(cur.tag) + '</span>' +
          '<span class="gimg-price">' + esc(s.price) + '</span>' +
        '</div>' +
        '<div class="bp-body">' +
          '<div class="bp-head">' +
            '<div><h3>' + esc(s.name) + '</h3><div class="bp-meta">' + esc(s.time) + ' · ' + esc(s.address) + '</div></div>' +
            '<div class="bp-actions">' +
              '<a class="bp-btn primary" href="' + d.apple + '" target="_blank" rel="noopener">Apple Maps</a>' +
              '<a class="bp-btn" href="' + d.google + '" target="_blank" rel="noopener">Google Maps</a>' +
              '<button type="button" class="bp-btn" data-jump-spot="' + s.id + '">Map Pin</button>' +
              (s.yelp ? '<a class="bp-btn" href="' + esc(s.yelp) + '" target="_blank" rel="noopener">Yelp ↗</a>' : '') +
            '</div>' +
          '</div>' +
          '<div class="bp-grid">' +
            '<div class="bp-item"><b>Beach Access</b><p>' + esc(cur.access) + '</p></div>' +
            '<div class="bp-item"><b>Parking</b><p>' + esc(cur.parking) + '</p></div>' +
            '<div class="bp-item"><b>Restrooms &amp; Showers</b><p>' + esc(cur.facilities) + '</p></div>' +
            '<div class="bp-item"><b>Chairs &amp; Rentals</b><p>' + esc(cur.rentals) + '</p></div>' +
          '</div>' +
          '<div class="bp-row"><b>Nearby Coffee &amp; Dining:</b><div class="bp-chips">' + nearbyHtml + '</div></div>' +
          '<div class="bp-sunset"><b>Sunset Recommendation:</b> ' + esc(cur.sunset) + '</div>' +
        '</div>' +
      '</div>';
  }
  if ($("beachTabs")) {
    $("beachTabs").addEventListener("click", e => {
      const b = e.target.closest("[data-beach]");
      if (!b) return;
      activeBeach = b.dataset.beach;
      renderBeachPlanner();
    });
  }
  if ($("beachPanel")) {
    $("beachPanel").addEventListener("click", e => {
      const b = e.target.closest("[data-jump-spot]");
      if (b) jump(b.dataset.jumpSpot);
    });
  }
  renderBeachPlanner();

  /* =========================================================================
     3. HALF-DAY ADVENTURES (Verified OSRM road legs + suggested durations)
     ========================================================================= */
  const ADVENTURES = [
    {
      "id": "park-beach-bonnet",
      "title": "Park, Beach & Bonnet House",
      "duration": "3.5 hours",
      "kicker": "Passport Loop · Minutes from the House",
      "blurb": "Two passport stamps and a beach lunch — shaded hammock trails, a 1920s estate, and oceanfront tacos.",
      "gRoute": "https://www.google.com/maps/dir/720+NE+26th+Ave,+Fort+Lauderdale,+FL+33304/3109+E+Sunrise+Blvd,+Fort+Lauderdale,+FL+33304/900+N+Birch+Rd,+Fort+Lauderdale,+FL+33304/321+N+Fort+Lauderdale+Beach+Blvd,+Fort+Lauderdale,+FL+33304",
      "aRoute": "https://maps.apple.com/?saddr=720%20NE%2026th%20Ave%2C%20Fort%20Lauderdale%2C%20FL%2033304&daddr=321%20N%20Fort%20Lauderdale%20Beach%20Blvd%2C%20Fort%20Lauderdale%2C%20FL%2033304&dirflg=d",
      "stops": [
        {
          "id": "hughtaylor",
          "leg": "2–4 min drive from the house (0.7 mi)",
          "stay": "60 min",
          "note": "Walk the hammock trails or rent a kayak on the lagoon ($6/vehicle)."
        },
        {
          "id": "bonnet",
          "leg": "9 min walk (0.4 mi)",
          "stay": "75 min",
          "note": "Tour the 1920s estate and gardens — watch for squirrel monkeys."
        },
        {
          "id": "lona",
          "leg": "4–6 min drive (1.0 mi)",
          "stay": "60 min",
          "note": "Beachfront tacos and margaritas to finish."
        }
      ]
    },
    {
      "id": "riverwalk-history",
      "title": "Riverwalk, History & Las Olas",
      "duration": "3.5 hours",
      "kicker": "Downtown · Culture & Coffee",
      "blurb": "Specialty coffee, the New River promenade, Fort Lauderdale’s oldest house, and Italian lunch on Las Olas.",
      "gRoute": "https://www.google.com/maps/dir/720+NE+26th+Ave,+Fort+Lauderdale,+FL+33304/599+SW+2nd+Ave,+Fort+Lauderdale,+FL+33301/20+N+New+River+Dr,+Fort+Lauderdale,+FL+33301/335+SE+6th+Ave,+Fort+Lauderdale,+FL+33301/1032+E+Las+Olas+Blvd,+Fort+Lauderdale,+FL+33301",
      "aRoute": "https://maps.apple.com/?saddr=720%20NE%2026th%20Ave%2C%20Fort%20Lauderdale%2C%20FL%2033304&daddr=1032%20E%20Las%20Olas%20Blvd%2C%20Fort%20Lauderdale%2C%20FL%2033301&dirflg=d",
      "stops": [
        {
          "id": "wells",
          "leg": "11–16 min drive from the house (4.0 mi)",
          "stay": "30 min",
          "note": "Start with a specialty latte at Wells Coffee Tarpon River."
        },
        {
          "id": "riverwalk",
          "leg": "2–4 min drive (0.4 mi)",
          "stay": "45 min",
          "note": "Stroll the brick Riverwalk along the New River."
        },
        {
          "id": "stranahan",
          "leg": "10 min walk (0.4 mi)",
          "stay": "60 min",
          "note": "Guided tour of the 1901 Stranahan House."
        },
        {
          "id": "louiebossi",
          "leg": "8 min walk (0.3 mi)",
          "stay": "75 min",
          "note": "Lunch at Louie Bossi’s — wood-fired pizza and house-made pasta."
        }
      ]
    },
    {
      "id": "water-taxi",
      "title": "Water Taxi & Waterfront Lunch",
      "duration": "4 hours",
      "kicker": "Canals · Intracoastal · Beach",
      "blurb": "See Fort Lauderdale from the water, lunch dockside, and end with an ocean swim.",
      "gRoute": "https://www.google.com/maps/dir/720+NE+26th+Ave,+Fort+Lauderdale,+FL+33304/1366+SE+17th+St,+Fort+Lauderdale,+FL+33316/1555+SE+17th+St,+Fort+Lauderdale,+FL+33316/3000+E+Las+Olas+Blvd,+Fort+Lauderdale,+FL+33316",
      "aRoute": "https://maps.apple.com/?saddr=720%20NE%2026th%20Ave%2C%20Fort%20Lauderdale%2C%20FL%2033304&daddr=3000%20E%20Las%20Olas%20Blvd%2C%20Fort%20Lauderdale%2C%20FL%2033316&dirflg=d",
      "stops": [
        {
          "id": "watertaxi",
          "leg": "13–18 min drive from the house (4.6 mi)",
          "stay": "90 min",
          "note": "Ride the Water Taxi past canal-side mansions (hop on/off pass)."
        },
        {
          "id": "boatyard",
          "leg": "7 min walk (0.3 mi)",
          "stay": "75 min",
          "note": "Dockside lunch and raw bar on the Intracoastal."
        },
        {
          "id": "lasolasbeach",
          "leg": "8–11 min drive (2.6 mi)",
          "stay": "60 min",
          "note": "Afternoon swim at Las Olas Beach & Oceanside Park."
        }
      ]
    },
    {
      "id": "family-science",
      "title": "Family Science & Playground",
      "duration": "3.5 hours",
      "kicker": "All Ages · Minimal Driving",
      "blurb": "Hands-on science, Italian pastries, and a big shady playground before pool time.",
      "gRoute": "https://www.google.com/maps/dir/720+NE+26th+Ave,+Fort+Lauderdale,+FL+33304/401+SW+2nd+St,+Fort+Lauderdale,+FL+33312/1235+E+Las+Olas+Blvd,+Fort+Lauderdale,+FL+33301/1150+G+Harold+Martin+Dr,+Fort+Lauderdale,+FL+33304",
      "aRoute": "https://maps.apple.com/?saddr=720%20NE%2026th%20Ave%2C%20Fort%20Lauderdale%2C%20FL%2033304&daddr=1150%20G%20Harold%20Martin%20Dr%2C%20Fort%20Lauderdale%2C%20FL%2033304&dirflg=d",
      "stops": [
        {
          "id": "mods",
          "leg": "11–15 min drive from the house (3.7 mi)",
          "stay": "120 min",
          "note": "Hands-on exhibits, aquarium, and IMAX at MODS."
        },
        {
          "id": "granforno",
          "leg": "5–7 min drive (1.4 mi)",
          "stay": "25 min",
          "note": "Pastries and cold drinks at Gran Forno on Las Olas."
        },
        {
          "id": "holidaypark",
          "leg": "6–9 min drive (1.9 mi)",
          "stay": "60 min",
          "note": "Burn off energy at Holiday Park’s big playground."
        }
      ]
    }
  ];

  let activeAdv = ADVENTURES[0].id;
  function renderAdventures() {
    const tabs = $("advTabs"), panel = $("advPanel");
    if (!tabs || !panel) return;
    tabs.innerHTML = ADVENTURES.map(a =>
      '<button type="button" class="bp-tab' + (a.id === activeAdv ? ' active' : '') + '" role="tab" aria-selected="' + (a.id === activeAdv) + '" data-adv="' + a.id + '">' + esc(a.title) + '</button>'
    ).join("");
    const cur = ADVENTURES.find(a => a.id === activeAdv) || ADVENTURES[0];
    panel.innerHTML =
      '<div class="adv-card">' +
        '<div class="adv-top">' +
          '<div><div class="adv-kicker">' + esc(cur.kicker) + ' · <b>' + esc(cur.duration) + '</b></div><h3>' + esc(cur.title) + '</h3><p>' + esc(cur.blurb) + '</p></div>' +
          '<div class="bp-actions"><a class="bp-btn primary" href="' + cur.gRoute + '" target="_blank" rel="noopener">Google Maps Route</a><a class="bp-btn" href="' + cur.aRoute + '" target="_blank" rel="noopener">Apple Maps</a></div>' +
        '</div>' +
        '<ol class="adv-stops">' + cur.stops.map((st, idx) => {
          const s = byId[st.id];
          if (!s) return "";
          return '<li class="adv-stop" role="button" tabindex="0" data-jump-spot="' + s.id + '">' +
            '<div class="adv-num">0' + (idx + 1) + '</div>' +
            '<img class="adv-thumb" loading="lazy" src="' + s.photo + '" alt="' + esc(s.name) + '">' +
            '<div class="adv-body">' +
              '<div class="adv-leg">' + esc(st.leg) + ' · <span>Suggested stay: ' + esc(st.stay) + '</span></div>' +
              '<div class="adv-nm">' + esc(s.name) + (s.price ? ' <b class="gprice">' + esc(s.price) + '</b>' : '') + '</div>' +
              '<p>' + esc(st.note) + '</p>' +
            '</div>' +
            '<span class="adv-go">Map ›</span>' +
          '</li>';
        }).join("") + '</ol>' +
      '</div>';
  }
  if ($("advTabs")) {
    $("advTabs").addEventListener("click", e => {
      const b = e.target.closest("[data-adv]");
      if (!b) return;
      activeAdv = b.dataset.adv;
      renderAdventures();
    });
  }
  if ($("advPanel")) {
    $("advPanel").addEventListener("click", e => {
      if (e.target.closest("a")) return;
      const b = e.target.closest("[data-jump-spot]");
      if (b) jump(b.dataset.jumpSpot);
    });
  }
  renderAdventures();

  /* =========================================================================
     4. WHAT'S HAPPENING THIS WEEK (Strict Auto-Expiring Client-Side Filter!)
     ========================================================================= */
  const DATED_EVENTS = [
    {
      "title": "Victorian Christmas Tours at Historic Stranahan House",
      "when": "Dec 16–20, 2026 · Evenings from 5:00 PM (ticketed)",
      "where": "Historic Stranahan House · 335 SE 6th Ave, Fort Lauderdale",
      "desc": "Candlelit, holiday-decorated evening tours of Fort Lauderdale’s oldest house on the New River.",
      "url": "https://stranahanhouse.org/victorian-christmas-tours/",
      "source": "Historic Stranahan House Museum",
      "expires": "2026-12-20"
    },
    {
      "title": "Riverwalk Stone Crab & Seafood Festival",
      "when": "Saturday, Jan 9, 2027",
      "where": "Esplanade Park · Riverwalk, downtown Fort Lauderdale",
      "desc": "Riverwalk’s signature festival of Florida stone crab, seafood, live music, and drinks on the New River.",
      "url": "https://www.goriverwalk.com/greater-fort-lauderdale-events/riverwalk-stone-crab-seafood-festival",
      "source": "Riverwalk Fort Lauderdale",
      "expires": "2027-01-09"
    },
    {
      "title": "39th Annual Las Olas Art Fair (Part I)",
      "when": "Jan 9–10, 2027 · 10:00 AM–5:00 PM",
      "where": "East Las Olas Boulevard, Fort Lauderdale",
      "desc": "Nearly 300 local, national, and international artists line Las Olas Boulevard for one of the nation’s top outdoor fine-art shows.",
      "url": "https://www.lasolasboulevard.com/community/artfair",
      "source": "Las Olas Boulevard",
      "expires": "2027-01-10"
    },
    {
      "title": "Las Olas Community Festival",
      "when": "Sunday, Jan 17, 2027",
      "where": "Las Olas Boulevard, Fort Lauderdale",
      "desc": "A community street festival along Las Olas with local vendors, food, and live entertainment.",
      "url": "https://www.lasolasfestival.com/",
      "source": "Las Olas Community Festival",
      "expires": "2027-01-17"
    }
  ];

  const RECURRING_EVENTS = [
    {
      "title": "The MKT · Las Olas Oceanside Park Weekend Market",
      "when": "Most weekends · check the park calendar for hours",
      "where": "Las Olas Oceanside Park · 3000 E Las Olas Blvd",
      "desc": "Farmers, antiques, and artisan stalls on the oceanfront lawn, plus yoga and concerts on many weekends.",
      "url": "https://lasolaspark.com/areas/market-events.html",
      "source": "Las Olas Oceanside Park"
    }
  ];

  const LIVE_CALENDARS = [
    {
      "label": "Las Olas Boulevard Events ↗",
      "url": "https://www.lasolasboulevard.com/event-list"
    },
    {
      "label": "Riverwalk Fort Lauderdale Events ↗",
      "url": "https://www.goriverwalk.com/greater-fort-lauderdale-events"
    },
    {
      "label": "Las Olas Oceanside Park ↗",
      "url": "https://lasolaspark.com/areas/market-events.html"
    },
    {
      "label": "City of Fort Lauderdale Calendar ↗",
      "url": "https://www.fortlauderdale.gov/Explore-FTL/Event-Calendar"
    }
  ];

  function todayIsoLocal() {
    // Format local date in YYYY-MM-DD (America/New_York when available)
    try {
      const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
      if (/^\d{4}-\d{2}-\d{2}$/.test(parts)) return parts;
    } catch (e) {}
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function renderHappening() {
    const grid = $("happeningGrid"), cals = $("happeningCals");
    if (!grid) return;
    const today = todayIsoLocal();
    const activeDated = DATED_EVENTS.filter(ev => ev.expires >= today);
    const items = activeDated.concat(RECURRING_EVENTS);
    grid.innerHTML = items.map(ev =>
      '<article class="ev-card" data-expires="' + esc(ev.expires || "recurring") + '">' +
        '<div class="ev-when">' + esc(ev.when) + '</div>' +
        '<h3>' + esc(ev.title) + '</h3>' +
        '<div class="ev-where">' + esc(ev.where) + '</div>' +
        '<p>' + esc(ev.desc) + '</p>' +
        '<div class="ev-foot"><span class="ev-src">' + esc(ev.source) + '</span><a class="ev-link" href="' + esc(ev.url) + '" target="_blank" rel="noopener">Official Details ↗</a></div>' +
      '</article>'
    ).join("");
    if (cals) {
      cals.innerHTML = LIVE_CALENDARS.map(c => '<a class="ev-cal-pill" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.label) + '</a>').join("");
    }
  }
  renderHappening();

  /* =========================================================================
     5. COMPACT NATURE PASSPORT INLINE WIDGET SYNC
     ========================================================================= */
  const openPassportInline = $("openPassportInline");
  if (openPassportInline) {
    openPassportInline.addEventListener("click", () => {
      const btn = $("crawlBtn");
      if (btn) btn.click();
    });
  }
  function syncCompactPassport() {
    const label = $("progressLabel");
    const mini = $("compactPassportCount");
    const dots = $("compactPassportDots");
    if (!label || !mini) return;
    const txt = label.textContent || "0 of 5";
    const m = txt.match(/(\d+)/);
    const n = m ? parseInt(m[1], 10) : 0;
    mini.textContent = n + " of 5 stamped";
    if (dots) {
      dots.querySelectorAll("i").forEach((el, idx) => el.classList.toggle("on", idx < n));
    }
  }
  syncCompactPassport();
  const progObsTarget = $("progressLabel");
  if (progObsTarget && typeof MutationObserver !== "undefined") {
    new MutationObserver(syncCompactPassport).observe(progObsTarget, { childList: true, characterData: true, subtree: true });
  }

  /* =========================================================================
     6. PERSISTENT EMERGENCY & ESSENTIALS DRAWER (Accessible from Anywhere!)
     ========================================================================= */
  const emgFloatBtn = $("emgFloatBtn");
  const emgModal = $("emgModal");
  const emgModalClose = $("emgModalClose");
  const emgModalBackdrop = $("emgModalBackdrop");

  function buildEmgDrawerContent() {
    const mount = $("emgDrawerSpots");
    if (!mount) return;
    const ids = ["holycross", "bhmc", "mdnow", "urgentcare", "cvs", "publix", "traderjoes"];
    mount.innerHTML = ids.map(id => {
      const s = byId[id];
      if (!s) return "";
      const d = dirLinks(s.lat, s.lng);
      const tel = s.phone ? "tel:+1" + s.phone.replace(/\D/g, "") : "";
      return '<div class="emd-item">' +
        '<div><div class="emd-nm">' + esc(s.name) + '</div><div class="emd-sub">' + esc(s.time) + ' · ' + esc(s.address) + '</div></div>' +
        '<div class="emd-acts">' +
          (tel ? '<a class="emd-btn call" href="' + tel + '">Call</a>' : '') +
          '<a class="emd-btn" href="' + d.apple + '" target="_blank" rel="noopener">Apple</a>' +
          '<a class="emd-btn" href="' + d.google + '" target="_blank" rel="noopener">Google</a>' +
        '</div></div>';
    }).join("");
  }
  buildEmgDrawerContent();

  function openEmgModal() {
    if (!emgModal) return;
    emgModal.hidden = false;
    requestAnimationFrame(() => emgModal.classList.add("show"));
  }
  function closeEmgModal() {
    if (!emgModal) return;
    emgModal.classList.remove("show");
    setTimeout(() => { emgModal.hidden = true; }, 180);
  }
  if (emgFloatBtn) emgFloatBtn.addEventListener("click", openEmgModal);
  if (emgModalClose) emgModalClose.addEventListener("click", closeEmgModal);
  if (emgModalBackdrop) emgModalBackdrop.addEventListener("click", closeEmgModal);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && emgModal && !emgModal.hidden) closeEmgModal(); });

  /* =========================================================================
     7. HERO SMOOTH NAVIGATION HELPERS
     ========================================================================= */
  const heroJumpMap = {
    qaExploreMap: "app",
    qaGolf: "sec-golf",
    qaDateNight: "sec-datenight",
    qaBeachPlanner: "sec-beach",
    qaHalfDay: "sec-adventures",
    qaHappening: "sec-happening",
    qaUpgrades: "sec-upgrades"
  };
  Object.entries(heroJumpMap).forEach(([btnId, targetId]) => {
    const b = $(btnId);
    if (!b) return;
    b.addEventListener("click", () => {
      const el = $(targetId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  window.FC_V2_CONCIERGE = { openEmgModal, closeEmgModal, todayIsoLocal, DATED_EVENTS };
})();
