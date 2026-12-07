// Server/edge HTML ships JSON-LD in <head>; React pages then add their own copies.
// Drop the server copy once React adds a block of the same @type, so JS-running
// crawlers (and AI-bot prerender snapshots) see each schema type once.
const SELECTOR = 'script[type="application/ld+json"]';

export function schemaTypes(script: Element): string[] {
  try {
    const data = JSON.parse(script.textContent || "");
    const items = Array.isArray(data) ? data : data?.["@graph"] ?? [data];
    return items.flatMap((i: { "@type"?: string | string[] }) => [].concat((i?.["@type"] ?? []) as never)).map(String);
  } catch {
    return [];
  }
}

export function startInitialSchemaDedupe(doc: Document = document) {
  const initial = new Set<Element>(Array.from(doc.querySelectorAll(SELECTOR)));
  if (!initial.size || typeof MutationObserver === "undefined") return () => {};
  const handle = (added: Element) => {
    if (initial.has(added)) return;
    const types = schemaTypes(added);
    if (!types.length) return;
    initial.forEach((old) => {
      if (!old.isConnected) return initial.delete(old);
      if (schemaTypes(old).some((t) => types.includes(t))) {
        old.remove();
        initial.delete(old);
      }
    });
  };
  const observer = new MutationObserver((records) => {
    records.forEach((r) => r.addedNodes.forEach((n) => {
      if (n instanceof Element) {
        if (n.matches(SELECTOR)) handle(n);
        n.querySelectorAll?.(SELECTOR).forEach(handle);
      }
    }));
    if (!initial.size) observer.disconnect();
  });
  observer.observe(doc.documentElement, { childList: true, subtree: true });
  return () => observer.disconnect();
}
