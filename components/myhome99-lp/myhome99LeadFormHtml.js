import { lpLeadFormHtml } from "@/components/lp/lpLeadFormHtml";

/**
 * Native My Home 99 LP lead form markup — replaces Sell.do script slots.
 * `formSource` is read by bindMyHome99CrmForm on submit.
 */
export function myhome99LeadFormHtml(formSource = "My Home 99 LP") {
  return lpLeadFormHtml({ formSource, prefix: "mh99" });
}
