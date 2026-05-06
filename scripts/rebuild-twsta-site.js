const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const siteUrl = "https://twstatours.com";

const sameAs = [
  "https://www.tripadvisor.com/Attraction_Review-g293791-d25306880-Reviews-Twsta_Tours-Addis_Ababa.html",
  "https://share.google/3m54s64MvFrEHmYe2",
  "https://t.me/Twsta_Tours",
  "https://www.instagram.com/twsta.tours?igsh=dHZvb3diaXozbG44",
  "https://www.facebook.com/twstaexpedition",
  "https://www.tiktok.com/@twsta_expedition?_r=1&_t=ZS-95wAtUfFbpE",
  "https://www.linkedin.com/company/twsta-expeditions-ethiopia/"
];

const keywords = "Ethiopia tours, Twsta Tours, Lalibela tours, Danakil Depression, Bale Mountains, Arba Minch, Awash National Park, Simien Mountains, Omo Valley, Addis Ababa city tour";

const navItems = [
  ["Home", "index.html", "home"],
  ["About", "about.html", "about"],
  ["Destination", "destinations.html", "destinations"],
  ["Tours", "tours.html", "tours"],
  ["Blogs", "blogs.html", "blogs"],
  ["Twsta Coffee", "coffee.html", "coffee"],
  ["Contact", "contact.html", "contact"]
];

function file(name) {
  return path.join(root, name);
}

function read(name) {
  return fs.existsSync(file(name)) ? fs.readFileSync(file(name), "utf8") : "";
}

function write(name, content) {
  fs.writeFileSync(file(name), content.trim() + "\n");
}

