import { pushToCRM } from "@/lib/crm";
import { submitLead } from "@/lib/strapi";
import { akridaLeadFormHtml } from "@/components/akrida-lp/akridaLeadFormHtml";
import {
  buildLpLeadPayload,
  validateLpLeadForm,
  wireLpPhoneInput,
} from "@/components/lp/lpLeadFormHelpers";
import { captureUtm } from "@/lib/utm";
import {
  finishBrochureLead,
  thankYouHref,
} from "@/lib/brochureDownload";

const PROJECT_SLUG = "my-home-akrida";
const PROJECT_NAME = "My Home Akrida";
const BROCHURE_HREF = "/my-home-akrida/assets/docs/myhome_akrida_e_brochure.pdf";
const BROCHURE_NAME = "My Home Akrida Brochure.pdf";
const THANK_YOU_PATH = "/my-home-akrida-lp/thank-you";

function formSourceForSlot(slot) {
  if (slot.closest("#downloadModal")) return "My Home Akrida LP Brochure";
  if (slot.closest("#unlockModal")) return "My Home Akrida LP Unlock Price";
  if (slot.closest("#exampleModal")) return "My Home Akrida LP Enquire";
  if (
    slot.closest(".akrida-banner-form") ||
    slot.closest(".akrida-mobile-banner-form-wrap")
  ) {
    return "My Home Akrida LP Banner";
  }
  if (slot.classList.contains("selldo-eager") || slot.classList.contains("selldo-visible")) {
    return "My Home Akrida LP Footer";
  }
  if (slot.closest("footer") || slot.closest(".footer-new")) {
    return "My Home Akrida LP Footer";
  }
  return "My Home Akrida LP";
}

function setStatus(form, message, kind) {
  const note = form.querySelector(".akrida-lead-status");
  if (!note) return;
  note.textContent = message || "";
  note.classList.remove("is-error", "is-success");
  if (kind) note.classList.add(kind === "error" ? "is-error" : "is-success");
}

function loadAkridaLazyImages() {
  document.querySelectorAll(".akrida-lp img[data-src]").forEach((img) => {
    const src = img.getAttribute("data-src");
    if (src && img.getAttribute("src") !== src) {
      img.setAttribute("src", src);
    }
  });
}

function mountAkridaLeadForms() {
  document
    .querySelectorAll(".akrida-lp .selldo-slot, .akrida-lp .selldo-eager")
    .forEach((slot) => {
      if (
        slot.getAttribute("data-akrida-form") === "1" &&
        slot.querySelector(".akrida-lead-form")
      ) {
        return;
      }
      if (!slot.closest(".fform") && !slot.closest(".modal")) return;
      slot.setAttribute("data-akrida-form", "1");
      slot.setAttribute("data-loaded", "1");
      slot.innerHTML = akridaLeadFormHtml(formSourceForSlot(slot));
      const form = slot.querySelector(".akrida-lead-form");
      if (form) wireLpPhoneInput(form);
    });
}

/**
 * Swap Sell.do script slots for native forms and bind submit → Strapi + CRM.
 */
export function bindAkridaCrmForm() {
  if (typeof window === "undefined") return;

  loadAkridaLazyImages();
  mountAkridaLeadForms();

  if (window.__akridaCrmBound) return;
  window.__akridaCrmBound = true;

  document.addEventListener(
    "submit",
    async (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (!form.classList.contains("akrida-lead-form")) return;
      if (!form.closest(".akrida-lp")) return;

      event.preventDefault();
      event.stopPropagation();

      const error = validateLpLeadForm(form);
      if (error) {
        setStatus(form, error, "error");
        return;
      }

      const button = form.querySelector('[type="submit"]');
      const previousLabel = button ? button.textContent : "";
      if (button) {
        button.disabled = true;
        button.textContent = "Please wait…";
      }
      setStatus(form, "");

      captureUtm();

      const formSource =
        form.getAttribute("data-form-source") || "My Home Akrida LP";
      const isBrochure = formSource.includes("Brochure");
      const payload = buildLpLeadPayload(form, {
        projectSlug: PROJECT_SLUG,
        projectName: PROJECT_NAME,
        formSource,
      });

      try {
        const [crmRes, leadOk] = await Promise.all([
          pushToCRM(payload),
          submitLead(payload),
        ]);
        const body = crmRes.ok ? await crmRes.json().catch(() => ({})) : {};
        // The API decides: Sell.Do often saves a lead but still lists notes
        // like "already associated with lead #…" — those are not rejections.
        const rejected = body?.accepted === false;
        if (crmRes.ok && !rejected) {
          if (isBrochure) {
            finishBrochureLead(BROCHURE_HREF, BROCHURE_NAME, THANK_YOU_PATH);
            return;
          }
          window.location.assign(thankYouHref(THANK_YOU_PATH));
          return;
        }
        if (leadOk && !crmRes.ok) {
          setStatus(
            form,
            "Saved on the website, but the CRM did not accept it. Please try again.",
            "error"
          );
        } else {
          setStatus(
            form,
            rejected
              ? "The CRM did not accept this enquiry. Please use a different phone or email."
              : "Couldn't save your details. Please try again.",
            "error"
          );
        }
      } catch (err) {
        setStatus(form, "Network error. Please try again.", "error");
      }

      if (button) {
        button.disabled = false;
        button.textContent = previousLabel || "Submit";
      }
    },
    true
  );
}
