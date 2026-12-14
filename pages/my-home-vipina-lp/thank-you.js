import fs from "fs";
import path from "path";
import { useCallback } from "react";
import VipinaShell from "../../components/vipina-lp/VipinaShell";
import { bindVipinaCrmForm } from "../../components/vipina-lp/bindCrmForm";
import { startPendingBrochureDownload } from "@/lib/brochureDownload";
import { captureUtm } from "@/lib/utm";

const TITLE = "Thank You | My Home Vipina | Premium Apartments in North Hyderabad";
const STYLES = [
  "/my-home-vipina-lp/assests/js/bootstrap.min.css",
  "/my-home-vipina-lp/assests/style.css",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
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

export default function VipinaThankYou({ html }) {
  const onReady = useCallback(() => {
    captureUtm();
    bindVipinaCrmForm();
    startPendingBrochureDownload();
    loadScript("/my-home-vipina-lp/assests/js/jquery.min.js").then(() =>
      loadScript("/my-home-vipina-lp/assests/js/bootstrap.bundle.min.js")
    );
  }, []);

  return (
    <VipinaShell
      title={TITLE}
      canonical="/my-home-vipina-lp/thank-you"
      styles={STYLES}
      html={html}
      onReady={onReady}
    />
  );
}

VipinaThankYou.getLayout = (page) => page;
VipinaThankYou.formPage = true;
VipinaThankYou.ownFloatingActions = true;
VipinaThankYou.preventChatAutoLaunch = true;

export async function getStaticProps() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "content/vipina-lp/thank-you.html"),
    "utf8"
  );
  return { props: { html } };
}
