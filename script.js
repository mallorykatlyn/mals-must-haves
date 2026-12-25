// Mals Must Haves: lightweight navigation and affiliate-link helper.
(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    }));
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Preferred tracking ID. Change to "malloryandr07-20" if that is the ID
  // registered for this site in your Associates account.
  const TRACKING_ID = "malsmusthaves02-20";

  // For each link with data-asin, add your real ASIN. This helper builds the
  // canonical Amazon product URL and enforces the required link attributes.
  document.querySelectorAll("a.affiliate-link[data-asin]").forEach(link => {
    const asin = link.dataset.asin;
    if (asin && asin !== "REPLACE_WITH_ASIN") {
      link.href = `https://www.amazon.com/dp/${encodeURIComponent(asin)}?tag=${TRACKING_ID}`;
    }
    link.rel = "nofollow sponsored noopener noreferrer";
    link.target = "_blank";
  });
})();
