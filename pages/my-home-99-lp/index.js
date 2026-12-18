import fs from "fs";
import path from "path";
import { useCallback } from "react";
import MyHome99Shell from "../../components/myhome99-lp/MyHome99Shell";
import LpMobileCtaBar from "@/components/lp/LpMobileCtaBar";
import { bindMyHome99CrmForm } from "../../components/myhome99-lp/bindCrmForm";
import { mountLpProjectStatus } from "@/components/lp/mountLpProjectStatus";
import { extractProgressImages } from "@/lib/projectProgress";
import { getProjectProgressBySlug } from "@/lib/strapi";
import { captureUtm } from "@/lib/utm";

const PROJECT_SLUG = "my-home-99";
const TITLE = "4 BHK Ultra Luxury Apartments in Hyderabad | My Home 99 kokapet";
const STYLES = [
  "/my-home-99-lp/assets/js/bootstrap.min.css",
  "/my-home-99-lp/assets/css/style.css",
  "/my-home-99-lp/assets/js/owl.carousel.min.css",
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

export default function MyHome99Landing({ html, progress }) {
  const onReady = useCallback(() => {
    captureUtm();
    bindMyHome99CrmForm();
    mountLpProjectStatus(document, progress);

    let cancelled = false;
    (async () => {
      await loadScript("/my-home-99-lp/assets/js/jquery.min.js");
      if (cancelled) return;
      await loadScript("/my-home-99-lp/assets/js/bootstrap.bundle.min.js");
      if (cancelled) return;
      await loadScript("/my-home-99-lp/assets/js/owl.carousel.min.js");
      if (cancelled) return;
      await loadScript("/my-home-99-lp/assets/js/fslightbox.js");
      if (cancelled) return;
      try {
        if (typeof window.refreshFsLightbox === "function") {
          window.refreshFsLightbox();
        }
      } catch (err) {
        console.error("my-home-99-lp lightbox refresh failed", err);
      }
      await loadScript("/my-home-99-lp/assets/js/page.js", true);
      if (!cancelled) {
        bindMyHome99CrmForm();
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
      <MyHome99Shell
        title={TITLE}
        canonical="/my-home-99-lp"
        styles={STYLES}
        html={html}
        onReady={onReady}
      />
      <LpMobileCtaBar projectSlug="my-home-99" projectName="My Home 99" thankYouPath="/my-home-99-lp/thank-you" />
    </>
  );
}

MyHome99Landing.getLayout = (page) => page;
MyHome99Landing.formPage = true;
MyHome99Landing.ownFloatingActions = true;
MyHome99Landing.preventChatAutoLaunch = true;

export async function getStaticProps() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "content/myhome99-lp/index.html"),
    "utf8"
  );
  const project = await getProjectProgressBySlug(PROJECT_SLUG);
  const progress = extractProgressImages(project || {});
  return {
    props: { html, progress },
    revalidate: 60,
  };
}