function decodeHtml(value = "") {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripTags(value = "") {
  return decodeHtml(value.replace(/<[^>]*>/g, " "));
}

function cleanCopy(value = "") {
  return decodeHtml(value)
    .replace(/([a-z])([A-Z][a-z])/g, "$1 $2")
    .replace(/([.!?])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(value = "") {
  return decodeHtml(value)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function truncate(value = "", size = 155) {
  const text = decodeHtml(value);
  return text.length > size ? `${text.slice(0, size - 3).trim()}...` : text;
}

function splitTitle(title) {
  const clean = decodeHtml(title.replace(/\s+\|\s+Twsta Tours$/, ""));
  const parts = clean.split(/\s+[–-]\s+|\s+\|\s+/).filter(Boolean);
  if (parts.length >= 3) return parts.slice(0, 3);
  const words = clean.split(/\s+/);
  if (words.length <= 4) return [clean, "Ethiopia", "With Twsta"];
  const first = words.slice(0, Math.ceil(words.length / 3)).join(" ");
  const second = words.slice(Math.ceil(words.length / 3), Math.ceil(words.length * 2 / 3)).join(" ");
  const third = words.slice(Math.ceil(words.length * 2 / 3)).join(" ");
  return [first, second || "Ethiopia", third || "With Twsta"];
}

function schema(extra = {}) {
  const { type, ...rest } = extra;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": type || "TravelAgency",
    name: rest.name || "Twsta Tours",
    address: "Addis Ababa, Ethiopia",
    telephone: "+251984811285",
    email: "info@twstatours.com",
    url: siteUrl,
    sameAs,
    ...rest
  });
}

function head({ title, description, page, type = "website", image = "assets/brand/twsta-lol.png", extraSchema = "" }) {
  const canonical = page === "index.html" ? `${siteUrl}/` : `${siteUrl}/${page}`;
  const json = extraSchema || schema();
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(truncate(description, 160))}">
  <meta name="keywords" content="${escapeHtml(keywords)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${canonical}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(truncate(description, 180))}">
  <meta property="og:type" content="${type}">
  <meta property="og:image" content="${siteUrl}/${image}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="styles.css">
  <script type="application/ld+json">${json}</script>
</head>`;
}

function header(active) {
  return `<body>
<header class="site-header">
  <nav class="nav" aria-label="Primary navigation">
    <a class="brand" href="index.html"><img src="assets/brand/logo-header.png" alt="Twsta Tours logo"></a>
    <button class="menu-button" type="button" aria-label="Open menu" aria-expanded="false"><span></span></button>
    <div class="nav-links">
      ${navItems.map(([label, href, key]) => `<a class="${key === active ? "active" : ""}" href="${href}">${label}</a>`).join("\n      ")}
    </div>
    <a class="nav-cta" href="contact.html">Plan my trip</a>
  </nav>
</header>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="footer-grid">
    <div>
      <img src="assets/brand/logo-header.png" alt="Twsta Tours logo">
      <p>Twsta Tours creates memory-rich Ethiopian journeys through heritage, mountains, wildlife, coffee, and our own discovered Twsta Trails.</p>
    </div>
    <div>
      <h3>Explore</h3>
      <div class="footer-links">
        <a href="about.html">About</a>
        <a href="destinations.html">Destinations</a>
        <a href="tours.html">Tours</a>
        <a href="blogs.html">Blogs</a>
      </div>
    </div>
    <div>
      <h3>Trust</h3>
      <div class="footer-links">
        <a href="${sameAs[1]}" target="_blank" rel="noopener">Google Business Profile</a>
        <a href="${sameAs[0]}" target="_blank" rel="noopener">TripAdvisor</a>
        <a href="contact.html">Plan My Trip</a>
      </div>
    </div>
    <div>
      <h3>Social Networks</h3>
      <div class="footer-links social-links">
        <a href="${sameAs[2]}" target="_blank" rel="noopener">Telegram</a>
        <a href="${sameAs[3]}" target="_blank" rel="noopener">Instagram</a>
        <a href="${sameAs[4]}" target="_blank" rel="noopener">Facebook</a>
        <a href="${sameAs[5]}" target="_blank" rel="noopener">TikTok</a>
        <a href="${sameAs[6]}" target="_blank" rel="noopener">LinkedIn</a>
      </div>
    </div>
  </div>
  <div class="footer-bottom">© 2026 Twsta Tours. Addis Ababa, Ethiopia · +251 984 811 285 · info@twstatours.com</div>
</footer>
<script src="script.js"></script>
</body>
</html>`;
}

const categoryMeta = {
  "Afar and Danakil": {
    image: "assets/travel/danakil.jpg",
    page: "tour-category-afar-and-danakil.html",
    line: "Salt flats, lava glow, Afar culture, Dallol color fields, and one of Earth’s most dramatic expedition landscapes.",
    signal: "Fire + Salt"
  },
  "City Tour": {
    image: "assets/travel/addis.jpg",
    page: "tour-category-city-tour.html",
    line: "Addis Ababa through museums, Merkato energy, Entoto views, craft streets, culture, and coffee ceremony.",
    signal: "Urban Pulse"
  },
  "Eco Tours": {
    image: "assets/travel/konso.jpg",
    page: "tour-category-eco-tours.html",
    line: "Agro experiences, honey harvesting, teff routes, farm visits, rural knowledge, and community-led discovery.",
    signal: "Agro Sync"
  },
  "Harar": {
    image: "assets/travel/harar.jpg",
    page: "tour-category-harar.html",
    line: "Fortified alleys, Harari houses, markets, shrines, color, and the famous evening hyena-feeding tradition.",
    signal: "Walled City"
  },
  "Hiking Events": {
    image: "assets/travel/wenchi.jpg",
    page: "tour-category-hiking-events.html",
    line: "Wenchi, Langano, Suba Menagesha, forest air, crater lakes, campfire routes, and weekend nature escapes.",
    signal: "Weekend Terrain"
  },
  "Historical Route": {
    image: "assets/travel/gondar.jpg",
    page: "tour-category-historical-route.html",
    line: "Lalibela, Axum, Gondar, Bahir Dar, Lake Tana, castles, rock-hewn churches, and living pilgrimage.",
    signal: "UNESCO Thread"
  },
  "Omo Valley Tribe": {
    image: "assets/travel/omo.jpg",
    page: "tour-category-omo-valley-tribe.html",
    line: "Markets, ceremonies, communities, river landscapes, and respectful cultural journeys through southern Ethiopia.",
    signal: "Living Culture"
  },
  "Special tours": {
    image: "assets/travel/coffee.jpg",
    page: "tour-category-special-tours.html",
    line: "Coffee-origin journeys, birding routes, sensory travel, expert-led niche experiences, and custom field interests.",
    signal: "Rare Tracks"
  },
  "Trekking Routes": {
    image: "assets/travel/bale.jpg",
    page: "tour-category-trekking-routes.html",
    line: "Bale and Simien routes with escarpments, alpine plateaus, endemic wildlife, trekking days, and highland air.",
    signal: "Altitude Mode"
  },
  "Twsta Trail Tours": {
    image: "assets/travel/twsta-trail.jpg",
    page: "tour-category-twsta-trail-tours.html",
    line: "Twsta-discovered trails, Gota Dngay, village paths, highland memories, and routes shaped by our own fieldwork.",
    signal: "Our Own Trail"
  },
  "Wildlife Tours": {
    image: "assets/travel/awash.jpg",
    page: "tour-category-wildlife-tours.html",
    line: "Awash, Arba Minch, Nechisar, Lake Chamo, savannahs, waterfalls, birdlife, hippos, crocodiles, and Rift Valley viewpoints.",
    signal: "Wildlife Radar"
  }
};

const destinations = [
  { group: "UNESCO World Heritage Destinations", title: "Aksum", slug: "aksum", image: "assets/travel/gondar.jpg", blurb: "Ancient stelae, royal tombs, Queen of Sheba legends, and one of Ethiopia’s deepest spiritual stories.", routes: ["Historical Route"] },
  { group: "UNESCO World Heritage Destinations", title: "Simien Mountains National Park", slug: "simien-mountains", image: "assets/travel/simien.jpg", blurb: "Jagged escarpments, highland trekking, gelada baboons, Walia ibex, and unforgettable viewpoints.", routes: ["Trekking Routes", "Historical Route"] },
  { group: "UNESCO World Heritage Destinations", title: "Fasil Ghebbi, Gondar", slug: "gondar", image: "assets/travel/gondar.jpg", blurb: "Royal castles, Fasil’s Bath, Timkat traditions, and Ethiopia’s imperial Camelot atmosphere.", routes: ["Historical Route", "Twsta Trail Tours"] },
  { group: "UNESCO World Heritage Destinations", title: "Lalibela", slug: "lalibela", image: "assets/travel/lalibela.jpg", blurb: "Eleven rock-hewn churches, living pilgrimage, sacred courtyards, and one of the world’s great faith landscapes.", routes: ["Historical Route"] },
  { group: "UNESCO World Heritage Destinations", title: "Lower Valley of the Omo", slug: "omo-valley", image: "assets/travel/omo.jpg", blurb: "A living cultural landscape with indigenous communities, markets, ceremonies, and deep human heritage.", routes: ["Omo Valley Tribe"] },
  { group: "UNESCO World Heritage Destinations", title: "Lower Valley of the Awash", slug: "lower-awash", image: "assets/travel/awash.jpg", blurb: "The landscape of human origins, known for Lucy and the earliest chapters of the human story.", routes: ["Wildlife Tours", "Special tours"] },
  { group: "UNESCO World Heritage Destinations", title: "Konso Cultural Landscape", slug: "konso", image: "assets/travel/konso.jpg", blurb: "Terraced hillsides, waka traditions, communal villages, and a model of sustainable settlement.", routes: ["Omo Valley Tribe", "Eco Tours"] },
  { group: "UNESCO World Heritage Destinations", title: "Harar Jugol", slug: "harar", image: "assets/travel/harar.jpg", blurb: "Fortified alleys, Harari houses, markets, shrines, and the famous night hyena-feeding tradition.", routes: ["Harar"] },
  { group: "Other Signature Destinations", title: "Bale Mountains National Park", slug: "bale-mountains", image: "assets/travel/bale.jpg", blurb: "Alpine plateaus, forests, endemic wildlife, Ethiopian wolves, and highland trekking routes.", routes: ["Trekking Routes", "Special tours"] },
  { group: "Other Signature Destinations", title: "Addis Ababa", slug: "addis-ababa", image: "assets/travel/addis.jpg", blurb: "Museums, Merkato, Entoto, coffee houses, diplomatic history, and the cultural gateway to Ethiopia.", routes: ["City Tour", "Special tours"] },
  { group: "Other Signature Destinations", title: "Danakil Depression and Erta Ale", slug: "danakil-depression", image: "assets/travel/danakil.jpg", blurb: "Salt flats, Dallol colors, Afar landscapes, camel caravans, and the glow of Erta Ale.", routes: ["Afar and Danakil"] },
  { group: "Other Signature Destinations", title: "Bahir Dar", slug: "bahir-dar", image: "assets/travel/bahir-dar.jpg", blurb: "Lake Tana monasteries, Blue Nile Falls, calm lakeside rhythm, and northern-route heritage.", routes: ["Historical Route"] },
  { group: "Other Signature Destinations", title: "Awash National Park", slug: "awash-national-park", image: "assets/travel/awash.jpg", blurb: "Acacia savannah, Awash River waterfalls, wildlife viewing, birding, and an easy escape from Addis.", routes: ["Wildlife Tours", "Special tours"] },
  { group: "Other Signature Destinations", title: "Arba Minch, Lake Chamo and Lake Abaya", slug: "arba-minch", image: "assets/travel/arba-minch.jpg", blurb: "Forty Springs, Rift Valley views, Lake Chamo boat trips, crocodiles, hippos, and southern warmth.", routes: ["Wildlife Tours", "Omo Valley Tribe"] },
  { group: "Other Signature Destinations", title: "Nechisar National Park", slug: "nechisar", image: "assets/travel/arba-minch.jpg", blurb: "White-grass plains, zebras, gazelles, birdlife, and a lake-and-safari combination near Arba Minch.", routes: ["Wildlife Tours"] },
  { group: "Other Signature Destinations", title: "Wenchi Crater Lake", slug: "wenchi", image: "assets/travel/wenchi.jpg", blurb: "A volcanic lake with hiking, horseback routes, island monasteries, village paths, and quiet scenery.", routes: ["Hiking Events"] },
  { group: "Other Signature Destinations", title: "Lake Langano", slug: "langano", image: "assets/travel/langano.jpg", blurb: "Warm swimmable water, golden shores, camping, birdwatching, sunsets, and relaxed weekend travel.", routes: ["Hiking Events"] },
  { group: "Other Signature Destinations", title: "Debre Sina", slug: "debre-sina", image: "assets/travel/simien.jpg", blurb: "Cool highland air, dramatic escarpments, mountain viewpoints, and a peaceful scenic road pause.", routes: ["Hiking Events", "Eco Tours"] },
  { group: "Other Signature Destinations", title: "Koisha", slug: "koisha", image: "assets/travel/konso.jpg", blurb: "An emerging eco-tourism route with green hills, traditional rural life, and off-path discovery.", routes: ["Eco Tours"] },
  { group: "Other Signature Destinations", title: "Gorgora", slug: "gorgora", image: "assets/travel/bahir-dar.jpg", blurb: "Lake Tana calm, monastery heritage, birdlife, and a slow lakeside retreat in northern Ethiopia.", routes: ["Historical Route"] },
  { group: "Other Signature Destinations", title: "Shashemene", slug: "shashemene", image: "assets/travel/coffee.jpg", blurb: "A culturally diverse southern stop with Rastafarian heritage and access to lake-country routes.", routes: ["Special tours", "Hiking Events"] },
  { group: "Other Signature Destinations", title: "Entoto Mountain", slug: "entoto", image: "assets/travel/addis.jpg", blurb: "Panoramic Addis views, eucalyptus trails, churches, royal history, and a fresh mountain atmosphere.", routes: ["City Tour"] }
];

const itineraryImageRules = [
  [/lalibela/, "assets/travel/lalibela.jpg"],
  [/danakil|dallol|erta ale|afar/, "assets/travel/danakil.jpg"],
  [/bale/, "assets/travel/bale.jpg"],
  [/simien/, "assets/travel/simien.jpg"],
  [/arba minch|nechisar|nechi sar|chamo|abaya/, "assets/travel/arba-minch.jpg"],
  [/awash/, "assets/travel/awash.jpg"],
  [/omo|tribal|tribe/, "assets/travel/omo.jpg"],
  [/konso/, "assets/travel/konso.jpg"],
  [/harar/, "assets/travel/harar.jpg"],
  [/langano/, "assets/travel/langano.jpg"],
  [/wenchi/, "assets/travel/wenchi.jpg"],
  [/coffee/, "assets/travel/coffee.jpg"],
  [/bird/, "assets/travel/birding.jpg"],
  [/twsta|gota|dngay/, "assets/travel/twsta-trail.jpg"],
  [/addis|city tour|shopping|entoto/, "assets/travel/addis.jpg"],
  [/bahir dar|lake tana|gorgora/, "assets/travel/bahir-dar.jpg"],
  [/gondar|historical route|northern historical/, "assets/travel/gondar.jpg"],
  [/eco|teff|honey|abergina|koisha/, "assets/travel/konso.jpg"]
];

function itineraryImage({ title, description, category, program, source, parsedImage }) {
  const text = [title, program, category, source, description].join(" ").toLowerCase();
  const matched = itineraryImageRules.find(([pattern]) => pattern.test(text));
  return matched?.[1] || categoryMeta[category]?.image || parsedImage;
}

function parseItinerary(name) {
  const html = read(name);
  const title = decodeHtml((html.match(/<title>(.*?)\s+\|\s+Twsta Tours<\/title>/) || [])[1] || name.replace(/\.html$/, ""));
  let description = cleanCopy((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || title);
  const parsedImage =
    (html.match(/<div class="hero-media"><img src="([^"]*)"/) || [])[1] ||
    (html.match(/<div class="itinerary-visual reveal">\s*<img src="([^"]*)"/) || [])[1] ||
    "assets/travel/lalibela.jpg";
  const category = decodeHtml((html.match(/<div><span>Category<\/span><strong>(.*?)<\/strong><\/div>/) || [])[1] || (html.match(/<p class="eyebrow reveal">(.*?)<\/p>/) || [])[1] || "Custom Tour");
  const program = decodeHtml((html.match(/<div><span>Program<\/span><strong>(.*?)<\/strong><\/div>/) || [])[1] || "Custom");
  const source =
    decodeHtml((html.match(/<strong>Source:<\/strong>\s*([^<]+)/) || [])[1] || "") ||
    decodeHtml((html.match(/<div><strong>(.*?)<\/strong><small>Program source<\/small><\/div>/) || [])[1] || "");
  const image = itineraryImage({ title, description, category, program, source, parsedImage });
  const days = [];
  const cardRegex = /<article class="day-card reveal"[^>]*data-step="([^"]*)"[^>]*>(?:\s*<div class="day-index">.*?<\/div>)?\s*<div>\s*<h3>(.*?)<\/h3>\s*<p>(.*?)<\/p>\s*<\/div>\s*<\/article>/gs;
  let match;
  while ((match = cardRegex.exec(html))) {
    days.push({
      code: decodeHtml(match[1]),
      title: decodeHtml(match[2]),
      text: cleanCopy(match[3])
    });
  }
  if (!days.length) {
    days.push({ code: "ROUTE", title: "Custom itinerary", text: description });
  }
  if (description.endsWith("...") && days[0]?.text) {
    description = cleanCopy(`${title}. ${days[0].text}`);
  }
  return { file: name, title, description, image, category, program, source, days };
}

const itineraryFiles = fs
  .readdirSync(root)
  .filter((name) => /^itinerary-.*\.html$/.test(name))
  .sort();

const itineraries = itineraryFiles.map(parseItinerary);
const publicItineraries = itineraries.filter((item) => categoryMeta[item.category]);
const grouped = publicItineraries.reduce((acc, item) => {
  (acc[item.category] ||= []).push(item);
  return acc;
}, {});

function card(item, index = 0) {
  return `<article class="tour-card reveal" style="--reveal-delay:${Math.min(index * 55, 260)}ms">
  <a href="${item.file}">
    <img src="${item.image}" alt="${escapeHtml(item.title)}">
    <div class="card-body">
      <div class="tag-row"><span class="tag">${escapeHtml(item.program)}</span><span class="tag">${escapeHtml(item.category)}</span></div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(truncate(item.description, 150))}</p>
      <span class="text-link">Open itinerary</span>
    </div>
  </a>
</article>`;
}

function destinationCard(destination, index = 0) {
  return `<article class="destination-card reveal" style="--reveal-delay:${Math.min(index * 45, 280)}ms">
  <a href="destination-${destination.slug}.html">
    <img src="${destination.image}" alt="${escapeHtml(destination.title)} Ethiopia destination">
    <div class="card-body">
      <span class="tag">${escapeHtml(destination.group.replace(" Destinations", ""))}</span>
      <h3>${escapeHtml(destination.title)}</h3>
      <p>${escapeHtml(destination.blurb)}</p>
      <span class="text-link">Enter destination</span>
    </div>
  </a>
</article>`;
}

function subHero({ eyebrow, lines, copy, image = "assets/travel/lalibela.jpg", className = "" }) {
  return `<section class="hero subhero ${className}">
  <div class="subhero-art">
    <img src="${image}" alt="${escapeHtml(lines.join(" "))}">
    <div class="terrain-lines" aria-hidden="true"></div>
  </div>
  <div class="hero-content">
    <p class="eyebrow reveal">${escapeHtml(eyebrow)}</p>
    <h1 class="hero-title-lines reveal">${lines.map((line) => `<span>${escapeHtml(line)}</span>`).join("")}</h1>
    <p class="hero-copy reveal">${escapeHtml(copy)}</p>
  </div>
</section>`;
}

function buildHome() {
  const featured = [
    "Historical Route",
    "Afar and Danakil",
    "Trekking Routes",
    "Wildlife Tours",
    "Twsta Trail Tours",
    "Special tours"
  ];
  const worlds = destinations.filter((item) => ["Lalibela", "Aksum", "Fasil Ghebbi, Gondar", "Bale Mountains National Park", "Danakil Depression and Erta Ale", "Arba Minch, Lake Chamo and Lake Abaya", "Awash National Park", "Lake Langano", "Wenchi Crater Lake", "Konso Cultural Landscape", "Harar Jugol", "Lower Valley of the Omo"].includes(item.title));
  const spotlight = publicItineraries
    .filter((item) => ["itinerary-historical-route-3-days-tour-to-lalibela.html", "itinerary-afar-and-danakil-4-days-danakil-depression.html", "itinerary-trekking-routes-bale-mountains-7-days-bale-mountains.html", "itinerary-wildlife-tours-arba-minch-nechisar-custom.html", "itinerary-twsta-trail-tours-twsta-trails-gota-dngay-5-days-tour.html", "itinerary-special-tours-coffee-tours-5-days-coffee-tour.html"].includes(item.file))
    .slice(0, 6);

  return `${head({
    title: "Twsta Tours | Modern Ethiopia Tours, Lalibela, Danakil, Bale and Twsta Trails",
    description: "Plan creative Ethiopia tours with Twsta Tours: Lalibela, Axum, Gondar, Danakil Depression, Bale Mountains, Arba Minch, Awash, Omo Valley, coffee tours and Twsta Trails.",
    page: "index.html"
  })}
${header("home")}
<main>
  <section class="hero home-hero">
    <div class="hero-photo-stack" aria-label="Ethiopia travel worlds by Twsta Tours">
      <figure class="hero-photo-main">
        <img src="assets/travel/twsta-trail.jpg" alt="Twsta Trails in Ethiopia">
        <figcaption><span>Memory Atlas</span><strong>Trails · culture · nature</strong></figcaption>
      </figure>
      <div class="hero-mini-photo one"><img src="assets/travel/danakil.jpg" alt="Danakil Depression Ethiopia"></div>
      <div class="hero-mini-photo two"><img src="assets/travel/coffee.jpg" alt="Ethiopian coffee experience"></div>
    </div>
    <div class="hero-content">
      <p class="eyebrow reveal">Ethiopian tours and expeditions</p>
      <h1 class="hero-title-lines reveal"><span>Ethiopia</span><span>Beyond</span><span>With Twsta</span></h1>
      <p class="hero-copy reveal">A creative travel house beyond ordinary maps: heritage cities, volcanic frontiers, mountain trails, wildlife lakes, coffee origins, and community-rooted Ethiopian journeys.</p>
      <div class="hero-actions reveal">
        <a class="button" href="tours.html">Explore tours</a>
        <a class="button alt" href="destinations.html">See destinations</a>
      </div>
      <div class="hero-stats reveal">
        <div><strong>${publicItineraries.length}+</strong><span>Programs online</span></div>
        <div><strong>${Object.keys(grouped).length}</strong><span>Tour worlds</span></div>
        <div><strong>24/7</strong><span>Route planning</span></div>
      </div>
    </div>
  </section>

  <div class="route-ribbon">
    <a href="destination-lalibela.html"><span>Heritage</span><strong>Lalibela / Axum / Gondar</strong></a>
    <a href="destination-danakil-depression.html"><span>Extreme</span><strong>Danakil / Dallol / Erta Ale</strong></a>
    <a href="destination-bale-mountains.html"><span>Altitude</span><strong>Bale / Simien / Twsta Trails</strong></a>
    <a href="destination-arba-minch.html"><span>Wild</span><strong>Awash / Arba Minch / Nechisar</strong></a>
  </div>

  <section class="section journey-scroll">
    <div class="journey-image-panel reveal">
      <img src="assets/travel/simien.jpg" alt="Simien Mountains travel route">
      <div class="journey-panel-copy">
        <span>Simple route language</span>
        <strong>Real places first. Clean patterns second.</strong>
        <small>Mountains, lakes, coffee, culture, and field-tested Twsta trails.</small>
      </div>
    </div>
    <div class="journey-copy">
      <article class="route-stage reveal" data-point="0">
        <span>01 / Addis ignition</span>
        <h2>Start with the city pulse.</h2>
        <p>National Museum, Entoto, Merkato, coffee ceremony, craft streets, and the first route briefing before the road opens.</p>
      </article>
      <article class="route-stage reveal" data-point="1">
        <span>02 / Sacred north</span>
        <h2>Move through Lalibela, Axum, Gondar.</h2>
        <p>Rock-hewn churches, imperial castles, Lake Tana monasteries, pilgrimage routes, and UNESCO heritage told with context.</p>
      </article>
      <article class="route-stage reveal" data-point="2">
        <span>03 / Wild altitude</span>
        <h2>Climb into Bale, Simien, Twsta Trails.</h2>
        <p>Highland air, endemic wildlife, escarpments, village paths, and Twsta’s own discovered route to Gota Dngay.</p>
      </article>
      <article class="route-stage reveal" data-point="3">
        <span>04 / Rift and frontier</span>
        <h2>Drop into Danakil, Awash, Arba Minch.</h2>
        <p>Salt, lava, waterfalls, savannah, Lake Chamo wildlife, and southern cultural worlds arranged with care.</p>
      </article>
    </div>
  </section>

  <section class="section dark-section">
    <div class="section-head reveal">
      <p class="eyebrow">Major travel worlds</p>
      <h2>More than a list of places.</h2>
      <p class="section-lead">Twsta organizes Ethiopia as connected travel worlds, so every destination feels part of a living route.</p>
    </div>
    <div class="world-grid">
      ${worlds.map((item, index) => `<a class="world-card reveal" style="--reveal-delay:${index * 40}ms" href="destination-${item.slug}.html"><span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.blurb)}</small></a>`).join("\n      ")}
    </div>
  </section>

  <section class="section">
    <div class="section-head reveal">
      <p class="eyebrow">Tour categories</p>
      <h2>Choose the kind of Ethiopia you want to feel.</h2>
      <p class="section-lead">Each category now has its own page, with programs and itineraries separated clearly.</p>
    </div>
    <div class="category-grid">
      ${featured.map((name, index) => {
        const meta = categoryMeta[name];
        return `<a class="category-tile reveal" style="--reveal-delay:${index * 60}ms" href="${meta.page}">
          <img src="${meta.image}" alt="${escapeHtml(name)}">
          <span>${escapeHtml(meta.signal)}</span>
          <h3>${escapeHtml(name)}</h3>
          <p>${escapeHtml(meta.line)}</p>
        </a>`;
      }).join("\n      ")}
    </div>
  </section>

  <section class="section trail-feature">
    <div class="trail-visual reveal">
      <img src="assets/travel/twsta-trail.jpg" alt="Twsta Trail Tours">
      <div class="trail-pattern" aria-hidden="true"></div>
    </div>
    <div class="trail-copy reveal">
      <p class="eyebrow">Twsta Trails</p>
      <h2>Our own routes, discovered by Twsta.</h2>
      <p>These are not generic checklist trips. Twsta Trails are field-built routes shaped by walking, listening, testing, and returning, including the Gota Dngay trail experience.</p>
      <a class="button" href="tour-category-twsta-trail-tours.html">Open Twsta Trails</a>
    </div>
  </section>

  <section class="section">
    <div class="section-head reveal">
      <p class="eyebrow">Program spotlight</p>
      <h2>Ready-made itineraries with space to customize.</h2>
    </div>
    <div class="grid cards-3">${spotlight.map(card).join("\n")}</div>
  </section>

  <section class="section blog-strip">
    <div class="section-head reveal">
      <p class="eyebrow">Blogs and field notes</p>
      <h2>Stories that prepare travelers before the road.</h2>
    </div>
    <div class="story-lanes">
      <a href="blogs.html"><strong>Lalibela carved in stone</strong><span>Why the sacred north still moves modern travelers.</span></a>
      <a href="blogs.html"><strong>Danakil fire and salt</strong><span>Reading the extreme beauty of Afar landscapes.</span></a>
      <a href="coffee.html"><strong>Coffee where it was born</strong><span>From farm routes to ceremony and taste memory.</span></a>
    </div>
  </section>

  <section class="band testimonials-band">
    <div class="section">
      <div class="section-head reveal">
        <p class="eyebrow">Traveler energy</p>
        <h2>Designed for people who want the trip to stay with them.</h2>
      </div>
      <div class="testimonial-slider">
        <article><p>“A journey that felt personal, safe, and deeply Ethiopian.”</p><strong>Heritage traveler</strong></article>
        <article><p>“The Simien route was not just trekking. It was storytelling on foot.”</p><strong>Mountain guest</strong></article>
        <article><p>“Coffee, culture, landscapes, and care in every detail.”</p><strong>Custom tour guest</strong></article>
      </div>
      <div class="hero-actions">
        <a class="button alt" href="${sameAs[0]}" target="_blank" rel="noopener">TripAdvisor</a>
        <a class="button alt" href="${sameAs[1]}" target="_blank" rel="noopener">Google Business</a>
        <a class="button" href="contact.html">Plan my trip</a>
      </div>
    </div>
  </section>
</main>
${footer()}`;
}

function buildTours() {
  const categoryNames = Object.keys(categoryMeta);
  return `${head({
    title: "Ethiopia Tour Categories | Twsta Tours Programs and Itineraries",
    description: "Browse Twsta Tours categories separately: Lalibela historical routes, Danakil, Bale and Simien trekking, Arba Minch, Awash, coffee tours, Omo Valley, Harar and Twsta Trails.",
    page: "tours.html"
  })}
${header("tours")}
<main>
  ${subHero({
    eyebrow: "Tours",
    lines: ["Tour Worlds", "Separate Pages", "Clear Plans"],
    copy: "Every tour category now has its own page, with programs, itineraries, route style, and booking path separated clearly.",
    image: "assets/travel/bale.jpg",
    className: "tour-index-hero"
  })}
  <section class="section">
    <div class="section-head reveal">
      <p class="eyebrow">Category index</p>
      <h2>Choose a travel world first.</h2>
      <p class="section-lead">Open a category to see its programs and full itinerary pages.</p>
    </div>
    <div class="category-grid">
      ${categoryNames.map((name, index) => {
        const meta = categoryMeta[name];
        const count = grouped[name]?.length || 0;
        return `<a class="category-tile reveal" style="--reveal-delay:${index * 45}ms" href="${meta.page}">
          <img src="${meta.image}" alt="${escapeHtml(name)}">
          <span>${count} programs · ${escapeHtml(meta.signal)}</span>
          <h3>${escapeHtml(name)}</h3>
          <p>${escapeHtml(meta.line)}</p>
        </a>`;
      }).join("\n      ")}
    </div>
  </section>
  <section class="section dark-section">
    <div class="section-head reveal">
      <p class="eyebrow">All programs</p>
      <h2>Scan the complete itinerary matrix.</h2>
    </div>
    <div class="program-matrix">
      ${categoryNames.map((name) => `<a href="${categoryMeta[name].page}"><strong>${escapeHtml(name)}</strong><span>${grouped[name]?.length || 0} programs</span><small>${escapeHtml(categoryMeta[name].line)}</small></a>`).join("\n      ")}
    </div>
  </section>
</main>
${footer()}`;
}

function buildCategoryPage(name, items) {
  const meta = categoryMeta[name];
  return `${head({
    title: `${name} Ethiopia Tours | Twsta Tours`,
    description: `${meta.line} Browse ${items.length} Twsta Tours itineraries in this category.`,
    page: meta.page,
    image: meta.image
  })}
${header("tours")}
<main>
  ${subHero({
    eyebrow: meta.signal,
    lines: splitTitle(name),
    copy: `${meta.line} Explore the programs below, then open any itinerary for the day-by-day plan.`,
    image: meta.image,
    className: "category-page-hero"
  })}
  <section class="section route-lab">
    <aside class="lab-panel reveal">
      <span>Category console</span>
      <h2>${escapeHtml(name)}</h2>
      <p>${escapeHtml(meta.line)}</p>
      <div class="lab-stats">
        <div><strong>${items.length}</strong><small>Programs</small></div>
        <div><strong>${escapeHtml(meta.signal)}</strong><small>Route style</small></div>
      </div>
      <a class="button" href="contact.html">Plan this category</a>
    </aside>
    <div class="grid cards-2">${items.map(card).join("\n")}</div>
  </section>
</main>
${footer()}`;
}

function buildDestinations() {
  const groups = destinations.reduce((acc, item) => {
    (acc[item.group] ||= []).push(item);
    return acc;
  }, {});
  return `${head({
    title: "Ethiopia Destinations | Lalibela, Axum, Bale, Arba Minch, Awash and More",
    description: "Discover Twsta Tours destinations separated into UNESCO World Heritage places and signature Ethiopian travel worlds.",
    page: "destinations.html"
  })}
${header("destinations")}
<main>
  ${subHero({
    eyebrow: "Destinations",
    lines: ["Two Menus", "Many Worlds", "One Ethiopia"],
    copy: "Browse UNESCO destinations and signature travel worlds separately, then open each destination page for related tours.",
    image: "assets/travel/arba-minch.jpg",
    className: "destination-index-hero"
  })}
  <section class="section destination-index">
    ${Object.entries(groups).map(([groupName, items]) => `<details class="destination-dropdown" open>
      <summary>${escapeHtml(groupName)} <span>${items.length} places</span></summary>
      <div class="grid cards-4">${items.map(destinationCard).join("\n")}</div>
    </details>`).join("\n")}
  </section>
</main>
${footer()}`;
}

function buildDestinationPage(destination) {
  const routes = destination.routes.map((name) => categoryMeta[name]).filter(Boolean);
  const routeItems = destination.routes.flatMap((name) => grouped[name] || []).slice(0, 6);
  const lines = splitTitle(destination.title);
  return `${head({
    title: `${destination.title} Ethiopia Destination | Twsta Tours`,
    description: `${destination.blurb} Find related Twsta Tours itineraries and travel categories for ${destination.title}.`,
    page: `destination-${destination.slug}.html`,
    image: destination.image
  })}
${header("destinations")}
<main>
  ${subHero({
    eyebrow: destination.group.replace(" Destinations", ""),
    lines,
    copy: destination.blurb,
    image: destination.image,
    className: "destination-page-hero"
  })}
  <section class="section destination-story">
    <div class="story-panel reveal">
      <p class="eyebrow">Destination signal</p>
      <h2>${escapeHtml(destination.title)} belongs to a bigger route.</h2>
      <p>${escapeHtml(destination.blurb)} Twsta connects this place with the right pace, guide context, nearby landscapes, and respectful travel rhythm.</p>
      <div class="terrain-badges">
        <span>Mountain pattern</span><span>River movement</span><span>Local guide layer</span><span>Customizable route</span>
      </div>
    </div>
    <aside class="story-card reveal">
      <h3>Related tour categories</h3>
      <div class="vertical-links">
        ${routes.map((route) => `<a href="${route.page}"><strong>${escapeHtml(route.signal)}</strong><span>${escapeHtml(route.line)}</span></a>`).join("\n        ")}
      </div>
    </aside>
  </section>
  <section class="section">
    <div class="section-head reveal">
      <p class="eyebrow">Related plans</p>
      <h2>Programs connected to this destination.</h2>
    </div>
    <div class="grid cards-3">${routeItems.map(card).join("\n")}</div>
  </section>
</main>
${footer()}`;
}

function buildItinerary(item) {
  const meta = categoryMeta[item.category] || { line: "Custom Ethiopia journey designed by Twsta Tours.", signal: "Custom", page: "tours.html" };
  const titleLines = splitTitle(item.title);
  const json = schema({
    type: "TouristTrip",
    name: item.title,
    description: item.description,
    touristType: "Cultural, adventure and nature travelers",
    provider: { "@type": "TravelAgency", name: "Twsta Tours" }
  });
  return `${head({
    title: `${item.title} | Twsta Tours`,
    description: item.description,
    page: item.file,
    image: item.image,
    extraSchema: json
  })}
${header("tours")}
<main>
  <section class="hero itinerary-hero">
    <div class="itinerary-visual reveal">
      <img src="${item.image}" alt="${escapeHtml(item.title)}">
    </div>
    <div class="hero-content">
      <p class="eyebrow reveal">${escapeHtml(item.category)} · ${escapeHtml(item.program)}</p>
      <h1 class="hero-title-lines reveal">${titleLines.map((line) => `<span>${escapeHtml(line)}</span>`).join("")}</h1>
      <p class="hero-copy reveal">${escapeHtml(truncate(item.description, 220))}</p>
      <div class="tour-overview reveal">
        <div><span>Category</span><strong>${escapeHtml(item.category)}</strong></div>
        <div><span>Program</span><strong>${escapeHtml(item.program)}</strong></div>
        <div><span>Design</span><strong>${escapeHtml(meta.signal)}</strong></div>
        <div><span>Booking</span><strong>Customizable</strong></div>
      </div>
    </div>
  </section>

  <section class="section itinerary-shell">
    <aside class="trip-dossier reveal">
      <span>Trip dossier</span>
      <h2>${escapeHtml(item.program)}</h2>
      <p>${escapeHtml(meta.line)}</p>
      <div class="dossier-list">
        <div><strong>${item.days.length}</strong><small>Route moments</small></div>
        <div><strong>${escapeHtml(item.category)}</strong><small>Tour category</small></div>
        <div><strong>${item.source ? escapeHtml(item.source) : "Twsta plan"}</strong><small>Program source</small></div>
      </div>
      <a class="button" href="contact.html">Book this itinerary</a>
      <a class="button alt" href="${meta.page}">Back to category</a>
    </aside>
    <div class="day-track">
      <div class="section-head reveal">
        <p class="eyebrow">Day-by-day route</p>
        <h2>A cleaner plan with a stronger travel rhythm.</h2>
      </div>
      ${item.days.map((day, index) => `<article class="day-card reveal" style="--reveal-delay:${Math.min(index * 45, 280)}ms" data-step="${escapeHtml(day.code || String(index + 1))}">
        <div class="day-index">${String(index + 1).padStart(2, "0")}</div>
        <div>
          <h3>${escapeHtml(day.title)}</h3>
          <p>${escapeHtml(day.text)}</p>
        </div>
      </article>`).join("\n      ")}
    </div>
  </section>

  <section class="section next-route">
    <div class="section-head reveal">
      <p class="eyebrow">Make it yours</p>
      <h2>Adjust pace, dates, accommodation, and special interests.</h2>
    </div>
    <div class="hero-actions reveal">
      <a class="button" href="contact.html">Plan my trip</a>
      <a class="button alt" href="tours.html">All tours</a>
      <a class="button alt" href="destinations.html">Destinations</a>
    </div>
  </section>
</main>
${footer()}`;
}

function buildBlogs() {
  const posts = [
    ["Lalibela: Ethiopia carved in stone", "Why Lalibela remains one of the most moving travel experiences in Africa.", "assets/travel/lalibela.jpg", "destination-lalibela.html"],
    ["Danakil Depression: color, fire and salt", "How to understand the extreme beauty of Dallol, Erta Ale and Afar routes.", "assets/travel/danakil.jpg", "destination-danakil-depression.html"],
    ["Bale Mountains and the Ethiopian wolf", "A guide to alpine plateaus, forests, wildlife and trekking rhythms.", "assets/travel/bale.jpg", "destination-bale-mountains.html"],
    ["Arba Minch, Chamo and Nechisar", "Lakes, crocodiles, hippos, Rift Valley viewpoints and southern hospitality.", "assets/travel/arba-minch.jpg", "destination-arba-minch.html"],
    ["Twsta Trails: routes discovered by us", "A look at the memory-rich highland paths behind Twsta Trails.", "assets/travel/twsta-trail.jpg", "tour-category-twsta-trail-tours.html"],
    ["Coffee where it was born", "How Ethiopian coffee routes connect farmers, ceremonies, taste and heritage.", "assets/travel/coffee.jpg", "coffee.html"]
  ];
  return `${head({
    title: "Ethiopia Travel Blog | Twsta Tours",
    description: "Read Twsta Tours blogs about Lalibela, Danakil, Bale Mountains, Arba Minch, Twsta Trails, Ethiopian coffee and more.",
    page: "blogs.html"
  })}
${header("blogs")}
<main>
  ${subHero({
    eyebrow: "Blogs",
    lines: ["Field Notes", "Route Ideas", "Travel Memory"],
    copy: "Destination ideas, practical route stories, and inspiration before choosing your Ethiopia program.",
    image: "assets/travel/coffee.jpg"
  })}
  <section class="section">
    <div class="section-head reveal"><p class="eyebrow">Latest travel guides</p><h2>Read before the road.</h2></div>
    <div class="grid cards-3">
      ${posts.map(([title, text, image, href], index) => `<article class="tour-card reveal" style="--reveal-delay:${index * 60}ms"><a href="${href}"><img src="${image}" alt="${escapeHtml(title)}"><div class="card-body"><div class="tag-row"><span class="tag">Blog</span><span class="tag">Twsta Guide</span></div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p><span class="text-link">Read route idea</span></div></a></article>`).join("\n")}
    </div>
  </section>
</main>
${footer()}`;
}

function buildScript() {
  return `document.documentElement.classList.add("js-enabled");

const whatsappNumber = "251984811285";
const whatsappBaseUrl = \`https://wa.me/\${whatsappNumber}\`;

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" })
  : null;

document.querySelectorAll(".reveal").forEach((element) => {
  if (revealObserver) revealObserver.observe(element);
  else element.classList.add("visible");
});

const routeStages = Array.from(document.querySelectorAll(".route-stage"));
const routePoints = Array.from(document.querySelectorAll(".route-points [data-point]"));

const activateRoutePoint = (index) => {
  routeStages.forEach((stage, stageIndex) => stage.classList.toggle("active", stageIndex === index));
  routePoints.forEach((point) => point.classList.toggle("active", Number(point.dataset.point) === index));
};

if (routeStages.length) {
  activateRoutePoint(0);
  const routeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) activateRoutePoint(Number(entry.target.dataset.point || 0));
    });
  }, { threshold: 0.48 });
  routeStages.forEach((stage) => routeObserver.observe(stage));
}

const updateScrollProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));
  document.documentElement.classList.toggle("has-scrolled", window.scrollY > 16);
};

updateScrollProgress();
window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);

document.querySelectorAll(".tour-card, .destination-card, .category-tile, .world-card, .feature-card, .coffee-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty("--mx", \`\${x}%\`);
    card.style.setProperty("--my", \`\${y}%\`);
  });
});

const floatingWhatsApp = document.createElement("a");
floatingWhatsApp.className = "whatsapp-float";
floatingWhatsApp.href = \`\${whatsappBaseUrl}?text=\${encodeURIComponent("Hello Twsta Tours, I want to plan a trip in Ethiopia.")}\`;
floatingWhatsApp.target = "_blank";
floatingWhatsApp.rel = "noopener";
floatingWhatsApp.setAttribute("aria-label", "Chat with Twsta Tours on WhatsApp");
floatingWhatsApp.innerHTML = \`
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <path d="M16.04 3.2A12.7 12.7 0 0 0 5.2 22.55L3.7 28.8l6.42-1.48A12.78 12.78 0 1 0 16.04 3.2Zm0 2.34a10.43 10.43 0 1 1-5.3 19.42l-.47-.28-3.12.72.73-3.02-.3-.5A10.43 10.43 0 0 1 16.04 5.54Zm-4.05 5.5c-.22 0-.57.08-.87.4-.3.33-1.14 1.12-1.14 2.72s1.17 3.16 1.34 3.38c.17.22 2.27 3.64 5.66 4.96 2.82 1.1 3.4.88 4.01.82.62-.06 2-.82 2.28-1.6.28-.78.28-1.45.2-1.6-.08-.14-.3-.22-.63-.39-.34-.17-2-.98-2.3-1.1-.31-.1-.54-.16-.76.18-.22.33-.87 1.1-1.06 1.32-.2.22-.4.25-.73.08-.34-.17-1.41-.52-2.68-1.66-.99-.88-1.66-1.98-1.86-2.31-.2-.34-.02-.52.15-.69.16-.15.34-.39.5-.58.17-.2.22-.34.34-.56.11-.22.05-.42-.03-.58-.08-.17-.75-1.82-1.04-2.48-.27-.64-.55-.55-.76-.56h-.62Z"/>
  </svg>
  <span>WhatsApp</span>\`;
document.body.append(floatingWhatsApp);

const tripForm = document.querySelector("[data-trip-form]");

if (tripForm) {
  const button = tripForm.querySelector("button");
  const status = document.createElement("p");
  status.className = "form-status";
  status.setAttribute("aria-live", "polite");
  button?.parentElement?.append(status);

  tripForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(tripForm);
    const get = (name) => String(formData.get(name) || "").trim();
    const messageLines = [
      "Hello Twsta Tours, I want to plan an Ethiopia trip.",
      "",
      \`Name: \${get("name") || "Not provided"}\`,
      \`Email: \${get("email") || "Not provided"}\`,
      \`WhatsApp: \${get("whatsapp") || "Not provided"}\`,
      \`People: \${get("people") || "Not provided"}\`,
      \`Preferred destination: \${get("destination") || "Not sure yet"}\`,
      \`Duration: \${get("duration") || "Not sure yet"}\`,
      "",
      \`Message: \${get("message") || "Please help me design a custom route."}\`
    ];
    window.open(\`\${whatsappBaseUrl}?text=\${encodeURIComponent(messageLines.join("\\n"))}\`, "_blank", "noopener");
    if (button) {
      button.textContent = "Opening WhatsApp...";
      window.setTimeout(() => {
        button.textContent = "Send via WhatsApp";
      }, 1800);
    }
    status.textContent = "WhatsApp opened with your trip details.";
  });
}`;
}

