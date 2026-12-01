import { apiInitializer } from "discourse/lib/api";

const RE = /^https:\/\/blazor\.robot\.ba\/ss\/Akcija\/[a-z]+\/\d+/i;

function toast(text, openUrl) {
  document.querySelector(".blazor-link-toast")?.remove();
  const el = document.createElement("div");
  el.className = "blazor-link-toast";
  el.textContent = text + " ";
  if (openUrl) {
    const a = document.createElement("a");
    a.href = openUrl; a.target = "_blank"; a.rel = "noopener";
    a.textContent = "Otvori u Blazoru";
    el.appendChild(a);
  }
  document.body.appendChild(el);
  setTimeout(() => el.remove(), openUrl ? 15000 : 5000);
}

export default apiInitializer("1.0", (api) => {
  document.addEventListener("click", async (e) => {
    if (e.button !== 0 || e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
    const a = e.target.closest?.("a[href]");
    if (!a || !a.closest(".cooked") || !RE.test(a.href)) return;

    e.preventDefault();
    e.stopImmediatePropagation();
    try {
      const res = await fetch(a.href, { method: "POST", mode: "cors", credentials: "include", body: "" });
      const j = await res.json();
      if (j.status === "poslano") {
        toast("Nalog poslan u Blazor – pređite na tab Blazora.");
      } else {
        toast("Blazor nije otvoren u ovom browseru.", j.url || a.href);
      }
    } catch (_) {
      toast("Blazor nije dostupan.", a.href);
    }
  }, true);
});
