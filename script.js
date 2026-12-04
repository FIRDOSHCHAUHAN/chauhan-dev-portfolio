lucide.createIcons();

const MY_WHATSAPP_NUMBER = "916205186896";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("projectForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const type = document.getElementById("projectType").value;
      const details = document.getElementById("projectDetails").value.trim();

      const message = `Hi! I'm *${name}*.\nI need a *${type}*.\n\n*Project Details:*\n${details}`;
      window.open(`https://wa.me/${MY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
    });
  }
});
// Auto-incrementing Websites Counter (+23 per day starting Dec 4, 2026)
document.addEventListener("DOMContentLoaded", () => {
  const counterEl = document.getElementById("liveWebsitesCount");
  if (!counterEl) return;

  const startDate = new Date("2026-12-04T00:00:00");
  const today = new Date();
  const msPerDay = 1000 * 60 * 60 * 24;
  const daysPassed = Math.max(0, Math.floor((today - startDate) / msPerDay));

  const targetCount = 10000 + daysPassed * 23;

  // Smooth count-up animation on page load
  let current = targetCount - 150;
  const step = Math.ceil(150 / 30);

  const timer = setInterval(() => {
    current += step;
    if (current >= targetCount) {
      current = targetCount;
      clearInterval(timer);
    }
    counterEl.textContent = current.toLocaleString("en-IN");
  }, 25);
});
// Floating WhatsApp Quick Chat
const floatingWaBtn = document.getElementById("floatingWhatsappBtn");
if (floatingWaBtn) {
  floatingWaBtn.addEventListener("click", () => {
    const msg = encodeURIComponent("Hi CHAUHAN.DEV! I visited your portfolio and want to discuss a website project.");
    window.open(`https://wa.me/${MY_WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  });
}