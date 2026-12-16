self.addEventListener("fetch", (event) => {
  const { request } = event;
  const { origin } = new URL(request.url);
  if (request.mode !== "navigate" || origin !== self.location.origin) return;

  event.respondWith(fetch(request).catch(() => new Response(
    "Life OS is offline. Reconnect and reload this page.",
    {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    },
  )));
});
