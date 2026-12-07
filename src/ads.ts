// Snippets verified against website 6009550 in Adsterra on 2026-12-07.
const ADSTERRA_ORIGIN = "https://bauval.org";
const POPUNDER_SCRIPT = "https://abscloud.org/1/d72f3fddaee2f6ce6a982ca1c467c4db";
const NATIVE_BANNER_SCRIPT = `${ADSTERRA_ORIGIN}/21/1f9d17503219073c8503247d8589db43`;
const NATIVE_BANNER_CONTAINER_ID = "container-1f9d17503219073c8503247d8589db43";
const SOCIAL_BAR_SCRIPT = `${ADSTERRA_ORIGIN}/14/2d87868027239001262173826fa2197e`;
const SMART_LINK = "https://araplhn.org/4/7f5e5731ca40999902193ee46eedbf61";

const PRODUCTION_HOSTS = new Set(["thechoicervoicer.me", "www.thechoicervoicer.me"]);
const DISPLAY_AD_PATHS = new Set(["/", "/games/", "/zh/", "/zh/games/"]);

const BANNERS = [
  { slot: "728x90", key: "1f406d46940a7c58b37d598138ffddd8", width: 728, height: 90 },
  { slot: "468x60", key: "fe1350520f72731b199637f4072e2bc5", width: 468, height: 60 },
  { slot: "320x50", key: "86fd5f8de8c01b63f7f2275b35f715f3", width: 320, height: 50 },
  { slot: "300x250", key: "6ca0eb7cef4d6ffeffb5931635074db2", width: 300, height: 250 },
  { slot: "160x300", key: "2312b4e46c622f1b1d134abf40c6a6c0", width: 160, height: 300 },
  { slot: "160x600", key: "daf294790afe605ba6ae1c824cadfca5", width: 160, height: 600 },
] as const;

function appendAdScript(parent: HTMLElement | HTMLHeadElement, src: string, slot: string, async = false) {
  if (document.querySelector(`script[data-adsterra-slot="${slot}"]`)) return;

  const script = document.createElement("script");
  script.src = src;
  script.async = async;
  script.dataset.cfasync = "false";
  script.dataset.adsterraSlot = slot;
  parent.append(script);
}

function normalizePath(pathname: string) {
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

function bannerMarkup(slot: string, label: string) {
  return `<figure class="ad-showcase__banner" data-adsterra-banner="${slot}" hidden>
    <figcaption class="ad-showcase__label">${label}</figcaption>
  </figure>`;
}

function mountBanners(section: HTMLElement, label: string) {
  const update = () => {
    for (const banner of BANNERS) {
      const container = section.querySelector<HTMLElement>(`[data-adsterra-banner="${banner.slot}"]`);
      if (!container?.parentElement) continue;

      // Start fitting banners immediately; oversized units are never requested on narrow screens.
      container.hidden = banner.width > container.parentElement.clientWidth;
      if (container.hidden || container.querySelector("iframe")) continue;

      container.style.width = `${banner.width}px`;
      const frame = document.createElement("iframe");
      frame.title = `${label} ${banner.slot}`;
      frame.width = String(banner.width);
      frame.height = String(banner.height);
      frame.loading = "eager";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.dataset.adsterraSlot = `banner-${banner.slot}`;
      // Each Adsterra snippet owns its atOptions and document.write context.
      // Separate documents prevent concurrent banners from overwriting one another's options.
      const options = { key: banner.key, format: "iframe", height: banner.height, width: banner.width, params: {} };
      frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden}iframe{display:block;border:0}</style></head><body><script>window.atOptions=${JSON.stringify(options)};</script><script data-cfasync="false" src="${ADSTERRA_ORIGIN}/22/${banner.key}"></script></body></html>`;
      container.append(frame);
    }
  };

  update();
  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(update);
    section.querySelectorAll<HTMLElement>("[data-adsterra-banner-group]").forEach((group) => observer.observe(group));
  } else {
    window.addEventListener("resize", update);
  }
}

function mountDisplayAds() {
  if (document.querySelector("[data-adsterra-display-ads]")) return;

  const isChinese = document.documentElement.lang.toLowerCase().startsWith("zh");
  const adLabel = isChinese ? "广告" : "Advertisement";
  const section = document.createElement("section");
  section.className = "ad-showcase";
  section.dataset.adsterraDisplayAds = "";
  section.setAttribute("aria-label", isChinese ? "赞助广告" : "Sponsored advertising");
  section.innerHTML = `
    <div class="ad-showcase__inner">
      <div class="ad-showcase__heading">
        <div>
          <p class="eyebrow">${isChinese ? "赞助内容" : "Sponsored"}</p>
          <h2>${isChinese ? "合作广告" : "Partner offers"}</h2>
        </div>
        <p>${isChinese ? "广告收入用于支持本站的免费语音游戏与内容维护。" : "Advertising helps keep the browser game and its guides free to use."}</p>
      </div>
      <div class="ad-showcase__banner-strip" data-adsterra-banner-group>
        ${bannerMarkup("728x90", adLabel)}
        ${bannerMarkup("468x60", adLabel)}
        ${bannerMarkup("320x50", adLabel)}
      </div>
      <div class="ad-showcase__grid">
        <div class="ad-showcase__content">
          <div class="ad-showcase__native" data-adsterra-native>
            <p class="ad-showcase__label">${isChinese ? "原生广告" : "Native advertisement"}</p>
            <div id="${NATIVE_BANNER_CONTAINER_ID}"></div>
          </div>
          <div class="ad-showcase__cards" data-adsterra-banner-group>
            ${bannerMarkup("300x250", adLabel)}
            ${bannerMarkup("160x300", adLabel)}
          </div>
        </div>
        <div class="ad-showcase__rail" data-adsterra-banner-group>
          ${bannerMarkup("160x600", adLabel)}
        </div>
      </div>
      <div class="ad-showcase__smart-link">
        <p>${isChinese ? "以下链接将打开第三方广告页面。" : "The following link opens a third-party advertising page."}</p>
        <a href="${SMART_LINK}" target="_blank" rel="sponsored nofollow noopener" data-adsterra-smart-link>
          ${isChinese ? "查看赞助优惠 ↗" : "View sponsor offer ↗"}
        </a>
      </div>
    </div>
  `;

  const footer = document.querySelector(".site-footer");
  if (footer) {
    footer.before(section);
  } else {
    document.body.append(section);
  }

  const nativeContainer = section.querySelector<HTMLElement>("[data-adsterra-native]");
  if (nativeContainer) {
    const script = document.createElement("script");
    script.async = true;
    script.dataset.cfasync = "false";
    script.dataset.adsterraSlot = "native-banner";
    script.src = NATIVE_BANNER_SCRIPT;
    nativeContainer.insertBefore(script, nativeContainer.querySelector(`#${NATIVE_BANNER_CONTAINER_ID}`));
  }

  mountBanners(section, adLabel);
}

export function initializeAds() {
  if (!PRODUCTION_HOSTS.has(window.location.hostname)) return;

  // Advertising starts independently of the separate analytics preference in site.ts.
  appendAdScript(document.head, POPUNDER_SCRIPT, "popunder");

  if (DISPLAY_AD_PATHS.has(normalizePath(window.location.pathname))) {
    mountDisplayAds();
  }

  appendAdScript(document.body, SOCIAL_BAR_SCRIPT, "social-bar");
}
