import { useEffect, useRef, useState } from "react";
import { pushToCRM } from "@/lib/crm";
import { submitLead } from "@/lib/strapi";
import { COUNTRY_CODES, DEFAULT_COUNTRY } from "@/lib/phone";
import { captureUtm } from "@/lib/utm";
import { thankYouHref } from "@/lib/brochureDownload";
import {
  buildLpLeadPayload,
  validateLpLeadForm,
  wireLpPhoneInput,
} from "@/components/lp/lpLeadFormHelpers";

const CALL_NUMBER = "+919154981691";
const CALL_LABEL = "+91 91549 81691";

/*
 * Brand colours per landing page, taken from each LP's own form panel,
 * call strip and buttons. `call` = CALL NOW, `quote` = GET A QUOTE + submit.
 */
const THEMES = {
  "my-home-avali": { call: "#1a1a18", callText: "#fff", quote: "#cf8e48", quoteText: "#fff" },
  "my-home-udyan": { call: "#4d897c", callText: "#fff", quote: "#65071b", quoteText: "#fff" },
  "my-home-grava": { call: "#2a51a3", callText: "#fff", quote: "#e57213", quoteText: "#fff" },
  "my-home-apas": { call: "#577486", callText: "#fff", quote: "#e57213", quoteText: "#fff" },
  "my-home-raka": { call: "#004589", callText: "#fff", quote: "#e57213", quoteText: "#fff" },
  "my-home-akrida": { call: "#2a51a3", callText: "#fff", quote: "#be9466", quoteText: "#fff" },
  "my-home-99": { call: "#272e65", callText: "#fff", quote: "#d4aa6a", quoteText: "#272e65" },
  "my-home-tridasa": { call: "#1a1a18", callText: "#fff", quote: "#d9a770", quoteText: "#1a1a18" },
  "my-home-vipina": { call: "#562e1d", callText: "#fff", quote: "#d0a66a", quoteText: "#1a1a18" },
};
const DEFAULT_THEME = THEMES["my-home-avali"];

/*
 * Rendered outside each LP's .xxx-lp root, so page-level LP rules don't reach
 * it. Everything is prefixed `lp-mcta` and forced with !important where the
 * LP stylesheets set globals (fonts, buttons, inputs).
 */
