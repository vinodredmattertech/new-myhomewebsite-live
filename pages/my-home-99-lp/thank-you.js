import fs from "fs";
import path from "path";
import { useCallback } from "react";
import MyHome99Shell from "../../components/myhome99-lp/MyHome99Shell";
import { bindMyHome99CrmForm } from "../../components/myhome99-lp/bindCrmForm";
import { startPendingBrochureDownload } from "@/lib/brochureDownload";
import { captureUtm } from "@/lib/utm";

const TITLE = "Thank You | My Home 99 | 4 BHK Ultra Luxury Apartments in Kokapet";
const STYLES = [
  "/my-home-99-lp/assets/js/bootstrap.min.css",
  "/my-home-99-lp/assets/css/style.css",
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

export default function MyHome99ThankYou({ html }) {
  const onReady = useCallback(() => {
    captureUtm();
    bindMyHome99CrmForm();
    startPendingBrochureDownload();
    loadScript("/my-home-99-lp/assets/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <MyHome99Shell
      title={TITLE}
      canonical="/my-home-99-lp/thank-you"
      styles={STYLES}
      html={html}
      onReady={onReady}
    />
  );
}

MyHome99ThankYou.getLayout = (page) => page;
MyHome99ThankYou.formPage = true;
MyHome99ThankYou.ownFloatingActions = true;
MyHome99ThankYou.preventChatAutoLaunch = true;

export async function getStaticProps() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "content/myhome99-lp/thank-you.html"),
    "utf8"
  );
  return { props: { html } };
}
