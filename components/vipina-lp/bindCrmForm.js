import { pushToCRM } from "@/lib/crm";
import { submitLead } from "@/lib/strapi";
import { vipinaLeadFormHtml } from "@/components/vipina-lp/vipinaLeadFormHtml";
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

const PROJECT_SLUG = "my-home-vipina";
const PROJECT_NAME = "My Home Vipina";
const BROCHURE_HREF =
  "/my-home-vipina-lp/assests/brochure/My-Home-Vipina-Brochure.pdf";
const BROCHURE_NAME = "My Home Vipina Brochure.pdf";
const THANK_YOU_PATH = "/my-home-vipina-lp/thank-you";

function formSourceForSlot(slot) {
  if (slot.closest("#downloadModal")) return "My Home Vipina LP Brochure";
  if (slot.closest("#exampleModal")) return "My Home Vipina LP Enquire";
  if (slot.closest("#booksitevisitModal")) return "My Home Vipina LP Site Visit";
  if (slot.closest("#unlockModal")) return "My Home Vipina LP Unlock Price";
  if (
    slot.closest(".vipina-banner-form") ||
    slot.closest(".vipina-mobile-banner-form-wrap")
  ) {
    return "My Home Vipina LP Banner";
  }
  return "My Home Vipina LP Footer";
}

function setStatus(form, message, kind) {
  const note = form.querySelector(".vipina-lead-status");
  if (!note) return;
  note.textContent = message || "";
  note.classList.remove("is-error", "is-success");
  if (kind) note.classList.add(kind === "error" ? "is-error" : "is-success");
}

function mountVipinaLeadForms() {
  document
    .querySelectorAll(".vipina-lp .selldo-slot, .vipina-lp .selldo-eager")
    .forEach((slot) => {
      if (
        slot.getAttribute("data-vipina-form") === "1" &&
        slot.querySelector(".vipina-lead-form")
      ) {
        return;
      }
      slot.setAttribute("data-vipina-form", "1");
      slot.setAttribute("data-loaded", "1");
      slot.innerHTML = vipinaLeadFormHtml(formSourceForSlot(slot));
      const form = slot.querySelector(".vipina-lead-form");
      if (form) wireLpPhoneInput(form);
    });
}

/**
 * Swap Sell.do script slots for native forms and bind submit → Strapi + CRM.
 * Every form submits My Home Vipina only.
 */
export function bindVipinaCrmForm() {
  if (typeof window === "undefined") return;

  mountVipinaLeadForms();

  if (window.__vipinaCrmBound) return;
  window.__vipinaCrmBound = true;

  document.addEventListener(
    "submit",
    async (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (!form.classList.contains("vipina-lead-form")) return;
      if (!form.closest(".vipina-lp")) return;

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
        form.getAttribute("data-form-source") || "My Home Vipina LP";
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
