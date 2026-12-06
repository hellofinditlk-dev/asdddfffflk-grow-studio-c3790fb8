// Keeps the page's server-delivered HTML so automated renderers (e.g. the
// hosting prerender used for AI bots) never snapshot an empty page while a
// lazy route chunk loads or if rendering fails.
let initialHtml = "";

export function captureInitialHtml(root: HTMLElement) {
  initialHtml = root.innerHTML;
}

export function getInitialHtml() {
  return initialHtml;
}

export function isAutomatedRenderer(nav: Pick<Navigator, "userAgent"> & { webdriver?: boolean } =
  typeof navigator !== "undefined" ? navigator : ({ userAgent: "" } as Navigator)) {
  return Boolean(nav.webdriver) || /HeadlessChrome|bot|crawl|spider|prerender/i.test(nav.userAgent || "");
}
