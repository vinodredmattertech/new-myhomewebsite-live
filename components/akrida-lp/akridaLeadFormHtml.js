import { lpLeadFormHtml } from "@/components/lp/lpLeadFormHtml";

/**
 * Native Akrida LP lead form markup — replaces Sell.do script slots.
 * `formSource` is read by bindAkridaCrmForm on submit.
 */
export function akridaLeadFormHtml(formSource = "My Home Akrida LP") {
  return lpLeadFormHtml({ formSource, prefix: "akrida" });
}
