(function () {
  if (!window.jQuery) return;
  var $ = window.jQuery;

  function initOwl(sel, options) {
    var $el = $(sel);
    if (!$el.length || !$.fn.owlCarousel) return;
    if ($el.hasClass("owl-loaded")) {
      $el.trigger("destroy.owl.carousel");
      $el.removeClass("owl-loaded owl-hidden");
      $el.find(".owl-stage-outer").children().unwrap();
    }
    $el.owlCarousel(options);
  }

  initOwl(".ongoing-project", {
    loop: true,
    margin: 10,
    nav: false,
    autoplay: true,
    autoplayTimeout: 1000,
    autoplayHoverPause: true,
    responsive: {
      0: { items: 1 },
      600: { items: 2 },
      1000: { items: 6 },
    },
  });

  initOwl("#carousel", {
    autoplay: false,
    rewind: false,
    margin: 20,
    responsiveClass: true,
    autoHeight: true,
    autoplayTimeout: 7000,
    smartSpeed: 800,
    nav: true,
    responsive: {
      0: { items: 1 },
      600: { items: 1 },
      1024: { items: 1 },
      1366: { items: 1 },
    },
  });

  initOwl("#carousel1", {
    autoplay: false,
    rewind: true,
    margin: 20,
    responsiveClass: true,
    autoHeight: true,
    autoplayTimeout: 7000,
    smartSpeed: 800,
    nav: true,
    responsive: {
      0: { items: 1 },
      600: { items: 1 },
      1024: { items: 2 },
      1366: { items: 3 },
    },
  });

  initOwl("#carousel2", {
    autoplay: false,
    rewind: true,
    margin: 20,
    responsiveClass: true,
    autoHeight: true,
    autoplayTimeout: 7000,
    smartSpeed: 800,
    nav: true,
    responsive: {
      0: { items: 1 },
      600: { items: 2 },
      1024: { items: 3 },
      1366: { items: 3 },
    },
  });

  function refreshCarousels() {
    ["#carousel", "#carousel1", "#carousel2", ".ongoing-project"].forEach(function (sel) {
      var $owl = $(sel);
      if ($owl.hasClass("owl-loaded")) $owl.trigger("refresh.owl.carousel");
    });
  }

  $(".mh99-lp img, .owl-carousel img").each(function () {
    if (this.complete) return;
    this.addEventListener("load", refreshCarousels, { once: true });
  });
  window.addEventListener("load", refreshCarousels);
  setTimeout(refreshCarousels, 600);

  function scrollToEl(ele) {
    var $t = $(ele);
    if (!$t.length) return;
    $("html, body").animate({
      scrollTop: $t.offset().top - 90,
    });
  }

  if (window.location.hash && window.location.hash !== "#exampleModal" && window.location.hash !== "#downloadModal") {
    setTimeout(function () {
      scrollToEl(window.location.hash);
    }, 300);
  }

  $(document)
    .off("click.mh99hash")
    .on("click.mh99hash", ".mh99-lp a[href^='#']", function (e) {
      var href = $(this).attr("href");
      if (!href || href === "#" || href.indexOf("Modal") !== -1) return;
      if (!$(href).length) return;
      e.preventDefault();
      scrollToEl(href);
    });

  var video = document.getElementById("walkthrough-video");
  if (video) {
    video.preload = "metadata";
  }

  if (typeof window.refreshFsLightbox === "function") {
    window.refreshFsLightbox();
  }
})();
