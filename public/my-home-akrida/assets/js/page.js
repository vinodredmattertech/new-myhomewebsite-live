(function () {
  var owlArrow =
    '<svg width="16" height="16" viewBox="0 0 320 512" aria-hidden="true"><path fill="#BE9466" d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>';
  var owlArrowRight =
    '<svg width="16" height="16" viewBox="0 0 320 512" aria-hidden="true"><path fill="#BE9466" d="M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>';

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (existing.getAttribute("data-loaded") === "1") return resolve();
        existing.addEventListener("load", resolve);
        existing.addEventListener("error", reject);
        return;
      }
      var s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = function () {
        s.setAttribute("data-loaded", "1");
        resolve();
      };
      s.onerror = reject;
      document.body.appendChild(s);
    });
  }

  function injectScript(src, attrs) {
    var s = document.createElement("script");
    s.src = src;
    s.async = true;
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        s.setAttribute(k, attrs[k]);
      });
    }
    document.body.appendChild(s);
    return s;
  }

  function loadSellDoForm(container) {
    if (!container || container.getAttribute("data-loaded") === "1") return;
    container.setAttribute("data-loaded", "1");
    var s = document.createElement("script");
    s.src =
      "//forms.cdn.sell.do/t/forms/60d5d009ed23e9203e3db96c/66a782b32f31c6667146d0fa.js";
    s.setAttribute("data-form-id", "66a782b32f31c6667146d0fa");
    container.appendChild(s);
  }

  function loadSellDoTracker() {
    if (window.__sellDoTracker) return;
    window.__sellDoTracker = true;
    injectScript("//forms.cdn.sell.do/t/60d5d009ed23e9203e3db96c.js");
  }

  function loadVisibleSellDo() {
    loadSellDoTracker();
    document.querySelectorAll(".selldo-visible").forEach(loadSellDoForm);
  }

  function lazyIframes() {
    var frames = document.querySelectorAll("iframe[data-lazy-src]");
    if (!frames.length) return;
    var load = function (el) {
      if (el.getAttribute("src")) return;
      el.setAttribute("src", el.getAttribute("data-lazy-src"));
    };
    if (!("IntersectionObserver" in window)) {
      frames.forEach(load);
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            load(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "300px 0px" }
    );
    frames.forEach(function (el) {
      io.observe(el);
    });
  }

  function lazySectionBackgrounds() {
    var sections = document.querySelectorAll(".layout, .specs");
    if (!sections.length) return;
    var activate = function (el) {
      el.classList.add("bg-ready");
    };
    if (!("IntersectionObserver" in window)) {
      sections.forEach(activate);
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            activate(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "200px 0px" }
    );
    sections.forEach(function (el) {
      io.observe(el);
    });
  }

  var lightboxReady = null;
  function loadLightboxLibs() {
    if (lightboxReady) return lightboxReady;
    if (!document.querySelector('link[href="/my-home-akrida/assets/js/lightgallery.css"]')) {
      var css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "/my-home-akrida/assets/js/lightgallery.css";
      document.head.appendChild(css);
    }
    lightboxReady = Promise.all([
      loadScript("/my-home-akrida/assets/js/fslightbox.js"),
      loadScript("/my-home-akrida/assets/js/lightgallery.js"),
    ]).then(function () {
      if ($.fn.lightGallery) {
        $("#animated-thumbnail").lightGallery({
          thumbnail: true,
          getCaptionFromTitleOrAlt: true,
          selector: "a[style]",
        });
        $("#animated-thumbnailss").lightGallery({
          thumbnail: true,
          getCaptionFromTitleOrAlt: true,
          selector: "a[style]",
        });
      }
      if (typeof refreshFsLightbox === "function") {
        refreshFsLightbox();
      }
    });
    return lightboxReady;
  }

  function observeLightboxTrigger() {
    var targets = document.querySelectorAll(
      "#gallery, #floor-plans, #layout, .project-status"
    );
    if (!targets.length) {
      return;
    }
    if (!("IntersectionObserver" in window)) {
      loadLightboxLibs();
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            loadLightboxLibs();
            io.disconnect();
          }
        });
      },
      { rootMargin: "400px 0px" }
    );
    targets.forEach(function (el) {
      io.observe(el);
    });
  }

  $(function () {
    $(".owl-lazy").each(function () {
      var src = this.getAttribute("data-src");
      if (src && !this.getAttribute("src")) {
        this.setAttribute("loading", "lazy");
        this.setAttribute("decoding", "async");
        this.setAttribute("src", src);
      }
    });

    $(".patient-owl").owlCarousel({
      loop: true,
      margin: 10,
      nav: true,
      navText: [owlArrow, owlArrowRight],
      autoplay: false,
      autoplayHoverPause: true,
      lazyLoad: true,
      lazyLoadEager: 1,
      responsive: {
        0: { items: 1 },
        600: { items: 2 },
        1000: { items: 3 },
      },
    });

    $(".doctor-owl").owlCarousel({
      loop: false,
      margin: 10,
      nav: true,
      navText: [owlArrow, owlArrowRight],
      autoplay: true,
      autoplayHoverPause: true,
      lazyLoad: true,
      lazyLoadEager: 1,
      responsive: {
        0: { items: 1 },
        600: { items: 2 },
        1000: { items: 5 },
      },
    });

    $(".ongoing-project").owlCarousel({
      loop: true,
      margin: 10,
      nav: false,
      navText: [owlArrow, owlArrowRight],
      autoplay: true,
      autoplayTimeout: 1000,
      autoplayHoverPause: true,
      lazyLoad: true,
      lazyLoadEager: 1,
      responsive: {
        0: { items: 1 },
        600: { items: 2 },
        1000: { items: 6 },
      },
    });

    lazyIframes();
    lazySectionBackgrounds();
    observeLightboxTrigger();

    ["exampleModal", "unlockModal"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("show.bs.modal", function () {
        loadSellDoTracker();
        loadSellDoForm(el.querySelector(".selldo-slot"));
      });
    });

    if ("IntersectionObserver" in window) {
      var formIo = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              loadVisibleSellDo();
              formIo.disconnect();
            }
          });
        },
        { rootMargin: "200px 0px" }
      );
      document.querySelectorAll(".selldo-visible").forEach(function (el) {
        formIo.observe(el);
      });
    }

    ["click", "touchstart", "keydown"].forEach(function (evt) {
      window.addEventListener(evt, loadVisibleSellDo, { once: true, passive: true });
    });
  });
})();
