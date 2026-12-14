import fs from "fs";
import path from "path";
import { useCallback } from "react";
import TridasaShell from "../../components/tridasa-lp/TridasaShell";
import { bindTridasaCrmForm } from "../../components/tridasa-lp/bindCrmForm";
import { startPendingBrochureDownload } from "@/lib/brochureDownload";
import { captureUtm } from "@/lib/utm";

const TITLE = "Thank You | My Home Tridasa | 2 and 3 BHK Apartments in Tellapur";
const STYLES = [
  "/my-home-tridasa-lp/assests/js/bootstrap.min.css",
  "/my-home-tridasa-lp/assests/style.css",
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

export default function TridasaThankYou({ html }) {
  const onReady = useCallback(() => {
    captureUtm();
    bindTridasaCrmForm();
    startPendingBrochureDownload();
    loadScript("/my-home-tridasa-lp/assests/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <TridasaShell
      title={TITLE}
      canonical="/my-home-tridasa-lp/thank-you"
      styles={STYLES}
      html={html}
      onReady={onReady}
    />
  );
}

TridasaThankYou.getLayout = (page) => page;
TridasaThankYou.formPage = true;
TridasaThankYou.ownFloatingActions = true;
TridasaThankYou.preventChatAutoLaunch = true;

export async function getStaticProps() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "content/tridasa-lp/thank-you.html"),
    "utf8"
  );
  return { props: { html } };
}