const STYLE = `
  .lp-mcta-bar { display: none; }
  @media (max-width: 767.98px) {
    /* Replaces each LP single CALL NOW strip */
    .float-bottom.forall { display: none !important; }
    body { padding-bottom: calc(60px + env(safe-area-inset-bottom, 0px)) !important; }
    .lp-mcta-bar {
      position: fixed; left: 0; right: 0; bottom: 0; z-index: 1030;
      display: flex; gap: 0;
      padding-bottom: env(safe-area-inset-bottom, 0px);
      background: var(--lp-mcta-call);
      box-shadow: 0 -4px 16px rgba(0,0,0,0.18);
    }
  }
  .lp-mcta-bar a, .lp-mcta-bar button {
    flex: 1 1 50%; min-height: 60px; margin: 0; border: 0; border-radius: 0;
    display: flex !important; flex-direction: column; align-items: center; justify-content: center;
    font-family: Arial, Helvetica, sans-serif !important; text-decoration: none !important;
    line-height: 1.2; cursor: pointer; padding: 6px 8px;
  }
  .lp-mcta-call { background: var(--lp-mcta-call) !important; color: var(--lp-mcta-call-text) !important; }
  .lp-mcta-quote { background: var(--lp-mcta-quote) !important; color: var(--lp-mcta-quote-text) !important; }
  .lp-mcta-bar .lp-mcta-main { font-size: 15px; font-weight: 700; letter-spacing: 0.04em; color: inherit !important; }
  .lp-mcta-bar .lp-mcta-sub { font-size: 12px; font-weight: 400; color: inherit !important; opacity: 0.9; margin-top: 2px; }

  /* Chat widget sits at max z-index; tuck it away while the popup is open */
  body.lp-mcta-open #liv-prop-chat-root { display: none !important; }
  .lp-mcta-overlay {
    position: fixed; inset: 0; z-index: 2000; background: rgba(0,0,0,0.55);
    display: flex; align-items: flex-end; justify-content: center;
  }
  @media (min-width: 768px) { .lp-mcta-overlay { align-items: center; } }
  .lp-mcta-dialog {
    position: relative; width: 100%; max-width: 440px; max-height: 92vh; overflow-y: auto;
    background: #fff; border-radius: 14px 14px 0 0; padding: 22px 18px calc(20px + env(safe-area-inset-bottom, 0px));
    font-family: Arial, Helvetica, sans-serif !important; color: #1a1a18;
    box-sizing: border-box;
  }
  @media (min-width: 768px) { .lp-mcta-dialog { border-radius: 14px; } }
  .lp-mcta-dialog h2 {
    margin: 0 32px 4px 0 !important; font-size: 20px !important; font-weight: 700 !important;
    color: var(--lp-mcta-call) !important; font-family: Arial, Helvetica, sans-serif !important; letter-spacing: 0.03em;
  }
  .lp-mcta-dialog .lp-mcta-intro { margin: 0 0 14px !important; font-size: 13px !important; color: #555 !important; }
  .lp-mcta-close {
    position: absolute; top: 12px; right: 12px; width: 34px; height: 34px; border: 0;
    border-radius: 50%; background: #f1f1f1 !important; color: #1a1a18 !important;
    font-size: 22px; line-height: 1; cursor: pointer; display: flex; align-items: center; justify-content: center;
  }
  .lp-mcta-field { margin-bottom: 10px; }
  .lp-mcta-phone { display: flex; gap: 8px; }
  .lp-mcta-dialog input[type="text"],
  .lp-mcta-dialog input[type="email"],
  .lp-mcta-dialog input[type="tel"],
  .lp-mcta-dialog select,
  .lp-mcta-dialog textarea {
    width: 100%; box-sizing: border-box; padding: 11px 12px !important; font-size: 16px !important;
    border: 1px solid #d0d0d0 !important; border-radius: 6px !important;
    color: #222 !important; -webkit-text-fill-color: #222 !important; background: #fff !important;
    font-family: Arial, Helvetica, sans-serif !important; margin: 0;
  }
  .lp-mcta-dialog select { max-width: 130px; flex-shrink: 0; background: #f3f6f9 !important; }
  .lp-mcta-dialog input::placeholder, .lp-mcta-dialog textarea::placeholder {
    color: #6b7280 !important; -webkit-text-fill-color: #6b7280 !important; opacity: 1;
  }
  .lp-mcta-consent { display: flex; gap: 8px; align-items: flex-start; font-size: 12px !important; color: #444 !important; margin: 4px 0 10px; line-height: 1.4; }
  .lp-mcta-consent input { margin-top: 2px; flex-shrink: 0; }
  .lp-mcta-consent span { color: #444 !important; font-family: Arial, Helvetica, sans-serif !important; }
  .lp-mcta-status { min-height: 18px; font-size: 13px; margin-bottom: 8px; color: #b42318 !important; }
  .lp-mcta-submit {
    width: 100%; padding: 13px 16px; border: 0; border-radius: 6px; cursor: pointer;
    background: var(--lp-mcta-quote) !important; color: var(--lp-mcta-quote-text) !important; font-size: 16px; font-weight: 700;
    letter-spacing: 0.04em; font-family: Arial, Helvetica, sans-serif !important;
  }
  .lp-mcta-submit:disabled { opacity: 0.7; cursor: wait; }
`;

/**
 * Mobile-only fixed bar on the project landing pages: "Call Now" and
 * "Get a Quote". The quote popup posts the same lead payload as the LP's own
 * forms — Strapi (`submitLead`) and Sell.Do (`/api/pushToCRM`) — then sends the
 * visitor to that project's thank-you page.
 */
