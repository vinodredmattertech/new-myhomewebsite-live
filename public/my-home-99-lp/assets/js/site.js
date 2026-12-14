(function () {
	'use strict';

	var loaded = {};

	function loadScript(src, attrs) {
		if (loaded[src]) return loaded[src];
		loaded[src] = true;
		var s = document.createElement('script');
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

	function onceInteractOrTimeout(fn, ms) {
		var ran = false;
		function run() {
			if (ran) return;
			ran = true;
			fn();
		}
		['mousemove', 'touchstart', 'keydown', 'click'].forEach(function (ev) {
			window.addEventListener(ev, run, { once: true, passive: true });
		});
		setTimeout(run, ms || 12000);
	}

	function whenVisible(el, fn, rootMargin) {
		if (!el) return;
		if (!('IntersectionObserver' in window)) {
			fn();
			return;
		}
		var io = new IntersectionObserver(function (entries) {
			if (entries[0] && entries[0].isIntersecting) {
				io.disconnect();
				fn();
			}
		}, { rootMargin: rootMargin || '400px 0px' });
		io.observe(el);
	}

	window._selldo = window._selldo || [];

	window.sell_do_form_successfully_submitted = function () {
		window.location = 'thank-you.html';
	};

	window.sell_do_form_rendered = function () {
		var cfg = window.MH99 || {};
		$('.sell_do_form_actual_container').each(function () {
			var $form = $(this);
			if ($form.find('input[name="sell_do[campaign][srd]"]').length) return;
			$('<input>', { type: 'hidden', name: 'sell_do[campaign][srd]', value: '667946672f31c629c2a36ea7' }).appendTo($form);
			$('<input>', { type: 'hidden', name: 'sell_do[form][lead][source]', value: cfg.utm_source || 'Website' }).appendTo($form);
			$('<input>', { type: 'hidden', name: 'sell_do[form][lead][sub_source]', value: (cfg.utm_medium || 'Website') + ' - ' + (cfg.utm_campaign || 'Website') }).appendTo($form);
		});
		$('.selldof input[type="submit"], .selldof button[type="submit"], .sell_do_form_actual_container input[type="submit"], .sell_do_form_actual_container button[type="submit"]').css({
			background: '#000',
			backgroundColor: '#000',
			borderColor: '#000',
			color: '#fff'
		});
	};

	function injectSellDoForm(mount) {
		if (!mount || mount.getAttribute('data-sd-loaded')) return;
		mount.setAttribute('data-sd-loaded', '1');
		var s = document.createElement('script');
		s.src = 'https://forms.cdn.sell.do/t/forms/60d5d009ed23e9203e3db96c/64d4e3820ad1ff5f8b1c964b.js';
		s.setAttribute('data-form-id', '64d4e3820ad1ff5f8b1c964b');
		mount.appendChild(s);
	}

	function injectSellDoTracker() {
		loadScript('https://forms.cdn.sell.do/t/60d5d009ed23e9203e3db96c.js');
	}

	function loadSellDo() {
		injectSellDoTracker();
		injectSellDoForm(document.getElementById('enquireFormMount'));
	}

	function loadGtm() {
		if (loaded.gtm) return;
		loaded.gtm = true;
		window.dataLayer = window.dataLayer || [];
		window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
		var f = document.getElementsByTagName('script')[0];
		var j = document.createElement('script');
		j.async = true;
		j.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-M9VNDWC';
		f.parentNode.insertBefore(j, f);
	}

	function loadChat() {
		if (loaded.chat) return;
		loaded.chat = true;
		var a = document.createElement('script');
		a.src = 'https://cwc.livserv.in/chat.js?lid=1488';
		a.id = 'lp_cwc_xqzyihjdskw';
		document.body.appendChild(a);
		var b = document.createElement('script');
		b.src = 'https://cw1.livserv.in?did=1488&ampid=1';
		document.body.appendChild(b);
	}

	function loadFa() {
		loadScript('assests/js/826a7e3dce.js');
	}

	function loadLightbox() {
		loadScript('https://www.myhomeconstructions.com/uploads/fslightbox.js');
	}

	document.querySelectorAll('img').forEach(function (img) {
		if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
		if (img.hasAttribute('loading')) return;
		if (img.getAttribute('fetchpriority') === 'high') {
			img.setAttribute('loading', 'eager');
			return;
		}
		if (img.closest('header')) {
			img.setAttribute('loading', 'eager');
			return;
		}
		img.setAttribute('loading', 'lazy');
	});

	document.querySelectorAll('a[href="#enquire-now"]').forEach(function (link) {
		link.addEventListener('click', function (e) {
			e.preventDefault();
			var modalEl = document.getElementById('enquireModal');
			if (modalEl && window.bootstrap) {
				bootstrap.Modal.getOrCreateInstance(modalEl).show();
			}
		});
	});

	var enquireModal = document.getElementById('enquireModal');
	if (enquireModal) {
		enquireModal.addEventListener('show.bs.modal', function () {
			injectSellDoTracker();
			injectSellDoForm(document.getElementById('enquireModalMount'));
		});
	}

	var video = document.getElementById('walkthrough-video');
	if (video) {
		whenVisible(video, function () {
			video.preload = 'metadata';
			var p = video.play();
			if (p && p.catch) p.catch(function () {});
		}, '200px 0px');
	}

	$('.ongoing-project').owlCarousel({
		loop: true,
		margin: 10,
		nav: false,
		navText: [
			"<i class='fa fa-arrow-left'></i>",
			"<i class='fa fa-arrow-right'></i>"
		],
		autoplay: true,
		autoplayTimeout: 1000,
		autoplayHoverPause: true,
		responsive: {
			0: { items: 1 },
			600: { items: 2 },
			1000: { items: 6 }
		}
	});

	jQuery('#carousel').owlCarousel({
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
			1366: { items: 1 }
		}
	});

	jQuery('#carousel1').owlCarousel({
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
			1366: { items: 3 }
		}
	});

	jQuery('#carousel2').owlCarousel({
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
			1366: { items: 3 }
		}
	});

	function refreshOwl($owl) {
		if (!$owl || !$owl.length || !$owl.hasClass('owl-loaded')) return;
		$owl.trigger('refresh.owl.carousel');
	}

	['#carousel', '#carousel1', '#carousel2'].forEach(function (sel) {
		var $owl = jQuery(sel);
		function onReady() {
			refreshOwl($owl);
		}
		$owl.find('img').each(function () {
			if (this.complete && this.naturalHeight) return;
			this.addEventListener('load', onReady, { once: true });
			this.addEventListener('error', onReady, { once: true });
		});
		whenVisible($owl[0], onReady, '100px 0px');
		window.addEventListener('load', onReady);
	});

	function scrollToEl(ele) {
		var $t = $(ele);
		if (!$t.length) return;
		$('html, body').animate({
			scrollTop: $t.offset().top - $('div').outerHeight()
		});
	}

	if (window.location.hash) {
		scrollToEl(window.location.hash);
	}
	$("section a[href^='#'], header a[href^='#'], footer a[href^='#']").on('click', function (e) {
		var href = $(this).attr('href');
		if (!href || href === '#enquire-now') return;
		scrollToEl(href);
		e.preventDefault();
	});

	whenVisible(document.getElementById('enquire-now'), loadSellDo, '800px 0px');
	whenVisible(document.getElementById('gallery'), loadLightbox, '600px 0px');
	whenVisible(document.getElementById('floorplans'), loadLightbox, '600px 0px');
	whenVisible(document.getElementById('masterplan'), loadLightbox, '600px 0px');
	whenVisible(document.querySelector('.project-status'), loadLightbox, '600px 0px');
	whenVisible(document.getElementById('contact'), loadFa, '400px 0px');

	onceInteractOrTimeout(function () {
		loadGtm();
		loadChat();
	}, 12000);
})();
