(function () {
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
    window.location.hash !== "#downloadModal" &&
    window.location.hash !== "#unlockModal" &&
    window.location.hash !== "#booksitevisitModal"
  ) {
    setTimeout(function () {
      scrollToEl(window.location.hash);
    }, 400);
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest(".vipina-lp a[href^='#']");
    if (!link) return;
    var href = link.getAttribute("href");
    if (!href || href === "#" || href.indexOf("Modal") !== -1) return;
    if (!document.querySelector(href)) return;
    event.preventDefault();
    scrollToEl(href);
  });

  var $ = window.jQuery;
  if ($) {
    if ($.fn.slick && $(".slick-carousel").length && !$(".slick-carousel").hasClass("slick-initialized")) {
      $(".slick-carousel").slick({
        infinite: false,
        slidesToShow: 5,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        responsive: [
          { breakpoint: 1024, settings: { slidesToShow: 4, slidesToScroll: 1 } },
          { breakpoint: 600, settings: { slidesToShow: 3, slidesToScroll: 1 } },
          { breakpoint: 480, settings: { slidesToShow: 2, slidesToScroll: 1 } },
        ],
      });
    }

    if ($.fn.owlCarousel) {
      if ($(".ongoing-project").length && !$(".ongoing-project").hasClass("owl-loaded")) {
        $(".ongoing-project").owlCarousel({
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
      }
      $(".owl-carousel").not(".ongoing-project").each(function () {
        var $el = $(this);
        if ($el.hasClass("owl-loaded")) return;
        $el.owlCarousel({
          loop: true,
          margin: 10,
          nav: true,
          navText: [
            "<i class='fa fa-caret-left'></i>",
            "<i class='fa fa-caret-right'></i>",
          ],
          autoplay: true,
          autoplayHoverPause: true,
          responsive: {
            0: { items: 1 },
            600: { items: 3 },
            1000: { items: 3 },
          },
        });
      });
    }

    if ($.fn.lightGallery && $("#animated-thumbnail").length) {
      $("#animated-thumbnail").lightGallery({
        thumbnail: true,
        getCaptionFromTitleOrAlt: true,
        selector: "a[style]",
      });
    }
  }

  if (typeof window.refreshFsLightbox === "function") {
    window.refreshFsLightbox();
  }
})();
