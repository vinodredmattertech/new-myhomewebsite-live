import fs from "fs";
import path from "path";
import { useCallback } from "react";
import TridasaShell from "../../components/tridasa-lp/TridasaShell";
import LpMobileCtaBar from "@/components/lp/LpMobileCtaBar";
import { bindTridasaCrmForm } from "../../components/tridasa-lp/bindCrmForm";
import { mountLpProjectStatus } from "@/components/lp/mountLpProjectStatus";
import { extractProgressImages } from "@/lib/projectProgress";
import { getProjectProgressBySlug } from "@/lib/strapi";
import { captureUtm } from "@/lib/utm";

const PROJECT_SLUG = "my-home-tridasa";
const TITLE =
  "2 BHK Apartments | 3 BHK Flats For Sale in Tellapur | My Home Tridasa";
const STYLES = [
  "/my-home-tridasa-lp/assests/js/bootstrap.min.css",
  "/my-home-tridasa-lp/assests/style.css",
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

export default function TridasaLanding({ html, progress }) {
  const onReady = useCallback(() => {
    captureUtm();
    bindTridasaCrmForm();
    mountLpProjectStatus(document, progress);

    let cancelled = false;
    (async () => {
      await loadScript("/my-home-tridasa-lp/assests/js/jquery.min.js");
      if (cancelled) return;
      await loadScript("/my-home-tridasa-lp/assests/js/bootstrap.bundle.min.js");
      if (cancelled) return;
      await loadScript("/my-home-tridasa-lp/assests/js/fslightbox.js");
      if (cancelled) return;
      try {
        if (typeof window.refreshFsLightbox === "function") {
          window.refreshFsLightbox();
        }
      } catch (err) {
        console.error("my-home-tridasa-lp lightbox refresh failed", err);
      }
      await loadScript("/my-home-tridasa-lp/assests/js/page.js", true);
      if (!cancelled) {
        bindTridasaCrmForm();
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
      <TridasaShell
        title={TITLE}
        canonical="/my-home-tridasa-lp"
        styles={STYLES}
        html={html}
        onReady={onReady}
      />
      <LpMobileCtaBar projectSlug="my-home-tridasa" projectName="My Home Tridasa" thankYouPath="/my-home-tridasa-lp/thank-you" />
    </>
  );
}

TridasaLanding.getLayout = (page) => page;
TridasaLanding.formPage = true;
TridasaLanding.ownFloatingActions = true;
TridasaLanding.preventChatAutoLaunch = true;

export async function getStaticProps() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "content/tridasa-lp/index.html"),
    "utf8"
  );
  const project = await getProjectProgressBySlug(PROJECT_SLUG);
  const progress = extractProgressImages(project || {});
  return {
    props: { html, progress },
    revalidate: 60,
  };
}
