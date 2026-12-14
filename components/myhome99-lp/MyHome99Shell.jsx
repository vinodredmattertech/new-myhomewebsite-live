import Head from "next/head";
import { useEffect, useMemo, useRef } from "react";

const DESCRIPTION =
  "Experience opulence at My Home 99, offering ultra luxury apartments in Hyderabad. Immerse in lavish living, impeccable design, and unrivaled comfort.";

const PAGE_STYLE = `
  body {
    display: block !important;
    background: #FFEED7 !important;
  }
  html:has(.mh99-lp),
  body:has(.mh99-lp) {
    background: #FFEED7 !important;
    margin: 0;
    color: #212529;
    overflow-x: hidden;
    overflow-y: auto !important;
    height: auto !important;
    display: block !important;
  }
  .mh99-lp {
    background: #FFEED7;
    color: rgba(0, 0, 0, 0.8);
    overflow-x: hidden;
  }
  .mh99-lp .collapse,
  .mh99-lp .collapsing,
  .mh99-lp .accordion-collapse,
  .mh99-lp .accordion-body {
    visibility: visible !important;
  }
  .mh99-lp .header-one,
  .mh99-lp .header-one.sticky {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 30;
  }
  .mh99-lp .header-one .header-nav,
  .mh99-lp .header-one.sticky.active .header-nav {
    padding: 10px 0 !important;
    background: #272E65 !important;
  }
  .mh99-lp .header-one .header-nav .row {
    align-items: center !important;
  }
  .mh99-lp .header-one .header-logo {
    display: flex;
    align-items: center;
  }
  .mh99-lp .header-one .header-logo img {
    width: auto !important;
    height: 64px !important;
    max-height: 64px;
    object-fit: contain;
  }
  .mh99-lp .header-one .rlogo {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    float: none;
    margin: 0;
    padding: 0;
  }
  .mh99-lp .header-one .rlogo li {
    display: flex;
    align-items: center;
    margin: 0;
  }
  .mh99-lp .header-one .rlogo img {
    width: auto !important;
    height: 52px !important;
    max-height: 52px;
    object-fit: contain;
  }
  .mh99-lp .header-one .header-menu > ul > li > a {
    margin-top: 0;
    padding: 4px 5px;
    white-space: nowrap;
    font-size: 14px;
  }
  @media (min-width: 992px) and (max-width: 1399.98px) {
    .mh99-lp .header-one .header-menu > ul > li > a {
      font-size: 12px;
      padding-left: 3px;
      padding-right: 3px;
    }
  }
  @media (min-width: 768px) and (max-width: 991.98px) {
    .mh99-lp .header-one .header-logo img {
      height: 48px !important;
      max-height: 48px;
    }
    .mh99-lp .header-one .rlogo img {
      height: 42px !important;
      max-height: 42px;
    }
    .mh99-lp .header-one .header-menu > ul > li > a {
      font-size: 12px;
      padding-left: 3px;
      padding-right: 3px;
    }
  }
  @media (min-width: 768px) {
    .mh99-lp .header-one .header-menu > ul.d-md-block {
      display: flex !important;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      gap: 2px;
      margin: 0;
      padding: 0;
    }
  }
  @media (max-width: 767.98px) {
    .mh99-lp .header-one .header-nav,
    .mh99-lp .header-one.sticky.active .header-nav {
      padding: 10px 0 !important;
    }
    .mh99-lp .header-one .header-logo img {
      height: 48px !important;
      max-height: 48px;
      width: auto !important;
    }
    .mh99-lp .header-one .mob-plt.mlp {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      float: none;
      width: auto;
      margin-right: 8px;
    }
    .mh99-lp .header-one .mob-plt img {
      height: 40px !important;
      width: auto !important;
      max-height: 40px;
      object-fit: contain;
    }
    .mh99-lp .header-one .header-menu {
      margin-top: 2px;
    }
    .mh99-lp .header-one .rlogo,
    .mh99-lp .header-one .cf {
      display: none !important;
    }
    .mh99-lp .header-one .col-md-3 {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
  }
  .mh99-lp .mh99-lead-form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }
  .mh99-lp .mh99-lead-field {
    width: 100%;
  }
  .mh99-lp .mh99-lead-field input,
  .mh99-lp .mh99-lead-field textarea,
  .mh99-lp .mh99-lead-phone input,
  .mh99-lp .mh99-lead-country,
  .mh99-lp .modal .mh99-lead-field input,
  .mh99-lp .modal .mh99-lead-field textarea,
  .mh99-lp .modal .mh99-lead-country {
    color: #222 !important;
    background: #fff !important;
    box-sizing: border-box;
  }
  .mh99-lp .mh99-lead-field input,
  .mh99-lp .mh99-lead-field textarea,
  .mh99-lp .modal .mh99-lead-field input,
  .mh99-lp .modal .mh99-lead-field textarea {
    display: block;
    width: 100% !important;
    max-width: 100%;
    border: 1px solid #d5d0c8;
    border-radius: 4px;
    padding: 10px 12px;
    font-size: 15px;
    line-height: 1.3;
  }
  .mh99-lp .mh99-lead-field textarea {
    min-height: 84px;
    resize: vertical;
  }
  .mh99-lp .mh99-lead-phone {
    display: flex;
    align-items: stretch;
    gap: 0;
    width: 100%;
    border: 1px solid #d5d0c8;
    border-radius: 4px;
    overflow: hidden;
    background: #fff;
  }
  .mh99-lp .mh99-lead-country {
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
  .mh99-lp .mh99-lead-phone input {
    flex: 1 1 auto;
    min-width: 0;
    width: auto !important;
    border: 0 !important;
    border-radius: 0;
    padding: 10px 12px;
  }
  .mh99-lp .mh99-lead-consent {
    display: flex !important;
    align-items: flex-start;
    gap: 8px;
    width: 100%;
    font-size: 12px;
    line-height: 1.4;
    text-align: left;
    color: #fff !important;
  }
  .mh99-lp .mh99-lead-consent span {
    color: #fff !important;
    flex: 1 1 auto;
  }
  .mh99-lp .mh99-lead-consent input {
    width: 16px !important;
    height: 16px;
    margin: 2px 0 0;
    flex: 0 0 16px;
  }
  .mh99-lp .mh99-lead-submit {
    display: block;
    width: 100%;
    border: 0;
    background: #000;
    color: #fff !important;
    padding: 12px 16px;
    cursor: pointer;
    border-radius: 4px;
  }
  .mh99-lp .mh99-lead-status {
    font-size: 13px;
    min-height: 0;
  }
  .mh99-lp .mh99-lead-status.is-error { color: #ffd2d2 !important; }
  .mh99-lp .mh99-lead-status.is-success { color: #d8ffd8 !important; }
  .mh99-lp .modal .modal-content {
    background: #272E65;
    border: none;
    border-radius: 16px;
  }
  .mh99-lp .modal .modal-title {
    color: #E3BB83;
    width: 100%;
  }
  .mh99-lp .modal .btn-close {
    filter: invert(1) grayscale(1) brightness(2);
  }
  .mh99-lp .modal .modal-body {
    padding: 16px 20px 18px;
  }
  .mh99-lp .modal .fform {
    background: transparent;
    padding: 0;
  }
  .mh99-lp .mh99-mobile-banner-form-wrap {
    padding: 16px 12px 8px;
    background: #FFEED7;
  }
  .mh99-lp .mh99-mobile-banner-form-wrap .fform {
    background: #272E65;
  }
  .mh99-lp .mh99-mobile-banner-form-wrap .form_heading {
    color: #E3BB83 !important;
    font-size: 20px;
    margin-bottom: 12px;
  }
  .mh99-lp img {
    max-width: 100%;
  }
  .mh99-lp .owl-carousel .owl-item img {
    width: 100%;
    height: auto;
  }
  .mh99-lp .mh99-sticky-enquire {
    display: none !important;
  }
  .mh99-lp .sticky-cta-right {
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
  .mh99-lp .sticky-brochure-right,
  .mh99-lp .sticky-enquire-right {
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
  .mh99-lp .sticky-brochure-right {
    background: #D4AA6A !important;
    color: #272E65 !important;
  }
  .mh99-lp .sticky-enquire-right {
    background: #272E65 !important;
    color: #E3BB83 !important;
  }
  .mh99-lp .sticky-brochure-right:hover,
  .mh99-lp .sticky-brochure-right:focus {
    background: #c49a58 !important;
    color: #272E65 !important;
  }
  .mh99-lp .sticky-enquire-right:hover,
  .mh99-lp .sticky-enquire-right:focus {
    background: #1c224c !important;
    color: #E3BB83 !important;
  }
  @media (max-width: 767.98px) {
    .mh99-lp .sticky-cta-right {
      top: 46%;
      bottom: auto;
      right: 0;
      transform: translateY(-50%);
      align-items: stretch;
      gap: 8px;
    }
    .mh99-lp .sticky-brochure-right,
    .mh99-lp .sticky-enquire-right {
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
  }
  .mh99-lp .mh99-thankyou-download {
    display: inline-block;
    background: #D4AA6A;
    color: #272E65 !important;
    padding: 12px 28px;
    text-decoration: none;
    border-radius: 4px;
    font-weight: 700;
  }
  .mh99-lp .project-status {
    text-align: center;
  }
  .mh99-lp .project-status a {
    text-decoration: none;
    color: rgba(0, 0, 0, 0.8);
  }
  .mh99-lp .stats-table {
    width: 100%;
    max-width: 900px;
    border: 1px solid #444;
    background: #fff;
  }
  .mh99-lp .stats-row {
    display: flex;
    border-bottom: 1px solid #444;
  }
  .mh99-lp .stats-row:last-child {
    border-bottom: none;
  }
  .mh99-lp .stats-cell {
    width: 50%;
    padding: 8px 10px;
    border-right: 1px solid #444;
    box-sizing: border-box;
  }
  .mh99-lp .stats-cell:last-child {
    border-right: none;
  }
  .mh99-lp .stats-cell .value {
    font-size: 18px;
    color: #333;
    margin-bottom: 4px;
  }
  .mh99-lp .stats-cell .label {
    font-size: 16px;
    color: #333;
    line-height: 1.3;
  }
`;

export default function MyHome99Shell({ title, canonical, styles, html, onReady }) {
  const rootRef = useRef(null);
  const markup = useMemo(() => (html || "").trim(), [html]);

  useEffect(() => {
    if (!markup || !onReady) return undefined;
    let cleanup;
    try {
      cleanup = onReady();
    } catch (err) {
      console.error("my-home-99-lp onReady failed", err);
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
        <meta property="og:image" content="/my-home-99-lp/assets/img/myhome99_logo.webp" />
        <link rel="icon" type="image/webp" href="/my-home-99-lp/assets/img/myhome99_logo.webp" />
        {styles.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <style>{PAGE_STYLE}</style>
      </Head>
      <div
        ref={rootRef}
        className="mh99-lp"
        style={{ minHeight: "100vh", background: "#FFEED7" }}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    </>
  );
}
