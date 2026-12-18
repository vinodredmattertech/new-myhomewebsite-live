import fs from "fs";
import path from "path";
import { useCallback } from "react";
import VipinaShell from "../../components/vipina-lp/VipinaShell";
import LpMobileCtaBar from "@/components/lp/LpMobileCtaBar";
import { bindVipinaCrmForm } from "../../components/vipina-lp/bindCrmForm";
import { mountLpProjectStatus } from "@/components/lp/mountLpProjectStatus";
import { extractProgressImages } from "@/lib/projectProgress";
import { getProjectProgressBySlug } from "@/lib/strapi";
import { captureUtm } from "@/lib/utm";

const PROJECT_SLUG = "my-home-vipina";
const TITLE = "My Home Vipina | Premium Apartments in North Hyderabad";
const STYLES = [
  "/my-home-vipina-lp/assests/js/bootstrap.min.css",
  "/my-home-vipina-lp/assests/style.css",
  "/my-home-vipina-lp/assests/js/owl.carousel.min.css",
  "/my-home-vipina-lp/assests/js/slick.css",
  "/my-home-vipina-lp/assests/js/slick-theme.min.css",
  "/my-home-vipina-lp/assests/js/lightgallery.css",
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

export default function VipinaLanding({ html, progress }) {
  const onReady = useCallback(() => {
    captureUtm();
    bindVipinaCrmForm();
    mountLpProjectStatus(document, progress);

    let cancelled = false;
    (async () => {
      await loadScript("/my-home-vipina-lp/assests/js/jquery.min.js");
      if (cancelled) return;
      await loadScript("/my-home-vipina-lp/assests/js/bootstrap.bundle.min.js");
      if (cancelled) return;
      await loadScript("/my-home-vipina-lp/assests/js/owl.carousel.min.js");
      if (cancelled) return;
      await loadScript("/my-home-vipina-lp/assests/js/slick.min.js");
      if (cancelled) return;
      await loadScript("/my-home-vipina-lp/assests/js/lightgallery.js");
      if (cancelled) return;
      await loadScript("/my-home-vipina-lp/assests/js/fslightbox.js");
      if (cancelled) return;
      try {
        if (typeof window.refreshFsLightbox === "function") {
          window.refreshFsLightbox();
        }
      } catch (err) {
        console.error("my-home-vipina-lp lightbox refresh failed", err);
      }
      await loadScript("/my-home-vipina-lp/assests/js/page.js", true);
      if (!cancelled) {
        bindVipinaCrmForm();
        mountLpProjectStatus(document, progress);
        if (typeof window.refreshFsLightbox === "function") {
          window.refreshFsLightbox();
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [progress]);

  return (
    <>
      <VipinaShell
        title={TITLE}
        canonical="/my-home-vipina-lp"
        styles={STYLES}
        html={html}
        onReady={onReady}
      />
      <LpMobileCtaBar projectSlug="my-home-vipina" projectName="My Home Vipina" thankYouPath="/my-home-vipina-lp/thank-you" />
    </>
  );
}

VipinaLanding.getLayout = (page) => page;
VipinaLanding.formPage = true;
VipinaLanding.ownFloatingActions = true;
VipinaLanding.preventChatAutoLaunch = true;

export async function getStaticProps() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "content/vipina-lp/index.html"),
    "utf8"
  );
  const project = await getProjectProgressBySlug(PROJECT_SLUG);
  const progress = extractProgressImages(project || {});
  return {
    props: { html, progress },
    revalidate: 60,
  };
}
