import { pushToCRM } from "@/lib/crm";
import { submitLead } from "@/lib/strapi";
import { rakaLeadFormHtml } from "@/components/raka-lp/rakaLeadFormHtml";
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

const PROJECT_SLUG = "my-home-raka";
const PROJECT_NAME = "My Home Raka";
const BROCHURE_HREF = "/my-home-raka-lp/assets-avali/Brochure.pdf";
const BROCHURE_NAME = "My Home Raka Brochure.pdf";

function formSourceForSlot(slot) {
  if (slot.closest("#downloadModal")) return "My Home Raka LP Brochure";
  if (slot.closest("#booksitevisitModal")) return "My Home Raka LP Site Visit";
  if (slot.closest("#unlockModal")) return "My Home Raka LP Unlock Price";
  if (slot.closest("#exampleModal")) return "My Home Raka LP Enquire";
  if (
    slot.closest(".raka-banner-form") ||
    slot.closest("#main-banner") ||
    slot.closest("#main-banner-desktop") ||
    slot.closest(".raka-banner-section") ||
    slot.closest(".raka-mobile-banner-form-wrap")
  ) {
    return "My Home Raka LP Banner";
  }
  if (slot.classList.contains("selldo-eager")) return "My Home Raka LP Footer";
  if (slot.closest("footer") || slot.closest(".footer") || slot.closest(".footer-new")) {
    return "My Home Raka LP Footer";
  }
  return "My Home Raka LP";
}

function setStatus(form, message, kind) {
  const note = form.querySelector(".raka-lead-status");
  if (!note) return;
  note.textContent = message || "";
  note.classList.remove("is-error", "is-success");
  if (kind) note.classList.add(kind === "error" ? "is-error" : "is-success");
}

function mountRakaLeadForms() {
  document
    .querySelectorAll(".raka-lp .selldo-slot, .raka-lp .selldo-eager")
    .forEach((slot) => {
      if (slot.getAttribute("data-raka-form") === "1") return;
      if (!slot.closest(".fform") && !slot.closest(".fformm") && !slot.closest(".modal")) {
        return;
      }
      slot.setAttribute("data-raka-form", "1");
      slot.setAttribute("data-loaded", "1");
      slot.innerHTML = rakaLeadFormHtml(formSourceForSlot(slot));
      const form = slot.querySelector(".raka-lead-form");
      if (form) wireLpPhoneInput(form);
    });
}

/**
 * Swap Sell.do script slots for native forms and bind submit → Strapi + CRM.
 */
export function bindRakaCrmForm() {
  if (typeof window === "undefined") return;

  mountRakaLeadForms();

  if (window.__rakaCrmBound) return;
  window.__rakaCrmBound = true;

  document.addEventListener(
    "submit",
    async (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (!form.classList.contains("raka-lead-form")) return;
      if (!form.closest(".raka-lp")) return;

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

      const formSource = form.getAttribute("data-form-source") || "My Home Raka LP";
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
            finishBrochureLead(BROCHURE_HREF, BROCHURE_NAME, "/my-home-raka-lp/thank-you");
            return;
          }
          window.location.assign(thankYouHref("/my-home-raka-lp/thank-you"));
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
