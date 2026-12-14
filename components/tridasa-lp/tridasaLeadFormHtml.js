import { lpLeadFormHtml } from "@/components/lp/lpLeadFormHtml";

/**
 * Native My Home Tridasa LP lead form markup — replaces Sell.do script slots.
 * `formSource` is read by bindTridasaCrmForm on submit.
 */
export function tridasaLeadFormHtml(formSource = "My Home Tridasa LP") {
  return lpLeadFormHtml({ formSource, prefix: "tridasa" });
}
