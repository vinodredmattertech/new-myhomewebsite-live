import fs from "fs";
import path from "path";
import { useCallback } from "react";
import AkridaShell from "../../components/akrida-lp/AkridaShell";
import LpMobileCtaBar from "@/components/lp/LpMobileCtaBar";
import { bindAkridaCrmForm } from "../../components/akrida-lp/bindCrmForm";
import { mountLpProjectStatus } from "@/components/lp/mountLpProjectStatus";
import { extractProgressImages } from "@/lib/projectProgress";
import { getProjectProgressBySlug } from "@/lib/strapi";
import { captureUtm } from "@/lib/utm";

const PROJECT_SLUG = "my-home-akrida";
const TITLE = "2 BHK and 3 BHK flats for sale in Hyderabad Gopanpally | My Home Akrida";
const STYLES = [
  "/my-home-akrida/assets/css/bootstrap.min.css",
  "/my-home-akrida/assets/css/mdb.min.css",
  "/my-home-akrida/assets/js/lightgallery.css",
  "/my-home-akrida/assets/style.css",
  "/my-home-akrida/assets/css/inner-page.css",
  "/my-home-akrida/assets/css/slick.css",
  "/my-home-akrida/assets/css/owl.carousel.min.css",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",
];

function loadScript(src, force) {
  return new Promise((resolve) => {
    const existing = document.querySelectorAll('script[src="' + src + '"]');
    if (existing.length && !force) {
      resolve();
      return;
    }
    existing.forEach(function (node) {
      node.remove();
    });
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => resolve();
    document.body.appendChild(script);
  });
}

export default function MyHomeAkridaLanding({ html, progress }) {
  const onReady = useCallback(() => {
    captureUtm();
    bindAkridaCrmForm();
    mountLpProjectStatus(document, progress);

    let cancelled = false;
    (async () => {
      await loadScript("/my-home-akrida/assets/js/jquery.min.js");
      if (cancelled) return;
      await loadScript("/my-home-akrida/assets/js/bootstrap.bundle.min.js");
      if (cancelled) return;
      await loadScript("/my-home-akrida/assets/js/owl.carousel.min.js");
      if (cancelled) return;
      await loadScript("/my-home-akrida/assets/js/slick.min.js");
      if (cancelled) return;
      await loadScript("/my-home-akrida/assets/js/fslightbox.js");
      if (cancelled) return;
      try {
        if (typeof window.refreshFsLightbox === "function") {
          window.refreshFsLightbox();
        }
      } catch (err) {
        console.error("akrida-lp lightbox refresh failed", err);
      }
      window.__akridaBooted = false;
      await loadScript("/my-home-akrida/assets/js/page.js", true);
      if (!cancelled) {
        bindAkridaCrmForm();
        mountLpProjectStatus(document, progress);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [progress]);

  return (
    <>
      <AkridaShell
        title={TITLE}
        canonical="/my-home-akrida-lp"
        styles={STYLES}
        html={html}
        onReady={onReady}
      />
      <LpMobileCtaBar projectSlug="my-home-akrida" projectName="My Home Akrida" thankYouPath="/my-home-akrida-lp/thank-you" />
    </>
  );
}

MyHomeAkridaLanding.getLayout = (page) => page;
MyHomeAkridaLanding.formPage = true;
MyHomeAkridaLanding.ownFloatingActions = true;
MyHomeAkridaLanding.preventChatAutoLaunch = true;

export async function getStaticProps() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "content/akrida-lp/index.html"),
    "utf8"
  );
  const project = await getProjectProgressBySlug(PROJECT_SLUG);
  const progress = extractProgressImages(project || {});
  return {
    props: { html, progress },
    revalidate: 60,
  };
}
