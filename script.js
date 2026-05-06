document.documentElement.classList.add("js-enabled");

const whatsappNumber = "251984811285";
const whatsappBaseUrl = `https://wa.me/${whatsappNumber}`;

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
    card.style.setProperty("--mx", `${x}%`);
    card.style.setProperty("--my", `${y}%`);
  });
});

const floatingWhatsApp = document.createElement("a");
floatingWhatsApp.className = "whatsapp-float";
floatingWhatsApp.href = `${whatsappBaseUrl}?text=${encodeURIComponent("Hello Twsta Tours, I want to plan a trip in Ethiopia.")}`;
floatingWhatsApp.target = "_blank";
floatingWhatsApp.rel = "noopener";
floatingWhatsApp.setAttribute("aria-label", "Chat with Twsta Tours on WhatsApp");
floatingWhatsApp.innerHTML = `
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <path d="M16.04 3.2A12.7 12.7 0 0 0 5.2 22.55L3.7 28.8l6.42-1.48A12.78 12.78 0 1 0 16.04 3.2Zm0 2.34a10.43 10.43 0 1 1-5.3 19.42l-.47-.28-3.12.72.73-3.02-.3-.5A10.43 10.43 0 0 1 16.04 5.54Zm-4.05 5.5c-.22 0-.57.08-.87.4-.3.33-1.14 1.12-1.14 2.72s1.17 3.16 1.34 3.38c.17.22 2.27 3.64 5.66 4.96 2.82 1.1 3.4.88 4.01.82.62-.06 2-.82 2.28-1.6.28-.78.28-1.45.2-1.6-.08-.14-.3-.22-.63-.39-.34-.17-2-.98-2.3-1.1-.31-.1-.54-.16-.76.18-.22.33-.87 1.1-1.06 1.32-.2.22-.4.25-.73.08-.34-.17-1.41-.52-2.68-1.66-.99-.88-1.66-1.98-1.86-2.31-.2-.34-.02-.52.15-.69.16-.15.34-.39.5-.58.17-.2.22-.34.34-.56.11-.22.05-.42-.03-.58-.08-.17-.75-1.82-1.04-2.48-.27-.64-.55-.55-.76-.56h-.62Z"/>
  </svg>
  <span>WhatsApp</span>`;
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
      `Name: ${get("name") || "Not provided"}`,
      `Email: ${get("email") || "Not provided"}`,
      `WhatsApp: ${get("whatsapp") || "Not provided"}`,
      `People: ${get("people") || "Not provided"}`,
      `Preferred destination: ${get("destination") || "Not sure yet"}`,
      `Duration: ${get("duration") || "Not sure yet"}`,
      "",
      `Message: ${get("message") || "Please help me design a custom route."}`
    ];
    window.open(`${whatsappBaseUrl}?text=${encodeURIComponent(messageLines.join("\n"))}`, "_blank", "noopener");
    if (button) {
      button.textContent = "Opening WhatsApp...";
      window.setTimeout(() => {
        button.textContent = "Send via WhatsApp";
      }, 1800);
    }
    status.textContent = "WhatsApp opened with your trip details.";
  });
}
