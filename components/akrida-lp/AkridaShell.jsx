import Head from "next/head";
import { useEffect, useMemo, useRef } from "react";

const DESCRIPTION =
  "Explore stylish 2 and 3 BHK flats in Gopanpally, Hyderabad at My Home Akrida. Discover modern amenities and a vibrant neighborhood perfect for families.";

const PAGE_STYLE = `
  body {
    display: block !important;
    background: #fff !important;
  }
  html:has(.akrida-lp),
  body:has(.akrida-lp) {
    background: #fff !important;
    margin: 0;
    color: #212529;
    overflow-x: hidden;
    overflow-y: auto !important;
    height: auto !important;
    display: block !important;
  }
  .akrida-lp {
    background: #fff;
    color: #212529;
    overflow-x: hidden;
  }
  .akrida-lp,
  .akrida-lp p,
  .akrida-lp span,
  .akrida-lp li,
  .akrida-lp a,
  .akrida-lp label,
  .akrida-lp input,
  .akrida-lp select,
  .akrida-lp button,
  .akrida-lp td,
  .akrida-lp th {
    font-family: Aleo, Georgia, serif;
  }
  .akrida-lp h1,
  .akrida-lp h2,
  .akrida-lp h3,
  .akrida-lp h4,
  .akrida-lp h5,
  .akrida-lp h6,
  .akrida-lp .myhome-headings h2,
  .akrida-lp .cald {
    font-family: Mercado, Aleo, Georgia, serif !important;
  }
  .akrida-lp .collapse,
  .akrida-lp .collapsing,
  .akrida-lp .accordion-collapse,
  .akrida-lp .accordion-body {
    visibility: visible !important;
  }
  .akrida-lp .header-one {
    position: relative;
    z-index: 20;
    background: #fff;
  }
  .akrida-lp .header-one.sticky {
    position: sticky;
    top: 0;
  }
  .akrida-lp .header-one .header-nav,
  .akrida-lp .header-one.sticky.active .header-nav {
    padding: 10px 0 !important;
  }
  .akrida-lp .header-one .header-nav .row {
    align-items: center !important;
  }
  .akrida-lp .header-one .header-logo {
    display: flex;
    align-items: center;
  }
  .akrida-lp .header-one .header-logo img {
    width: auto !important;
    height: 50px !important;
    max-height: 50px;
    object-fit: contain;
  }
  .akrida-lp .header-one .rlogo {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    float: none;
    margin: 0;
    padding: 0;
  }
  .akrida-lp .header-one .rlogo li {
    display: flex;
    align-items: center;
    margin: 0;
  }
  .akrida-lp .header-one .rlogo img {
    width: auto !important;
    height: 54px !important;
    max-height: 54px;
    object-fit: contain;
  }
  .akrida-lp .header-one .header-menu > ul > li > a {
    margin-top: 0;
    padding-top: 4px;
    padding-bottom: 4px;
    white-space: nowrap;
  }
  @media (min-width: 992px) and (max-width: 1399.98px) {
    .akrida-lp .header-one .header-menu > ul > li > a {
      font-size: 14px;
      padding-left: 4px;
      padding-right: 4px;
    }
  }
  @media (min-width: 768px) and (max-width: 991.98px) {
    .akrida-lp .header-one .header-logo img {
      height: 42px !important;
      max-height: 42px;
    }
    .akrida-lp .header-one .rlogo img {
      height: 46px !important;
      max-height: 46px;
    }
    .akrida-lp .header-one .header-menu > ul > li > a {
      font-size: 12px;
      padding-left: 3px;
      padding-right: 3px;
    }
  }
  @media (max-width: 767.98px) {
    .akrida-lp .header-one .header-nav,
    .akrida-lp .header-one.sticky.active .header-nav {
      padding: 10px 0 !important;
    }
    .akrida-lp .header-one .header-logo img {
      height: 44px !important;
      max-height: 44px;
      width: auto !important;
    }
    .akrida-lp .header-one .mob-plt.mlp {
      display: flex;
      align-items: center;
      justify-content: flex-end;
    }
    .akrida-lp .header-one .mob-plt img {
      height: 40px !important;
      width: auto !important;
      max-height: 40px;
      object-fit: contain;
    }
    .akrida-lp .header-one .header-menu {
      margin-top: 2px;
    }
    .akrida-lp .header-one .rlogo,
    .akrida-lp .header-one .cf {
      display: none !important;
    }
    .akrida-lp .header-one .col-md-2 {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .akrida-lp .header-one .mob-plt.mlp {
      float: none;
      width: auto;
      margin-right: 8px;
    }
  }
  @media (min-width: 768px) {
    .akrida-lp .header-one .header-menu > ul.d-md-block {
      display: flex !important;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      gap: 2px;
      margin: 0;
      padding: 0;
    }
  }
  .akrida-lp #main-banner,
  .akrida-lp #main-banner img {
    display: block;
    width: 100%;
    height: auto;
  }
  .akrida-lp #main-banner .carousel-item {
    margin-top: 0;
  }
  .akrida-lp .fform,
  .akrida-lp .fform p,
  .akrida-lp .fform label,
  .akrida-lp .fform span,
  .akrida-lp .fform .akrida-lead-consent {
    color: #333 !important;
  }
  .akrida-lp .modal .fform,
  .akrida-lp .modal .fform label,
  .akrida-lp .modal .fform span,
  .akrida-lp .modal .fform .akrida-lead-consent {
    color: #333 !important;
  }
  .akrida-lp .akrida-lead-form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }
  .akrida-lp .akrida-lead-field {
    width: 100%;
  }
  .akrida-lp .akrida-lead-field input,
  .akrida-lp .akrida-lead-field textarea,
  .akrida-lp .akrida-lead-phone input,
  .akrida-lp .akrida-lead-country,
  .akrida-lp .modal .akrida-lead-field input,
  .akrida-lp .modal .akrida-lead-field textarea,
  .akrida-lp .modal .akrida-lead-country {
    color: #222 !important;
    background: #fff !important;
    box-sizing: border-box;
  }
  .akrida-lp .akrida-lead-field input,
  .akrida-lp .akrida-lead-field textarea,
  .akrida-lp .modal .akrida-lead-field input,
  .akrida-lp .modal .akrida-lead-field textarea {
    display: block;
    width: 100% !important;
    max-width: 100%;
    border: 1px solid #d5d0c8;
    border-radius: 4px;
    padding: 10px 12px;
    font-size: 15px;
    line-height: 1.3;
  }
  .akrida-lp .akrida-lead-field textarea {
    min-height: 84px;
    resize: vertical;
  }
  .akrida-lp .akrida-lead-phone {
    display: flex;
    align-items: stretch;
    gap: 0;
    width: 100%;
    border: 1px solid #d5d0c8;
    border-radius: 4px;
    overflow: hidden;
    background: #fff;
  }
  .akrida-lp .akrida-lead-country {
    flex: 0 0 118px;
    width: 118px !important;
    max-width: 118px;
    border: 0 !important;
    border-right: 1px solid #d5d0c8 !important;
    border-radius: 0;
    padding: 10px 6px;
    font-size: 13px;
    background: #f7f5f1 !important;
  }
  .akrida-lp .akrida-lead-phone input {
    flex: 1 1 auto;
    min-width: 0;
    width: auto !important;
    border: 0 !important;
    border-radius: 0;
    padding: 10px 12px;
  }
  .akrida-lp .akrida-lead-consent {
    display: flex !important;
    align-items: flex-start;
    gap: 8px;
    width: 100%;
    font-size: 12px;
    line-height: 1.4;
    text-align: left;
  }
  .akrida-lp .akrida-lead-consent input {
    width: 16px !important;
    height: 16px;
    margin: 2px 0 0;
    flex: 0 0 16px;
  }
  .akrida-lp .akrida-lead-consent span {
    flex: 1 1 auto;
  }
  .akrida-lp .akrida-lead-submit {
    display: block;
    width: 100%;
    border: 0;
    background: #be9466;
    color: #fff !important;
    padding: 12px 16px;
    cursor: pointer;
    border-radius: 4px;
  }
  .akrida-lp .footer-new .fform {
    background: #f1f1f1;
    padding: 16px;
  }
  .akrida-lp .modal .fform {
    background: transparent;
    padding: 0;
  }
  .akrida-lp .modal .modal-body {
    padding: 16px 20px 8px;
  }
  .akrida-lp img {
    max-width: 100%;
  }
  .akrida-lp .owl-carousel .owl-item .owl-lazy,
  .akrida-lp .owl-carousel .owl-item img.owl-lazy {
    opacity: 1 !important;
  }
  .akrida-lp .gallery-text img,
  .akrida-lp .project-status img,
  .akrida-lp .fp img,
  .akrida-lp .hovereffect img {
    display: block;
    width: 100%;
    height: auto;
  }
  .akrida-lp .gallery-text {
    min-height: 0;
  }
  .akrida-lp .akrida-lead-status.is-error { color: #ffd2d2 !important; }
  .akrida-lp .akrida-lead-status.is-success { color: #d8ffd8 !important; }
  .akrida-lp .akrida-mobile-banner-form-wrap {
    padding: 16px 12px 8px;
    background: #f4f1ea;
  }
  .akrida-lp .akrida-mobile-banner-form-wrap .form_heading {
    color: #1a1a18 !important;
    font-size: 20px;
    margin-bottom: 12px;
  }
  .akrida-lp .akrida-mobile-banner-form-wrap .fform,
  .akrida-lp .akrida-mobile-banner-form-wrap .fform label,
  .akrida-lp .akrida-mobile-banner-form-wrap .fform span,
  .akrida-lp .akrida-mobile-banner-form-wrap .fform .akrida-lead-consent {
    color: #333 !important;
  }
  .akrida-lp .knmore .btn,
  .akrida-lp .knmore a.btn {
    display: inline-block;
    background: #be9466;
    color: #fff !important;
    padding: 12px 22px;
    text-decoration: none;
    border-radius: 4px;
  }
  .akrida-lp .owl-carousel .owl-item img {
    width: 100%;
    height: auto;
  }
  .akrida-lp .floating-btn {
    display: none !important;
  }
  .akrida-lp .sticky-cta-right {
    position: fixed;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    z-index: 120;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
    width: max-content;
  }
  .akrida-lp .sticky-brochure-right,
  .akrida-lp .sticky-enquire-right {
    position: relative !important;
    right: auto !important;
    left: auto !important;
    top: auto !important;
    bottom: auto !important;
    z-index: 120;
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    color: #fff !important;
    text-decoration: none !important;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.08em;
    line-height: 1.2;
    white-space: nowrap;
    padding: 18px 12px;
    border: none;
    border-radius: 4px 0 0 4px;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.18);
    cursor: pointer;
    box-sizing: border-box;
    width: 42px;
  }
  .akrida-lp .sticky-brochure-right {
    background: #be9466 !important;
  }
  .akrida-lp .sticky-enquire-right {
    background: #2A51A3 !important;
  }
  .akrida-lp .sticky-brochure-right:hover,
  .akrida-lp .sticky-brochure-right:focus {
    background: #a67d52 !important;
    color: #fff !important;
  }
  .akrida-lp .sticky-enquire-right:hover,
  .akrida-lp .sticky-enquire-right:focus {
    background: #1e3d7a !important;
    color: #fff !important;
  }
  @media (max-width: 767.98px) {
    .akrida-lp .sticky-cta-right {
      top: auto;
      bottom: 78px;
      right: 10px;
      transform: none;
      align-items: flex-end;
      gap: 8px;
    }
    .akrida-lp .sticky-brochure-right,
    .akrida-lp .sticky-enquire-right {
      writing-mode: horizontal-tb;
      transform: none;
      border-radius: 6px;
      padding: 10px 12px;
      font-size: 11px;
      letter-spacing: 0.03em;
      width: auto;
      max-width: 46vw;
      box-sizing: border-box;
    }
  }
  /* Light grey placeholders were hard to read on white inputs */
  .akrida-lp .akrida-lead-form input::placeholder,
  .akrida-lp .akrida-lead-form textarea::placeholder {
    color: #6b7280 !important;
    -webkit-text-fill-color: #6b7280 !important;
    opacity: 1 !important;
  }
`;

export default function AkridaShell({ title, canonical, styles, html, onReady }) {
  const rootRef = useRef(null);
  const markup = useMemo(() => (html || "").trim(), [html]);

  useEffect(() => {
    if (!markup || !onReady) return undefined;
    let cleanup;
    try {
      cleanup = onReady();
    } catch (err) {
      console.error("akrida-lp onReady failed", err);
    }
    return () => {
      if (typeof cleanup === "function") cleanup();
    };
  }, [markup, onReady]);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="robots" content="noindex, nofollow" />
        <meta name="googlebot" content="noindex, nofollow" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="/my-home-akrida/assets/img/akrida/logo.webp" />
        <link rel="icon" type="image/webp" href="/my-home-akrida/assets/img/akrida/favicon.webp" />
        {styles.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <style>{PAGE_STYLE}</style>
      </Head>
      <div
        ref={rootRef}
        className="akrida-lp"
        style={{ minHeight: "100vh", background: "#fff" }}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    </>
  );
}
