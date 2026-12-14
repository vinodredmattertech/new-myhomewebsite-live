import fs from "fs";
import path from "path";
import { useCallback } from "react";
import AkridaShell from "../../components/akrida-lp/AkridaShell";
import { bindAkridaCrmForm } from "../../components/akrida-lp/bindCrmForm";
import { startPendingBrochureDownload } from "@/lib/brochureDownload";
import { captureUtm } from "@/lib/utm";

const TITLE = "Thank You | My Home Akrida | 2 & 3 BHK Flats in Gopanpally";
const STYLES = [
  "/my-home-akrida/assets/css/bootstrap.min.css",
  "/my-home-akrida/assets/style.css",
  "/my-home-akrida/assets/css/inner-page.css",
];

function loadScript(src) {
  return new Promise((resolve) => {
    const existing = document.querySelector('script[src="' + src + '"]');
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => resolve();
    document.body.appendChild(script);
  });
}

export default function MyHomeAkridaThankYou({ html }) {
  const onReady = useCallback(() => {
    captureUtm();
    bindAkridaCrmForm();
    startPendingBrochureDownload();
    loadScript("/my-home-akrida/assets/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <AkridaShell
      title={TITLE}
      canonical="/my-home-akrida-lp/thank-you"
      styles={STYLES}
      html={html}
      onReady={onReady}
    />
  );
}

MyHomeAkridaThankYou.getLayout = (page) => page;
MyHomeAkridaThankYou.formPage = true;
MyHomeAkridaThankYou.ownFloatingActions = true;
MyHomeAkridaThankYou.preventChatAutoLaunch = true;

export async function getStaticProps() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "content/akrida-lp/thank-you.html"),
    "utf8"
  );
  return { props: { html } };
}