export default function LpMobileCtaBar({ projectSlug, projectName, thankYouPath }) {
  const theme = THEMES[projectSlug] || DEFAULT_THEME;
  const themeVars = {
    "--lp-mcta-call": theme.call,
    "--lp-mcta-call-text": theme.callText,
    "--lp-mcta-quote": theme.quote,
    "--lp-mcta-quote-text": theme.quoteText,
  };
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    if (formRef.current) wireLpPhoneInput(formRef.current);
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("lp-mcta-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove("lp-mcta-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const openQuote = () => {
    setStatus("");
    setOpen(true);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    // LP bind scripts listen for submit in the capture phase on their own form
    // classes only; stop here so nothing else reacts to this form.
    event.stopPropagation();
    const form = formRef.current;
    if (!form || busy) return;

    const error = validateLpLeadForm(form);
    if (error) {
      setStatus(error);
      return;
    }

    setBusy(true);
    setStatus("");
    captureUtm();

    const payload = buildLpLeadPayload(form, {
      projectSlug,
      projectName,
      formSource: `${projectName} LP Mobile Get A Quote`,
    });

    try {
      const [crmRes, leadOk] = await Promise.all([pushToCRM(payload), submitLead(payload)]);
      const body = crmRes.ok ? await crmRes.json().catch(() => ({})) : {};
      const rejected = body?.accepted === false;
      if (crmRes.ok && !rejected) {
        window.location.assign(thankYouHref(thankYouPath));
        return;
      }
      if (leadOk && !crmRes.ok) {
        setStatus("Saved on the website, but the CRM did not accept it. Please try again.");
      } else {
        setStatus(
          rejected
            ? "The CRM did not accept this enquiry. Please use a different phone or email."
            : "Couldn't save your details. Please try again."
        );
      }
    } catch (err) {
      setStatus("Network error. Please try again.");
    }
    setBusy(false);
  };

  return (
    <div className="lp-mcta-root" style={themeVars}>
      <style dangerouslySetInnerHTML={{ __html: STYLE }} />
      <div className="lp-mcta-bar" role="region" aria-label="Quick actions">
        <a className="lp-mcta-call" href={`tel:${CALL_NUMBER}`}>
          <span className="lp-mcta-main">CALL NOW</span>
          <span className="lp-mcta-sub">{CALL_LABEL}</span>
        </a>
        <button type="button" className="lp-mcta-quote" onClick={openQuote}>
          <span className="lp-mcta-main">GET A QUOTE</span>
        </button>
      </div>

      {open && (
        <div
          className="lp-mcta-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            className="lp-mcta-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lp-mcta-title"
          >
            <button
              type="button"
              className="lp-mcta-close"
              aria-label="Close"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
            <h2 id="lp-mcta-title">GET A QUOTE</h2>
            <p className="lp-mcta-intro">
              Share your details and our team will get back to you on {projectName}.
            </p>
            <form ref={formRef} className="lp-mcta-form" noValidate onSubmit={onSubmit}>
              <div className="lp-mcta-field">
                <input type="text" name="name" placeholder="Full Name*" autoComplete="name" />
              </div>
              <div className="lp-mcta-field">
                <input type="email" name="email" placeholder="Email Address*" autoComplete="email" />
              </div>
              <div className="lp-mcta-field lp-mcta-phone">
                <select name="countryCode" aria-label="Country code" defaultValue={DEFAULT_COUNTRY}>
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.iso} value={c.iso}>
                      {`${c.flag} ${c.code} ${c.name}`}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number*"
                  autoComplete="tel-national"
                  inputMode="numeric"
                />
              </div>
              <div className="lp-mcta-field">
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Your Message*"
                  defaultValue={`I'd like a quote for ${projectName}.`}
                />
              </div>
              <label className="lp-mcta-consent">
                <input type="checkbox" name="consent" value="yes" defaultChecked />
                <span>
                  I agree to the Privacy Policy and consent to being contacted by call, SMS, email
                  or WhatsApp.
                </span>
              </label>
              <div className="lp-mcta-status" aria-live="polite">
                {status}
              </div>
              <button type="submit" className="lp-mcta-submit" disabled={busy}>
                {busy ? "Please wait…" : "SUBMIT"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
