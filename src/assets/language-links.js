const languageLinks = document.querySelectorAll(".languages a[hreflang]");

function syncLanguageLinks() {
  const target = document.getElementById(location.hash.slice(1));
  const sectionHash = target?.matches("main > section[id]") ? location.hash : "";

  for (const link of languageLinks) {
    if (link.hash !== sectionHash) {
      link.hash = sectionHash;
    }
  }
}

syncLanguageLinks();
window.addEventListener("hashchange", syncLanguageLinks);
window.addEventListener("pageshow", syncLanguageLinks);
