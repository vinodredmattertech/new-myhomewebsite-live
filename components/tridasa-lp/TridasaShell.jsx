import Head from "next/head";
import { useEffect, useMemo, useRef } from "react";

const DESCRIPTION =
  "Find luxurious 2 and 3 BHK apartments at My Home Tridasa in Tellapur. Perfectly designed spaces with high-end amenities for modern lifestyles.";

const PAGE_STYLE = `
  body {
    display: block !important;
    background: #fff !important;
  }
  html:has(.tridasa-lp),
  body:has(.tridasa-lp) {
    background: #fff !important;
    margin: 0;
    color: #212529;
    overflow-x: hidden;
    overflow-y: auto !important;
    height: auto !important;
    display: block !important;
  }
  .tridasa-lp {
    background: #fff;
    color: #212529;
    overflow-x: hidden;
  }
  .tridasa-lp .collapse,
  .tridasa-lp .collapsing,
  .tridasa-lp .accordion-collapse,
  .tridasa-lp .accordion-body {
    visibility: visible !important;
  }
  .tridasa-lp .header-one,
  .tridasa-lp .header-one.sticky {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 30;
  }
  .tridasa-lp .header-one .header-nav,
  .tridasa-lp .header-one.sticky.active .header-nav {
    padding: 10px 0 !important;
    background: #fff !important;
  }
  .tridasa-lp .header-one .header-nav .row {
    align-items: center !important;
  }
  .tridasa-lp .header-one .header-logo {
    display: flex;
    align-items: center;
  }
  .tridasa-lp .header-one .header-logo img {
    width: auto !important;
    height: 58px !important;
    max-height: 58px;
    object-fit: contain;
  }
  .tridasa-lp .header-one .rlogo {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    float: none;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .tridasa-lp .header-one .rlogo li {
    display: flex;
    align-items: center;
    margin: 0;
  }
  .tridasa-lp .header-one .rlogo img {
    width: auto !important;
    height: 48px !important;
    max-height: 48px;
    object-fit: contain;
  }
  .tridasa-lp .header-one .header-menu > ul > li > a {
    margin-top: 0;
    padding: 4px 7px;
    white-space: nowrap;
    font-size: 14px;
  }
  @media (min-width: 768px) {
    .tridasa-lp .header-one .header-menu > ul.d-md-block {
      display: flex !important;
      flex-wrap: nowrap;
      justify-content: flex-end;
      align-items: center;
      gap: 2px;
      margin: 0;
      padding: 0;
    }
    .tridasa-lp .header-one .header-menu {
      float: none;
    }
  }
  @media (min-width: 768px) and (max-width: 991.98px) {
    .tridasa-lp .header-one .header-logo img {
      height: 44px !important;
      max-height: 44px;
    }
    .tridasa-lp .header-one .rlogo img {
      height: 38px !important;
      max-height: 38px;
    }
    .tridasa-lp .header-one .header-menu > ul > li > a {
      font-size: 12px;
      padding-left: 3px;
      padding-right: 3px;
    }
  }
  @media (max-width: 767.98px) {
    .tridasa-lp .header-one .header-nav,
    .tridasa-lp .header-one.sticky.active .header-nav {
      padding: 10px 0 !important;
    }
    .tridasa-lp .header-one .header-logo img {
      height: 46px !important;
      max-height: 46px;
      width: auto !important;
    }
    .tridasa-lp .header-one .mob-plt.mlp {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      float: none;
      width: auto;
      margin-right: 8px;
    }
    .tridasa-lp .header-one .mob-plt img {
      height: 38px !important;
      width: auto !important;
      max-height: 38px;
      object-fit: contain;
    }
    .tridasa-lp .header-one .rlogo,
    .tridasa-lp .header-one .cf {
      display: none !important;
    }
    .tridasa-lp .header-one .col-md-3 {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .tridasa-lp .header-one .header-menu > ul.d-block {
      display: flex !important;
      flex-wrap: wrap;
      justify-content: center;
      gap: 2px 6px;
      margin: 4px 0 0;
      padding: 0;
    }
  }
  .tridasa-lp .tridasa-lead-form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }
  .tridasa-lp .tridasa-lead-field {
    width: 100%;
  }
  .tridasa-lp .tridasa-lead-field input,
  .tridasa-lp .tridasa-lead-field textarea,
  .tridasa-lp .tridasa-lead-phone input,
  .tridasa-lp .tridasa-lead-country,
  .tridasa-lp .modal .tridasa-lead-field input,
  .tridasa-lp .modal .tridasa-lead-field textarea,
  .tridasa-lp .modal .tridasa-lead-country {
    color: #222 !important;
    background: #fff !important;
    box-sizing: border-box;
  }
  .tridasa-lp .tridasa-lead-field input,
  .tridasa-lp .tridasa-lead-field textarea,
  .tridasa-lp .modal .tridasa-lead-field input,
  .tridasa-lp .modal .tridasa-lead-field textarea {
    display: block;
    width: 100% !important;
    max-width: 100%;
    border: 1px solid #d5d0c8;
    border-radius: 4px;
    padding: 10px 12px;
    font-size: 15px;
    line-height: 1.3;
  }
  .tridasa-lp .tridasa-lead-field textarea {
    min-height: 84px;
    resize: vertical;
  }
  .tridasa-lp .tridasa-lead-phone {
    display: flex;
    align-items: stretch;
    gap: 0;
    width: 100%;
    border: 1px solid #d5d0c8;
    border-radius: 4px;
    overflow: hidden;
    background: #fff;
  }
  .tridasa-lp .tridasa-lead-country {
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
  .tridasa-lp .tridasa-lead-phone input {
    flex: 1 1 auto;
    min-width: 0;
    width: auto !important;
    border: 0 !important;
    border-radius: 0;
    padding: 10px 12px;
  }
  .tridasa-lp .tridasa-lead-consent {
    display: flex !important;
    align-items: flex-start;
    gap: 8px;
    width: 100%;
    font-size: 12px;
    line-height: 1.4;
    text-align: left;
    color: #1a1a18 !important;
  }
  .tridasa-lp .tridasa-lead-consent span {
    color: #1a1a18 !important;
    flex: 1 1 auto;
  }
  .tridasa-lp .tridasa-lead-consent input {
    width: 16px !important;
    height: 16px;
    margin: 2px 0 0;
    flex: 0 0 16px;
  }
  .tridasa-lp .tridasa-lead-submit {
    display: block;
    width: 100%;
    border: 0;
    background: #1a1a18;
    color: #fff !important;
    padding: 12px 16px;
    cursor: pointer;
    border-radius: 4px;
  }
  .tridasa-lp .tridasa-lead-status {
    font-size: 13px;
    min-height: 0;
    color: #1a1a18;
  }
  .tridasa-lp .tridasa-lead-status.is-error { color: #8a1c1c !important; }
  .tridasa-lp .tridasa-lead-status.is-success { color: #145c2e !important; }
  .tridasa-lp .fform {
    width: 100%;
    box-sizing: border-box;
  }
  .tridasa-lp .modal .modal-content {
    background: #fff;
    border: none;
    border-radius: 12px;
  }
  .tridasa-lp .modal .modal-title {
    color: #01022E;
    width: 100%;
  }
  .tridasa-lp .modal .modal-body {
    padding: 16px 20px 18px;
  }
  .tridasa-lp .modal .fform {
    background: #d9a770;
    padding: 15px;
  }
  .tridasa-lp .tridasa-mobile-banner-form-wrap .fform {
    background: #d9a770;
  }
  .tridasa-lp img {
    max-width: 100%;
  }
  .tridasa-lp .sticky-cta-right {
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
  .tridasa-lp .sticky-brochure-right,
  .tridasa-lp .sticky-enquire-right {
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
  }
  .tridasa-lp .sticky-brochure-right {
    background: #d9a770 !important;
    color: #1a1a18 !important;
  }
  .tridasa-lp .sticky-enquire-right {
    background: #1e5ad7 !important;
    color: #fff !important;
  }
  .tridasa-lp .sticky-brochure-right:hover,
  .tridasa-lp .sticky-brochure-right:focus {
    background: #c9965c !important;
    color: #1a1a18 !important;
  }
  .tridasa-lp .sticky-enquire-right:hover,
  .tridasa-lp .sticky-enquire-right:focus {
    background: #1648b0 !important;
    color: #fff !important;
  }
  @media (max-width: 767.98px) {
    .tridasa-lp .sticky-cta-right {
      top: 46%;
      bottom: auto;
      right: 0;
      transform: translateY(-50%);
      align-items: stretch;
      gap: 8px;
    }
    .tridasa-lp .sticky-brochure-right,
    .tridasa-lp .sticky-enquire-right {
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
    .tridasa-lp .float-bottom {
      z-index: 110;
    }
    .tridasa-lp .hero-wrap {
      margin-top: 150px;
    }
    .tridasa-lp .fform {
      padding-right: 46px;
    }
  }
  .tridasa-lp .tridasa-thankyou-download {
    display: inline-block;
    background: #d9a770;
    color: #1a1a18 !important;
    padding: 12px 28px;
    text-decoration: none;
    border-radius: 4px;
    font-weight: 700;
  }
  .tridasa-lp .project-status {
    text-align: center;
    padding: 30px 0;
  }
  .tridasa-lp .project-status a {
    text-decoration: none;
    color: rgba(0, 0, 0, 0.8);
  }
  .tridasa-lp .selldo-form,
  .tridasa-lp .selldo-slot {
    min-height: 0;
  }
  .tridasa-lp .footer-new,
  .tridasa-lp .footer-new p,
  .tridasa-lp .footer-new h5,
  .tridasa-lp .footer-new a,
  .tridasa-lp .footer-new a:hover,
  .tridasa-lp .footer-new a:focus {
    color: #fff !important;
  }
  .tridasa-lp .footer-new a {
    display: inline-block;
    line-height: 1.6;
  }
  /* Light grey placeholders were hard to read on white inputs */
  .tridasa-lp .tridasa-lead-form input::placeholder,
  .tridasa-lp .tridasa-lead-form textarea::placeholder {
    color: #6b7280 !important;
    -webkit-text-fill-color: #6b7280 !important;
    opacity: 1 !important;
  }
  /* White heading on the light sand form panel was too faint */
  .tridasa-lp .fform > h2,
  .tridasa-lp .tridasa-banner-form h2 {
    color: #1a1a18 !important;
  }
`;

export default function TridasaShell({ title, canonical, styles, html, onReady }) {
  const rootRef = useRef(null);
  const markup = useMemo(() => (html || "").trim(), [html]);

  useEffect(() => {
    if (!markup || !onReady) return undefined;
    let cleanup;
    try {
      cleanup = onReady();
    } catch (err) {
      console.error("my-home-tridasa-lp onReady failed", err);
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
        <meta property="og:image" content="/my-home-tridasa-lp/assets-avali/logo.webp" />
        <link rel="icon" type="image/webp" href="/my-home-tridasa-lp/assets-avali/logo.webp" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Source+Sans+3:wght@400;600&display=swap"
        />
        {styles.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <style>{PAGE_STYLE}</style>
      </Head>
      <div
        ref={rootRef}
        className="tridasa-lp"
        style={{ minHeight: "100vh", background: "#fff" }}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    </>
  );
}
