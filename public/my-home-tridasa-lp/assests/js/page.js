(function () {
  function activateEmbeds() {
    document.querySelectorAll("iframe.lazy-embed[data-src]").forEach(function (frame) {
      if (frame.src && frame.src.indexOf("http") === 0) return;
      frame.src = frame.getAttribute("data-src");
    });
  }

  function scrollToEl(selector) {
    var target = document.querySelector(selector);
    if (!target) return;
    var header = document.querySelector(".header-one");
    var offset = header ? header.offsetHeight : 80;
    var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: top, behavior: "smooth" });
  }

  if (
    window.location.hash &&
    window.location.hash !== "#exampleModal" &&
    window.location.hash !== "#downloadModal"
  ) {
    setTimeout(function () {
      scrollToEl(window.location.hash);
    }, 300);
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest(".tridasa-lp a[href^='#']");
    if (!link) return;
    var href = link.getAttribute("href");
    if (!href || href === "#" || href.indexOf("Modal") !== -1) return;
    if (!document.querySelector(href)) return;
    event.preventDefault();
    scrollToEl(href);
  });

  activateEmbeds();

  if (typeof window.refreshFsLightbox === "function") {
    window.refreshFsLightbox();
  }
})();
