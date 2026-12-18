import Head from "next/head";
import { useEffect, useMemo, useRef } from "react";

const DESCRIPTION =
  "My Home Vipina in Tellapur offers exclusive 2 BHK apartments and 3 BHK flats for sale in Hyderabad. Experience comfort with top-notch amenities.";

const PAGE_STYLE = `
  body {
    display: block !important;
    background: #fff !important;
  }
  html:has(.vipina-lp),
  body:has(.vipina-lp) {
    background: #fff !important;
    margin: 0;
    color: #212529;
    overflow-x: hidden;
    overflow-y: auto !important;
    height: auto !important;
    display: block !important;
  }
  .vipina-lp {
    background: #fff;
    color: #212529;
    overflow-x: hidden;
  }
  .vipina-lp .collapse,
  .vipina-lp .collapsing,
  .vipina-lp .accordion-collapse,
  .vipina-lp .accordion-body {
    visibility: visible !important;
  }
  .vipina-lp .header-one,
  .vipina-lp .header-one.sticky {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 30;
  }
  .vipina-lp .header-one .header-nav,
  .vipina-lp .header-one.sticky.active .header-nav {
    padding: 10px 0 !important;
  }
  .vipina-lp .header-one .header-nav .row {
    align-items: center !important;
  }
  .vipina-lp .header-one .header-logo {
    display: flex;
    align-items: center;
  }
  .vipina-lp .header-one .header-logo img {
    width: auto !important;
    height: 52px !important;
    max-height: 52px;
    object-fit: contain;
  }
  .vipina-lp .header-one .rlogo {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    float: none;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .vipina-lp .header-one .rlogo li {
    display: flex;
    align-items: center;
    margin: 0;
  }
  .vipina-lp .header-one .rlogo img {
    width: auto !important;
    height: 48px !important;
    max-height: 48px;
    object-fit: contain;
  }
  .vipina-lp .header-one .header-menu > ul > li > a {
    margin-top: 0;
    padding: 4px 6px;
    white-space: nowrap;
    font-size: 14px;
  }
  @media (min-width: 768px) {
    .vipina-lp .header-one .header-menu > ul.d-md-block {
      display: flex !important;
      flex-wrap: nowrap;
      justify-content: flex-end;
      align-items: center;
      gap: 2px;
      margin: 0;
      padding: 0;
    }
    .vipina-lp .header-one .header-menu {
      float: none;
    }
  }
  @media (min-width: 1200px) and (max-width: 1399.98px) {
    .vipina-lp .header-one .header-logo img {
      height: 42px !important;
      max-height: 42px;
    }
    .vipina-lp .header-one .header-menu > ul > li > a {
      font-size: 13px;
      padding-left: 4px;
      padding-right: 4px;
    }
  }
  @media (min-width: 768px) and (max-width: 1199.98px) {
    .vipina-lp .header-one .header-logo img {
      height: 42px !important;
      max-height: 42px;
    }
    .vipina-lp .header-one .rlogo img {
      height: 38px !important;
      max-height: 38px;
    }
    .vipina-lp .header-one .header-menu > ul > li > a {
      font-size: 12px;
      padding-left: 3px;
      padding-right: 3px;
    }
  }
  @media (max-width: 767.98px) {
    .vipina-lp .header-one .header-nav,
    .vipina-lp .header-one.sticky.active .header-nav {
      padding: 10px 0 !important;
    }
    .vipina-lp .header-one .header-logo img {
      height: 44px !important;
      max-height: 44px;
      width: auto !important;
    }
    .vipina-lp .header-one .mob-plt.mlp {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      float: none;
      width: auto;
      margin-right: 8px;
    }
    .vipina-lp .header-one .mob-plt img {
      height: 36px !important;
      width: auto !important;
      max-height: 36px;
      object-fit: contain;
    }
    .vipina-lp .header-one .rlogo,
    .vipina-lp .header-one .cf {
      display: none !important;
    }
    .vipina-lp .header-one .col-md-3 {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .vipina-lp .header-one .header-menu > ul.d-block {
      display: flex !important;
      flex-wrap: wrap;
      justify-content: center;
      gap: 2px 6px;
      margin: 4px 0 0;
      padding: 0;
    }
    .vipina-lp .vipina-mobile-banner {
      margin-top: 152px !important;
    }
  }
  .vipina-lp .d-none.d-md-block > img {
    display: block;
    width: 100%;
    height: auto;
    margin-top: 78px !important;
  }
  .vipina-lp .vipina-lead-form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }
  .vipina-lp .vipina-lead-field {
    width: 100%;
  }
  .vipina-lp .vipina-lead-field input,
  .vipina-lp .vipina-lead-field textarea,
  .vipina-lp .vipina-lead-phone input,
  .vipina-lp .vipina-lead-country,
  .vipina-lp .modal .vipina-lead-field input,
  .vipina-lp .modal .vipina-lead-field textarea,
  .vipina-lp .modal .vipina-lead-country {
    color: #222 !important;
    background: #fff !important;
    box-sizing: border-box;
  }
  .vipina-lp .vipina-lead-field input,
  .vipina-lp .vipina-lead-field textarea,
  .vipina-lp .modal .vipina-lead-field input,
  .vipina-lp .modal .vipina-lead-field textarea {
    display: block;
    width: 100% !important;
    max-width: 100%;
    border: 1px solid #d5d0c8;
    border-radius: 4px;
    padding: 10px 12px;
    font-size: 15px;
    line-height: 1.3;
  }
  .vipina-lp .vipina-lead-field textarea {
    min-height: 84px;
    resize: vertical;
  }
  .vipina-lp .vipina-lead-phone {
    display: flex;
    align-items: stretch;
    gap: 0;
    width: 100%;
    border: 1px solid #d5d0c8;
    border-radius: 4px;
    overflow: hidden;
    background: #fff;
  }
  .vipina-lp .vipina-lead-country {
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
  .vipina-lp .vipina-lead-phone input {
    flex: 1 1 auto;
    min-width: 0;
    width: auto !important;
    border: 0 !important;
    border-radius: 0;
    padding: 10px 12px;
  }
  .vipina-lp .vipina-lead-consent {
    display: flex !important;
    align-items: flex-start;
    gap: 8px;
    width: 100%;
    font-size: 12px;
    line-height: 1.4;
    text-align: left;
    color: #fff !important;
  }
  .vipina-lp .vipina-lead-consent span {
    color: #fff !important;
    flex: 1 1 auto;
  }
  .vipina-lp .vipina-lead-consent input {
    width: 16px !important;
    height: 16px;
    margin: 2px 0 0;
    flex: 0 0 16px;
  }
  .vipina-lp .vipina-lead-submit {
    display: block;
    width: 100%;
    border: 0;
    background: #D0A66A;
    color: #1A1A18 !important;
    padding: 12px 16px;
    cursor: pointer;
    border-radius: 4px;
    font-weight: 700;
  }
  .vipina-lp .vipina-lead-status {
    font-size: 13px;
    min-height: 0;
    color: #fff;
  }
  .vipina-lp .vipina-lead-status.is-error { color: #ffd2d2 !important; }
  .vipina-lp .vipina-lead-status.is-success { color: #d8ffd8 !important; }
  .vipina-lp .fform {
    width: 100%;
    box-sizing: border-box;
  }
  .vipina-lp .fform h2 {
    color: #fff !important;
    font-size: 22px;
    margin-bottom: 12px;
  }
  .vipina-lp .modal .modal-content {
    background: #fff;
    border: none;
    border-radius: 12px;
  }
  .vipina-lp .modal .modal-title {
    color: #1A1A18;
    width: 100%;
  }
  .vipina-lp .modal .modal-body {
    padding: 16px 20px 18px;
  }
  .vipina-lp .modal .fform {
    background: #562E1D;
    padding: 16px;
  }
  .vipina-lp .vipina-mobile-banner-form-wrap {
    padding: 16px 12px 8px;
  }
  .vipina-lp img {
    max-width: 100%;
  }
  .vipina-lp .owl-carousel .owl-item img {
    width: 100%;
    height: auto;
  }
  .vipina-lp .floating-btn {
    display: none !important;
  }
  .vipina-lp .sticky-cta-right {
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
  .vipina-lp .sticky-brochure-right,
  .vipina-lp .sticky-enquire-right {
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
    text-decoration: none !important;
    font-size: 13px;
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
    color: #fff !important;
  }
  .vipina-lp .sticky-brochure-right {
    background: #562E1D !important;
  }
  .vipina-lp .sticky-enquire-right {
    background: #D0A66A !important;
    color: #1A1A18 !important;
  }
  .vipina-lp .sticky-brochure-right:hover,
  .vipina-lp .sticky-brochure-right:focus {
    background: #3f2116 !important;
    color: #fff !important;
  }
  .vipina-lp .sticky-enquire-right:hover,
  .vipina-lp .sticky-enquire-right:focus {
    background: #c49252 !important;
    color: #1A1A18 !important;
  }
  @media (max-width: 767.98px) {
    .vipina-lp .sticky-cta-right {
      top: 46%;
      bottom: auto;
      right: 0;
      transform: translateY(-50%);
      align-items: stretch;
      gap: 8px;
    }
    .vipina-lp .sticky-brochure-right,
    .vipina-lp .sticky-enquire-right {
      writing-mode: vertical-rl;
      transform: rotate(180deg);
      border-radius: 4px 0 0 4px;
      padding: 12px 8px;
      font-size: 11px;
      letter-spacing: 0.04em;
      width: 34px;
      max-width: none;
      box-sizing: border-box;
    }
    .vipina-lp .fform {
      padding-right: 46px;
    }
  }
  .vipina-lp .vipina-thankyou-download {
    display: inline-block;
    background: #562E1D;
    color: #fff !important;
    padding: 12px 28px;
    text-decoration: none;
    border-radius: 4px;
    font-weight: 700;
  }
  .vipina-lp .project-status {
    text-align: center;
    padding: 30px 0;
  }
  .vipina-lp .selldo-form,
  .vipina-lp .selldo-slot {
    min-height: 0;
  }
  .vipina-lp .footer-new h5,
  .vipina-lp .footer-new p,
  .vipina-lp .footer-new a,
  .vipina-lp .footer-new a:hover,
  .vipina-lp .footer-new a:focus {
    color: #1A1A18 !important;
  }
  .vipina-lp .footer-new a {
    display: inline-block;
    line-height: 1.6;
  }
  .vipina-lp .slick-prev,
  .vipina-lp .slick-next {
    z-index: 2;
  }
  /* Light grey placeholders were hard to read on white inputs */
  .vipina-lp .vipina-lead-form input::placeholder,
  .vipina-lp .vipina-lead-form textarea::placeholder {
    color: #6b7280 !important;
    -webkit-text-fill-color: #6b7280 !important;
    opacity: 1 !important;
  }
`;

export default function VipinaShell({ title, canonical, styles, html, onReady }) {
  const rootRef = useRef(null);
  const markup = useMemo(() => (html || "").trim(), [html]);

  useEffect(() => {
    if (!markup || !onReady) return undefined;
    let cleanup;
    try {
      cleanup = onReady();
    } catch (err) {
      console.error("my-home-vipina-lp onReady failed", err);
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
        <meta property="og:image" content="/my-home-vipina-lp/assests/img/my-home-vipina-logo-dark.webp" />
        <link rel="icon" type="image/webp" href="/my-home-vipina-lp/assests/img/myhomevipina-fav.webp" />
        {styles.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <style>{PAGE_STYLE}</style>
      </Head>
      <div
        ref={rootRef}
        className="vipina-lp"
        style={{ minHeight: "100vh", background: "#fff" }}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    </>
  );
}
