for (const button of document.querySelectorAll("[data-copy-prompt]")) {
  const panel = button.closest(".studio-host-prompt");
  const code = panel?.querySelector("code");
  const status = panel?.querySelector(".studio-copy-status");
  if (!code || !status || !navigator.clipboard) continue;

  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      status.textContent = button.dataset.success ?? "";
    } catch {
      status.textContent = button.dataset.failure ?? "";
    }
  });
}