function buildCss() {
  return `@font-face {
  font-family: "Hurme Geometric Sans";
  src: url("assets/fonts/HurmeGeometricSans1-Light.otf") format("opentype");
  font-weight: 300;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Hurme Geometric Sans";
  src: url("assets/fonts/HurmeGeometricSans1.otf") format("opentype");
  font-weight: 400 500;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Hurme Geometric Sans";
  src: url("assets/fonts/HurmeGeometricSans1-SemiBold.otf") format("opentype");
  font-weight: 650 750;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Hurme Geometric Sans";
  src: url("assets/fonts/HurmeGeometricSans1-Bold.otf") format("opentype");
  font-weight: 800 950;
  font-style: normal;
  font-display: swap;
}

:root {
  --ink: #101713;
  --muted: #6d756d;
  --paper: #f7f2e7;
  --sand: #e7d8bd;
  --deep: #07120d;
  --forest: #0d3d27;
  --leaf: #39d36c;
  --cyan: #62d9ff;
  --sun: #f4bd4e;
  --clay: #c5643f;
  --line: rgba(16, 23, 19, 0.13);
  --white-line: rgba(255, 255, 255, 0.16);
  --shadow: 0 24px 70px rgba(5, 12, 8, 0.22);
  --radius: 8px;
  --container: min(1200px, calc(100% - 40px));
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }

body {
  margin: 0;
  font-family: "Hurme Geometric Sans", Avenir Next, Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: var(--ink);
  background:
    linear-gradient(90deg, rgba(7, 18, 13, 0.03) 1px, transparent 1px),
    linear-gradient(180deg, rgba(7, 18, 13, 0.03) 1px, transparent 1px),
    radial-gradient(circle at 18% 10%, rgba(57, 211, 108, 0.13), transparent 28rem),
    radial-gradient(circle at 82% 22%, rgba(244, 189, 78, 0.12), transparent 24rem),
    var(--paper);
  background-size: 72px 72px, 72px 72px, auto, auto, auto;
  overflow-x: hidden;
}

body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    repeating-linear-gradient(135deg, transparent 0 42px, rgba(13, 61, 39, 0.045) 43px 44px, transparent 45px 84px),
    radial-gradient(ellipse at 12% 24%, transparent 0 21%, rgba(13, 61, 39, 0.08) 21.2% 21.6%, transparent 21.8% 30%, rgba(13, 61, 39, 0.055) 30.2% 30.7%, transparent 31%),
    radial-gradient(ellipse at 88% 30%, transparent 0 18%, rgba(197, 100, 63, 0.075) 18.2% 18.6%, transparent 19% 28%, rgba(98, 217, 255, 0.06) 28.2% 28.7%, transparent 29%);
  opacity: 0.84;
}

img { display: block; max-width: 100%; }
a { color: inherit; text-decoration: none; }
p { line-height: 1.72; }

.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(7, 18, 13, 0.82);
  border-bottom: 1px solid rgba(98, 217, 255, 0.18);
  backdrop-filter: blur(22px);
}

.site-header::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: linear-gradient(90deg, var(--leaf), var(--cyan), var(--sun), var(--clay));
  transform: scaleX(var(--scroll-progress, 0));
  transform-origin: left;
}

.nav {
  width: var(--container);
  margin: 0 auto;
  min-height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
}

.brand { display: inline-flex; align-items: center; min-width: 84px; }
.brand img { width: 76px; filter: drop-shadow(0 10px 22px rgba(57, 211, 108, 0.18)); transition: transform 240ms ease, filter 240ms ease; }
.brand:hover img { transform: rotate(-2deg) translateY(-2px) scale(1.06); filter: drop-shadow(0 0 24px rgba(98, 217, 255, 0.45)); }

.nav-links { display: flex; align-items: center; gap: 3px; }
.nav-links a {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 10px 12px;
  border-radius: 999px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.94rem;
  font-weight: 760;
  transition: transform 180ms ease, color 180ms ease, background 180ms ease;
}
.nav-links a::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(98, 217, 255, 0.24), rgba(57, 211, 108, 0.12), transparent 64%);
  opacity: 0;
  transition: opacity 180ms ease;
}
.nav-links a:hover, .nav-links a.active { color: #fff; transform: translateY(-2px); background: rgba(255, 255, 255, 0.08); }
.nav-links a:hover::before, .nav-links a.active::before { opacity: 1; }

.nav-cta, .button, button {
  border: 0;
  cursor: pointer;
  font: inherit;
}

.nav-cta, .button {
  position: relative;
  overflow: hidden;
  display: inline-flex;
  min-height: 46px;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 0 18px;
  border-radius: 999px;
  color: #07120d;
  background: linear-gradient(135deg, var(--leaf), var(--cyan));
  box-shadow: 0 18px 42px rgba(57, 211, 108, 0.2);
  font-weight: 860;
  transition: transform 180ms ease, box-shadow 180ms ease, filter 180ms ease;
}
.nav-cta::before, .button::before {
  content: "";
  position: absolute;
  inset: -40% auto -40% -70%;
  width: 60%;
  transform: skewX(-18deg);
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.65), transparent);
  transition: left 520ms ease;
}
.nav-cta:hover, .button:hover {
  transform: translateY(-4px) scale(1.025);
  filter: saturate(1.12);
  box-shadow: 0 28px 54px rgba(57, 211, 108, 0.32), 0 0 0 5px rgba(98, 217, 255, 0.12);
}
.nav-cta:hover::before, .button:hover::before { left: 125%; }
.button.alt {
  background: rgba(255, 255, 255, 0.9);
  color: var(--forest);
  box-shadow: inset 0 0 0 1px rgba(13, 61, 39, 0.12);
}

.menu-button {
  display: none;
  width: 46px;
  height: 46px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  align-items: center;
  justify-content: center;
}
.menu-button span, .menu-button span::before, .menu-button span::after {
  display: block;
  width: 20px;
  height: 2px;
  border-radius: 999px;
  background: currentColor;
}
.menu-button span::before, .menu-button span::after { content: ""; position: relative; }
.menu-button span::before { top: -7px; }
.menu-button span::after { top: 5px; }

.hero {
  position: relative;
  overflow: hidden;
  min-height: min(850px, calc(92vh - 76px));
  display: grid;
  align-items: center;
  background: #07120d;
  color: #fff;
}
.home-hero {
  grid-template-columns: minmax(0, 1fr) minmax(360px, 0.8fr);
  gap: 30px;
  padding: clamp(70px, 8vw, 120px) max(20px, calc((100vw - 1200px) / 2)) 72px;
}
.home-hero::before, .subhero::before, .itinerary-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0.72;
  background:
    linear-gradient(115deg, rgba(7, 18, 13, 0.94) 0 38%, rgba(7, 18, 13, 0.52) 70%, rgba(7, 18, 13, 0.92)),
    repeating-linear-gradient(90deg, transparent 0 68px, rgba(255, 255, 255, 0.045) 69px 70px),
    repeating-linear-gradient(0deg, transparent 0 68px, rgba(255, 255, 255, 0.035) 69px 70px);
}
.hero-content {
  position: relative;
  z-index: 3;
  width: min(720px, 100%);
  padding: 0 20px;
}
.home-hero .hero-content { padding-left: 0; }
.eyebrow {
  margin: 0 0 18px;
  color: var(--leaf);
  font-size: clamp(0.76rem, 1.1vw, 0.92rem);
  font-weight: 900;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.hero-title-lines, h1, h2, h3 {
  font-family: "Hurme Geometric Sans", Avenir Next, system-ui, sans-serif;
  letter-spacing: 0;
}
.hero-title-lines {
  margin: 0;
  font-size: clamp(3rem, 7vw, 6.8rem);
  line-height: 0.86;
  font-weight: 950;
  text-transform: uppercase;
}
.hero-title-lines span { display: block; }
.hero-title-lines span:nth-child(2) { color: var(--cyan); }
.hero-title-lines span:nth-child(3) { color: var(--sun); }
.hero-copy {
  width: min(650px, 100%);
  margin: 28px 0 0;
  color: rgba(255, 255, 255, 0.82);
  font-size: clamp(1.05rem, 1.6vw, 1.36rem);
  overflow-wrap: anywhere;
}
.hero-actions, .hero-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 28px;
}
.hero-stats div {
  min-width: 150px;
  padding: 16px 18px;
  border: 1px solid var(--white-line);
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.07);
  backdrop-filter: blur(14px);
}
.hero-stats strong { display: block; color: #fff; font-size: 1.6rem; }
.hero-stats span { color: rgba(255, 255, 255, 0.68); font-size: 0.88rem; }

.hero-photo-stack {
  position: relative;
  z-index: 2;
  min-height: 560px;
}
.hero-photo-main {
  position: absolute;
  inset: 8% 10% 8% 0;
  margin: 0;
  overflow: hidden;
  border-radius: var(--radius);
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 30px 100px rgba(0, 0, 0, 0.34);
  background: #10291a;
}
.hero-photo-main img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(1.06) contrast(1.05);
}
.hero-photo-main::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(135deg, rgba(7, 18, 13, 0.18), rgba(7, 18, 13, 0.58)),
    radial-gradient(circle at 18% 18%, rgba(57, 211, 108, 0.2), transparent 16rem);
}
.hero-photo-main figcaption {
  position: absolute;
  left: 24px;
  right: 24px;
  bottom: 24px;
  z-index: 2;
  padding: 18px;
  border-radius: var(--radius);
  background: rgba(7, 18, 13, 0.76);
  border: 1px solid rgba(255, 255, 255, 0.14);
}
.hero-photo-main figcaption span, .journey-panel-copy span {
  display: block;
  color: var(--leaf);
  font-size: 0.78rem;
  font-weight: 900;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}
.hero-photo-main figcaption strong, .journey-panel-copy strong {
  display: block;
  margin-top: 6px;
  color: #fff;
  font-size: 1.25rem;
}
.hero-mini-photo {
  position: absolute;
  z-index: 3;
  width: 190px;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: var(--radius);
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.34);
}
.hero-mini-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.hero-mini-photo.one { right: 0; top: 4%; }
.hero-mini-photo.two { right: 6%; bottom: 0; }
.hero-chip {
  position: absolute;
  z-index: 3;
  padding: 14px 16px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: var(--radius);
  background: rgba(7, 18, 13, 0.74);
  backdrop-filter: blur(14px);
  color: #fff;
}
.hero-chip span { display: block; color: var(--leaf); font-size: 0.76rem; text-transform: uppercase; font-weight: 900; letter-spacing: 0.12em; }
.hero-chip strong { display: block; margin-top: 4px; }
.chip-a { left: 28px; top: 28px; }
.chip-b { right: 26px; bottom: 26px; }

.route-ribbon {
  position: relative;
  z-index: 4;
  width: min(1180px, calc(100% - 40px));
  margin: -36px auto 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: var(--radius);
  overflow: hidden;
  background: rgba(7, 18, 13, 0.88);
  color: #fff;
  box-shadow: var(--shadow);
}
.route-ribbon a { padding: 20px; border-right: 1px solid rgba(255, 255, 255, 0.12); transition: background 180ms ease, transform 180ms ease; }
.route-ribbon a:last-child { border-right: 0; }
.route-ribbon span { display: block; color: var(--cyan); font-size: 0.78rem; text-transform: uppercase; font-weight: 900; letter-spacing: 0.12em; }
.route-ribbon strong { display: block; margin-top: 6px; }
.route-ribbon a:hover { background: rgba(57, 211, 108, 0.13); transform: translateY(-2px); }

.section {
  width: var(--container);
  margin: 0 auto;
  padding: clamp(76px, 8vw, 128px) 0;
  position: relative;
}
.section-head {
  width: min(820px, 100%);
  margin-bottom: 34px;
}
.section-head h2, .trail-copy h2, .story-panel h2, .lab-panel h2, .trip-dossier h2 {
  margin: 0;
  font-size: clamp(2.2rem, 4.4vw, 4.2rem);
  line-height: 0.92;
  font-weight: 930;
  text-transform: uppercase;
}
.section-lead {
  width: min(760px, 100%);
  color: var(--muted);
  font-size: 1.1rem;
}

.dark-section, .band {
  width: 100%;
  max-width: none;
  padding-left: max(20px, calc((100vw - 1200px) / 2));
  padding-right: max(20px, calc((100vw - 1200px) / 2));
  background:
    radial-gradient(circle at 15% 0%, rgba(57, 211, 108, 0.16), transparent 28rem),
    radial-gradient(circle at 86% 20%, rgba(98, 217, 255, 0.12), transparent 28rem),
    #07120d;
  color: #fff;
}
.dark-section .section-head, .band .section-head { width: min(900px, 100%); }
.dark-section .section-lead, .band .section-lead { color: rgba(255, 255, 255, 0.7); }

.grid { display: grid; gap: 22px; }
.cards-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.cards-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.cards-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.cards-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }

.category-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}
.category-tile, .tour-card, .destination-card, .world-card, .story-lanes a, .program-matrix a {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius);
  isolation: isolate;
  transform-style: preserve-3d;
}
.category-tile, .tour-card a, .destination-card a {
  display: block;
  min-height: 100%;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(13, 61, 39, 0.12);
  box-shadow: 0 14px 44px rgba(7, 18, 13, 0.09);
  transition: transform 240ms ease, box-shadow 240ms ease, border-color 240ms ease;
}
.category-tile::before, .tour-card a::before, .destination-card a::before, .world-card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  opacity: 0;
  background: radial-gradient(circle at var(--mx, 50%) var(--my, 45%), rgba(98, 217, 255, 0.42), transparent 28%);
  transition: opacity 180ms ease;
}
.category-tile:hover, .tour-card a:hover, .destination-card a:hover {
  transform: translateY(-8px) rotateX(1.8deg) rotateY(-1.2deg);
  border-color: rgba(57, 211, 108, 0.45);
  box-shadow: 0 30px 90px rgba(7, 18, 13, 0.2);
}
.category-tile:hover::before, .tour-card a:hover::before, .destination-card a:hover::before, .world-card:hover::before { opacity: 1; }
.category-tile img, .tour-card img, .destination-card img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  filter: saturate(1.02) contrast(1.04);
  transition: transform 520ms ease, filter 520ms ease;
}
.category-tile:hover img, .tour-card a:hover img, .destination-card a:hover img {
  transform: scale(1.08);
  filter: saturate(1.18) contrast(1.1);
}
.category-tile span, .tag {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  min-height: 28px;
  padding: 5px 10px;
  border-radius: 999px;
  color: var(--forest);
  background: rgba(57, 211, 108, 0.13);
  font-size: 0.75rem;
  font-weight: 900;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.category-tile h3, .tour-card h3, .destination-card h3 {
  margin: 14px 0 10px;
  font-size: clamp(1.25rem, 2vw, 1.8rem);
  line-height: 1.02;
  text-transform: uppercase;
}
.category-tile p, .tour-card p, .destination-card p { color: #566057; margin: 0; }
.category-tile { padding-bottom: 24px; }
.category-tile span, .category-tile h3, .category-tile p { margin-left: 22px; margin-right: 22px; position: relative; z-index: 2; }
.category-tile span { margin-top: 22px; }
.card-body { position: relative; z-index: 2; padding: 22px; }
.tag-row { display: flex; flex-wrap: wrap; gap: 8px; }
.text-link { display: inline-flex; margin-top: 18px; color: var(--forest); font-weight: 900; }
.text-link::after { content: "→"; margin-left: 8px; transition: transform 180ms ease; }
a:hover .text-link::after { transform: translateX(5px); }

.journey-scroll {
  display: grid;
  grid-template-columns: minmax(360px, 0.9fr) minmax(0, 1fr);
  gap: clamp(26px, 5vw, 70px);
  align-items: start;
}
.journey-image-panel {
  position: sticky;
  top: 110px;
  min-height: 560px;
  overflow: hidden;
  border-radius: var(--radius);
  border: 1px solid rgba(13, 61, 39, 0.16);
  background: #0a1b12;
  box-shadow: var(--shadow);
}
.journey-image-panel img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(1.08) contrast(1.04);
}
.journey-image-panel::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(7, 18, 13, 0.06), rgba(7, 18, 13, 0.8)),
    repeating-linear-gradient(135deg, transparent 0 44px, rgba(255, 255, 255, 0.12) 45px 46px, transparent 47px 88px);
}
.journey-panel-copy {
  position: absolute;
  left: 24px;
  right: 24px;
  bottom: 24px;
  z-index: 2;
  padding: 22px;
  border-radius: var(--radius);
  background: rgba(7, 18, 13, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.14);
}
.journey-panel-copy small {
  display: block;
  margin-top: 10px;
  color: rgba(255, 255, 255, 0.68);
  line-height: 1.55;
  font-size: 0.96rem;
}
.journey-copy { display: grid; gap: 22px; }
.route-stage {
  min-height: 310px;
  padding: clamp(24px, 4vw, 44px);
  border-left: 4px solid rgba(13, 61, 39, 0.14);
  background: rgba(255, 255, 255, 0.66);
  border-radius: var(--radius);
  transition: border-color 220ms ease, background 220ms ease, transform 220ms ease;
}
.route-stage.active {
  border-color: var(--leaf);
  background: #fff;
  transform: translateX(6px);
}
.route-stage span {
  display: block;
  color: var(--clay);
  font-weight: 900;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-size: 0.8rem;
}
.route-stage h2 { margin: 16px 0 0; font-size: clamp(2.1rem, 4.5vw, 4.8rem); line-height: 0.9; text-transform: uppercase; }
.route-stage p { color: #4f5d53; font-size: 1.08rem; }

.world-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.14);
}
.world-card {
  min-height: 220px;
  padding: 22px;
  background:
    linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)),
    #0a1b12;
  transition: transform 220ms ease, background 220ms ease;
}
.world-card span { color: var(--cyan); font-weight: 900; }
.world-card strong { display: block; margin-top: 28px; font-size: 1.32rem; line-height: 1; text-transform: uppercase; }
.world-card small { display: block; margin-top: 14px; color: rgba(255, 255, 255, 0.62); line-height: 1.55; font-size: 0.95rem; }
.world-card:hover { transform: translateY(-6px); background-color: #10291a; }

.trail-feature, .destination-story, .route-lab, .itinerary-shell {
  display: grid;
  grid-template-columns: minmax(320px, 0.85fr) minmax(0, 1fr);
  gap: clamp(24px, 5vw, 64px);
  align-items: start;
}
.trail-visual {
  position: relative;
  min-height: 520px;
  overflow: hidden;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}
.trail-visual img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.trail-pattern {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(45deg, transparent 45%, rgba(98, 217, 255, 0.5) 45.3% 45.7%, transparent 46% 52%, rgba(244, 189, 78, 0.48) 52.2% 52.6%, transparent 53%),
    radial-gradient(circle at 30% 40%, transparent 0 16%, rgba(57, 211, 108, 0.38) 16.3% 16.7%, transparent 17% 26%);
  mix-blend-mode: screen;
}
.trail-copy, .story-panel, .lab-panel, .trip-dossier, .story-card {
  padding: clamp(24px, 4vw, 46px);
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(13, 61, 39, 0.12);
  box-shadow: 0 18px 60px rgba(7, 18, 13, 0.08);
}
.trail-copy p, .story-panel p, .lab-panel p, .trip-dossier p, .story-card p { color: #4f5d53; }

.feature-card, .coffee-card {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius);
  border: 1px solid rgba(13, 61, 39, 0.12);
  background: rgba(255, 255, 255, 0.74);
  box-shadow: 0 18px 60px rgba(7, 18, 13, 0.08);
  transition: transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease;
}
.feature-card {
  padding: 24px;
}
.feature-card::before, .coffee-card::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(57, 211, 108, 0.22), transparent 34%);
  opacity: 0;
  transition: opacity 180ms ease;
}
.feature-card:hover, .coffee-card:hover {
  transform: translateY(-7px);
  border-color: rgba(57, 211, 108, 0.45);
  box-shadow: 0 28px 78px rgba(7, 18, 13, 0.16);
}
.feature-card:hover::before, .coffee-card:hover::before { opacity: 1; }
.feature-card > *, .coffee-card > * { position: relative; z-index: 2; }
.feature-card h3, .coffee-card h3 {
  margin: 12px 0 10px;
  font-size: clamp(1.25rem, 2.2vw, 1.85rem);
  line-height: 1.02;
  text-transform: uppercase;
}
.feature-card p, .coffee-card p { color: #566057; margin: 8px 0 0; }
.coffee-card img {
  width: 100%;
  height: 245px;
  object-fit: cover;
  transition: transform 520ms ease;
}
.coffee-card:hover img { transform: scale(1.07); }
.icon {
  width: 52px;
  height: 52px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: #07120d;
  background: linear-gradient(135deg, var(--leaf), var(--cyan));
  font-weight: 950;
}
.band .feature-card, .band .story-card {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.14);
  box-shadow: none;
  color: #fff;
}
.band .feature-card p, .band .story-card p, .band .story-card .section-lead {
  color: rgba(255, 255, 255, 0.72);
}
.band .feature-card h3, .band .story-card h3 { color: #fff; }

.blog-strip { padding-top: 40px; }
.story-lanes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.story-lanes a {
  padding: 26px;
  background: #fff;
  border: 1px solid rgba(13, 61, 39, 0.12);
  transition: transform 180ms ease, background 180ms ease;
}
.story-lanes a:hover { transform: translateY(-5px); background: #fdf8ef; }
.story-lanes strong { display: block; font-size: 1.35rem; text-transform: uppercase; line-height: 1; }
.story-lanes span { display: block; margin-top: 12px; color: #5b665d; line-height: 1.55; }

.testimonial-slider {
  display: flex;
  gap: 18px;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.testimonial-slider article {
  flex: 0 0 min(420px, 85vw);
  padding: 28px;
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  animation: testimonialSlide 18s linear infinite;
}
.testimonial-slider p { margin: 0; color: #fff; font-size: 1.35rem; line-height: 1.35; }
.testimonial-slider strong { display: block; margin-top: 18px; color: var(--leaf); }

.subhero {
  grid-template-columns: minmax(0, 1fr);
  min-height: 560px;
  padding: clamp(76px, 9vw, 128px) max(20px, calc((100vw - 1200px) / 2));
}
.subhero .hero-content { padding: 0; }
.subhero-art, .hero-media {
  position: absolute;
  inset: 0;
}
.subhero-art img, .hero-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.42;
  filter: saturate(1.08) contrast(1.06);
}
.terrain-lines {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(135deg, transparent 0 46px, rgba(98, 217, 255, 0.14) 47px 48px, transparent 49px 92px),
    linear-gradient(90deg, rgba(57, 211, 108, 0.08) 1px, transparent 1px);
  background-size: 92px 92px, 116px 116px;
  opacity: 0.56;
}

.destination-dropdown {
  margin-bottom: 22px;
  border: 1px solid rgba(13, 61, 39, 0.14);
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.62);
  overflow: hidden;
}
.destination-dropdown summary {
  list-style: none;
  cursor: pointer;
  padding: 24px;
  color: var(--forest);
  font-weight: 950;
  font-size: clamp(1.35rem, 2.5vw, 2.2rem);
  text-transform: uppercase;
}
.destination-dropdown summary::-webkit-details-marker { display: none; }
.destination-dropdown summary span {
  float: right;
  font-size: 0.86rem;
  color: #677066;
  text-transform: none;
  margin-top: 8px;
}
.destination-dropdown .grid { padding: 0 22px 22px; }

.program-matrix {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  background: rgba(255, 255, 255, 0.13);
  border: 1px solid rgba(255, 255, 255, 0.13);
}
.program-matrix a {
  padding: 24px;
  background: rgba(255, 255, 255, 0.055);
  transition: background 180ms ease, transform 180ms ease;
}
.program-matrix a:hover { background: rgba(57, 211, 108, 0.12); transform: translateX(5px); }
.program-matrix strong, .program-matrix span, .program-matrix small { display: block; }
.program-matrix strong { color: #fff; font-size: 1.25rem; text-transform: uppercase; }
.program-matrix span { margin-top: 8px; color: var(--cyan); font-weight: 900; }
.program-matrix small { margin-top: 10px; color: rgba(255, 255, 255, 0.64); line-height: 1.5; font-size: 0.92rem; }

.lab-panel, .trip-dossier {
  position: sticky;
  top: 108px;
}
.lab-panel { background: #07120d; color: #fff; border-color: rgba(255,255,255,.14); }
.lab-panel p { color: rgba(255,255,255,.72); }
.lab-panel > span, .trip-dossier > span {
  display: block;
  color: var(--leaf);
  font-weight: 900;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-size: 0.78rem;
  margin-bottom: 14px;
}
.lab-stats, .dossier-list {
  display: grid;
  gap: 10px;
  margin: 24px 0;
}
.lab-stats div, .dossier-list div {
  padding: 14px;
  border-radius: var(--radius);
  border: 1px solid rgba(13, 61, 39, 0.12);
  background: rgba(255, 255, 255, 0.58);
}
.lab-panel .lab-stats div { border-color: rgba(255,255,255,.12); background: rgba(255,255,255,.07); }
.lab-stats strong, .dossier-list strong { display: block; font-size: 1.15rem; }
.lab-stats small, .dossier-list small { display: block; margin-top: 4px; color: #6a756d; }
.lab-panel .lab-stats small { color: rgba(255,255,255,.62); }

.destination-story { align-items: stretch; }
.terrain-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 24px;
}
.terrain-badges span {
  padding: 9px 12px;
  border-radius: 999px;
  background: rgba(98, 217, 255, 0.13);
  color: var(--forest);
  font-weight: 850;
}
.vertical-links { display: grid; gap: 12px; }
.vertical-links a {
  padding: 16px;
  border-radius: var(--radius);
  background: #fff;
  border: 1px solid rgba(13, 61, 39, 0.1);
  transition: transform 180ms ease, border-color 180ms ease;
}
.vertical-links a:hover { transform: translateX(5px); border-color: rgba(57,211,108,.45); }
.vertical-links strong, .vertical-links span { display: block; }
.vertical-links span { margin-top: 6px; color: #5c665e; line-height: 1.5; }

.itinerary-hero {
  grid-template-columns: minmax(320px, 0.8fr) minmax(0, 1fr);
  gap: 42px;
  min-height: 700px;
  padding: clamp(70px, 8vw, 116px) max(20px, calc((100vw - 1200px) / 2));
}
.itinerary-hero .hero-title-lines {
  font-size: clamp(2.7rem, 5vw, 4.8rem);
  line-height: .9;
}
.itinerary-visual {
  position: relative;
  z-index: 2;
  min-height: 500px;
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid rgba(255,255,255,.16);
  box-shadow: var(--shadow);
}
.itinerary-visual img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.itinerary-visual::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(140deg, rgba(7,18,13,.22), rgba(7,18,13,.86)),
    repeating-linear-gradient(135deg, transparent 0 34px, rgba(98,217,255,.18) 35px 36px, transparent 37px 68px);
}
.tour-overview {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-top: 30px;
}
.tour-overview div {
  padding: 14px;
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
}
.tour-overview span, .tour-overview strong { display: block; }
.tour-overview span { color: rgba(255,255,255,.58); font-size: .75rem; text-transform: uppercase; font-weight: 900; letter-spacing: .08em; }
.tour-overview strong { margin-top: 8px; color: #fff; line-height: 1.1; }

.itinerary-shell { align-items: start; }
.trip-dossier .button { width: 100%; margin-top: 10px; }
.day-track { position: relative; }
.day-track::before {
  content: "";
  position: absolute;
  left: 33px;
  top: 170px;
  bottom: 0;
  width: 2px;
  background: linear-gradient(var(--leaf), var(--cyan), var(--sun));
}
.day-card {
  position: relative;
  display: grid;
  grid-template-columns: 70px minmax(0, 1fr);
  gap: 20px;
  margin-bottom: 18px;
  padding: 24px;
  border-radius: var(--radius);
  background: #fff;
  border: 1px solid rgba(13, 61, 39, 0.1);
  box-shadow: 0 14px 42px rgba(7,18,13,.07);
  transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
}
.day-card:hover { transform: translateX(6px); border-color: rgba(57,211,108,.45); box-shadow: 0 24px 64px rgba(7,18,13,.12); }
.day-index {
  width: 56px;
  height: 56px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #07120d;
  color: var(--leaf);
  font-weight: 950;
  box-shadow: 0 0 0 8px var(--paper);
}
.day-card h3 {
  margin: 0 0 10px;
  font-size: clamp(1.4rem, 2.4vw, 2rem);
  text-transform: uppercase;
}
.day-card p { color: #4f5d53; margin: 0; }
.next-route { text-align: center; }
.next-route .section-head { margin-left: auto; margin-right: auto; }
.next-route .hero-actions { justify-content: center; }

.contact-panel {
  display: grid;
  grid-template-columns: .8fr 1.2fr;
  gap: 22px;
  align-items: stretch;
}
.contact-info, .form-card {
  padding: clamp(24px, 4vw, 44px);
  border-radius: var(--radius);
  border: 1px solid rgba(13,61,39,.12);
  background: rgba(255,255,255,.72);
  box-shadow: 0 18px 60px rgba(7,18,13,.08);
}
.contact-info h2 { margin: 0; font-size: clamp(2rem, 4vw, 4rem); line-height: .92; text-transform: uppercase; }
.form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.form-grid .full { grid-column: 1 / -1; }
label { display: grid; gap: 7px; color: var(--forest); font-weight: 850; }
input, select, textarea {
  width: 100%;
  min-height: 48px;
  border: 1px solid rgba(13,61,39,.15);
  border-radius: var(--radius);
  padding: 12px 13px;
  background: #fff;
  color: var(--ink);
  font: inherit;
}
textarea { min-height: 150px; resize: vertical; }
.form-status { color: var(--forest); font-weight: 850; }

.whatsapp-float {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 70;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 0 16px;
  border-radius: 999px;
  background: #25d366;
  color: #06170f;
  font-weight: 930;
  box-shadow: 0 18px 48px rgba(37, 211, 102, 0.34);
}
.whatsapp-float svg { width: 24px; height: 24px; fill: currentColor; }

.site-footer {
  background: #07120d;
  color: #fff;
  padding: 64px max(20px, calc((100vw - 1200px) / 2)) 28px;
}
.footer-grid {
  display: grid;
  grid-template-columns: 1.2fr .75fr .85fr 1fr;
  gap: 34px;
}
.footer-grid img { width: 90px; }
.footer-grid p, .footer-links a, .footer-bottom { color: rgba(255,255,255,.68); }
.footer-grid h3 { margin: 0 0 14px; text-transform: uppercase; }
.footer-links { display: grid; gap: 9px; }
.footer-links a:hover { color: var(--leaf); }
.footer-bottom { margin-top: 40px; padding-top: 22px; border-top: 1px solid rgba(255,255,255,.12); }

.reveal {
  opacity: 1;
  transform: none;
}
.js-enabled .reveal {
  opacity: 1;
  transform: translateY(28px) scale(.985);
  transition: opacity 620ms ease, transform 620ms cubic-bezier(.2,.82,.2,1);
  transition-delay: var(--reveal-delay, 0ms);
}
.js-enabled .reveal.visible {
  opacity: 1;
  transform: none;
}
.js-enabled .hero .reveal {
  opacity: 1;
  transform: none;
}

@keyframes testimonialSlide { 0% { transform: translateX(0); } 100% { transform: translateX(calc(-100% - 18px)); } }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; }
}

@media (max-width: 1060px) {
  .home-hero, .itinerary-hero, .journey-scroll, .trail-feature, .destination-story, .route-lab, .itinerary-shell, .contact-panel { grid-template-columns: 1fr; }
  .hero-photo-stack, .journey-image-panel, .lab-panel, .trip-dossier { position: relative; top: auto; }
  .route-ribbon, .world-grid, .category-grid, .cards-5, .cards-4, .cards-3, .cards-2, .footer-grid, .program-matrix, .story-lanes, .tour-overview { grid-template-columns: 1fr 1fr; }
  .home-hero { padding-left: 20px; padding-right: 20px; }
}

@media (max-width: 760px) {
  :root { --container: min(100% - 28px, 1200px); }
  .nav { min-height: 68px; }
  .menu-button { display: inline-flex; }
  .nav-links {
    position: absolute;
    left: 14px;
    right: 14px;
    top: 72px;
    display: none;
    grid-template-columns: 1fr;
    padding: 12px;
    border-radius: var(--radius);
    background: rgba(7,18,13,.96);
    border: 1px solid rgba(255,255,255,.12);
  }
  .nav-links.open { display: grid; }
  .nav-cta { display: none; }
  .hero-title-lines { font-size: clamp(2.35rem, 9.6vw, 3.7rem); line-height: .9; overflow-wrap: anywhere; }
  .home-hero, .subhero, .itinerary-hero { min-height: auto; padding-top: 58px; padding-bottom: 58px; }
  .hero-content { width: 100%; max-width: 100%; padding: 0; }
  .home-hero .hero-content { order: 1; }
  .home-hero .hero-photo-stack { order: 2; }
  .hero-copy { width: 100%; max-width: 32ch; font-size: 1rem; }
  .hero-chip { max-width: calc(100% - 32px); }
  .chip-a { left: 16px; top: 16px; }
  .chip-b { left: 16px; right: auto; bottom: 16px; }
  .hero-title-lines span { white-space: normal; }
  .hero-photo-stack, .itinerary-visual, .trail-visual, .journey-image-panel { min-height: 380px; }
  .hero-photo-main { inset: 0; }
  .hero-mini-photo { width: 118px; }
  .hero-mini-photo.one { right: 12px; top: 12px; }
  .hero-mini-photo.two { right: 12px; bottom: 12px; }
  .route-ribbon, .world-grid, .category-grid, .cards-5, .cards-4, .cards-3, .cards-2, .footer-grid, .program-matrix, .story-lanes, .tour-overview, .form-grid { grid-template-columns: 1fr; }
  .route-ribbon { margin-top: 0; border-radius: 0; width: 100%; }
  .route-ribbon a { border-right: 0; border-bottom: 1px solid rgba(255,255,255,.12); }
  .section { padding: 62px 0; }
  .section-head h2, .trail-copy h2, .story-panel h2, .lab-panel h2, .trip-dossier h2 { font-size: clamp(2.05rem, 11vw, 3.5rem); }
  .day-track::before { display: none; }
  .day-card { grid-template-columns: 1fr; }
  .day-index { box-shadow: none; }
  .whatsapp-float span { display: none; }
}`;
}

