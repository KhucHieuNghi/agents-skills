function revealSetup() {
  const id = window.location.hash.slice(1);
  const target = document.getElementById(id);
  const disclosure = target?.closest(".setup-disclosure");
  if (target && disclosure && !disclosure.open) {
    disclosure.open = true;
    target.scrollIntoView();
  }
}

revealSetup();
window.addEventListener("hashchange", revealSetup);
