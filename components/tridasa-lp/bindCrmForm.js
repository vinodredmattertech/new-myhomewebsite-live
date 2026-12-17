import { pushToCRM } from "@/lib/crm";
import { submitLead } from "@/lib/strapi";
import { tridasaLeadFormHtml } from "@/components/tridasa-lp/tridasaLeadFormHtml";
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

const PROJECT_SLUG = "my-home-tridasa";
const PROJECT_NAME = "My Home Tridasa";
const BROCHURE_HREF =
  "/my-home-tridasa-lp/assests/brochure/My-Home-Tridasa-E-Brochure.pdf";
const BROCHURE_NAME = "My Home Tridasa Brochure.pdf";
const THANK_YOU_PATH = "/my-home-tridasa-lp/thank-you";

function formSourceForSlot(slot) {
  if (slot.closest("#downloadModal")) return "My Home Tridasa LP Brochure";
  if (slot.closest("#exampleModal") || slot.closest("#enquireModal")) {
    return "My Home Tridasa LP Enquire";
  }
  if (
    slot.closest(".tridasa-banner-form") ||
    slot.closest(".tridasa-mobile-banner-form-wrap")
  ) {
    return "My Home Tridasa LP Banner";
  }
  if (
    slot.classList.contains("selldo-eager") ||
    slot.classList.contains("selldo-visible")
  ) {
    return "My Home Tridasa LP Footer";
  }
  if (slot.closest("footer") || slot.closest("#contactus")) {
    return "My Home Tridasa LP Footer";
  }
  return "My Home Tridasa LP";
}

function setStatus(form, message, kind) {
  const note = form.querySelector(".tridasa-lead-status");
  if (!note) return;
  note.textContent = message || "";
  note.classList.remove("is-error", "is-success");
  if (kind) note.classList.add(kind === "error" ? "is-error" : "is-success");
}

function mountTridasaLeadForms() {
  document
    .querySelectorAll(".tridasa-lp .selldo-slot, .tridasa-lp .selldo-eager")
    .forEach((slot) => {
      if (
        slot.getAttribute("data-tridasa-form") === "1" &&
        slot.querySelector(".tridasa-lead-form")
      ) {
        return;
      }
      slot.setAttribute("data-tridasa-form", "1");
      slot.setAttribute("data-loaded", "1");
      slot.innerHTML = tridasaLeadFormHtml(formSourceForSlot(slot));
      const form = slot.querySelector(".tridasa-lead-form");
      if (form) wireLpPhoneInput(form);
    });
}

/**
 * Swap Sell.do script slots for native forms and bind submit → Strapi + CRM.
 * Every form submits My Home Tridasa only.
 */
export function bindTridasaCrmForm() {
  if (typeof window === "undefined") return;

  mountTridasaLeadForms();

  if (window.__tridasaCrmBound) return;
  window.__tridasaCrmBound = true;

  document.addEventListener(
    "submit",
    async (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (!form.classList.contains("tridasa-lead-form")) return;
      if (!form.closest(".tridasa-lp")) return;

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
        form.getAttribute("data-form-source") || "My Home Tridasa LP";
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