write("index.html", buildHome());
write("tours.html", buildTours());
write("destinations.html", buildDestinations());
write("blogs.html", buildBlogs());
write("script.js", buildScript());
write("styles.css", buildCss());

for (const [name, items] of Object.entries(grouped)) {
  write(categoryMeta[name].page, buildCategoryPage(name, items));
}

for (const destination of destinations) {
  write(`destination-${destination.slug}.html`, buildDestinationPage(destination));
}

for (const item of itineraries) {
  write(item.file, buildItinerary(item));
}

const legacyRedirects = [
  ["tour-addis.html", "Addis City Tour", "tour-category-city-tour.html"],
  ["tour-bee-hive.html", "Honey Harvesting and Eco Tours", "tour-category-eco-tours.html"],
  ["tour-harar.html", "Harar Tours", "tour-category-harar.html"],
  ["tour-omo-valley.html", "Omo Valley Tours", "tour-category-omo-valley-tribe.html"],
  ["tour-twsta-trails.html", "Twsta Trail Tours", "tour-category-twsta-trail-tours.html"],
  ["tour-wenchi.html", "Wenchi and Hiking Events", "tour-category-hiking-events.html"]
];

for (const [pageName, title, target] of legacyRedirects) {
  write(pageName, `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)} | Twsta Tours</title>
  <meta name="description" content="${escapeHtml(title)} has moved to a dedicated Twsta Tours category page with related programs and itineraries.">
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${siteUrl}/${target}">
  <meta http-equiv="refresh" content="0; url=${target}">
  <link rel="stylesheet" href="styles.css">
  <script>window.location.replace("${target}");</script>
</head>
<body>
  <main class="section">
    <div class="story-card">
      <p class="eyebrow">Twsta Tours</p>
      <h1>${escapeHtml(title)}</h1>
      <p>This tour has moved to a dedicated category page.</p>
      <a class="button" href="${target}">Open category</a>
    </div>
  </main>
</body>
</html>`);
}

const sitePages = [
  "index.html",
  "about.html",
  "destinations.html",
  "tours.html",
  "blogs.html",
  "coffee.html",
  "contact.html",
  ...Object.values(categoryMeta).map((item) => item.page),
  ...destinations.map((item) => `destination-${item.slug}.html`),
  ...publicItineraries.map((item) => item.file)
];

const uniquePages = Array.from(new Set(sitePages));
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniquePages.map((pageName) => `  <url><loc>${pageName === "index.html" ? `${siteUrl}/` : `${siteUrl}/${pageName}`}</loc></url>`).join("\n")}
</urlset>`);

write("robots.txt", `User-agent: *
Allow: /
Sitemap: ${siteUrl}/sitemap.xml`);

console.log(`Rebuilt Twsta site with ${publicItineraries.length} public itineraries, ${Object.keys(grouped).length} tour category pages, and ${destinations.length} destination pages.`);
