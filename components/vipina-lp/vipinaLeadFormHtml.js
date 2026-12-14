import { lpLeadFormHtml } from "@/components/lp/lpLeadFormHtml";

/**
 * Native My Home Vipina LP lead form markup — replaces Sell.do script slots.
 * `formSource` is read by bindVipinaCrmForm on submit.
 */
export function vipinaLeadFormHtml(formSource = "My Home Vipina LP") {
  return lpLeadFormHtml({ formSource, prefix: "vipina" });
}
