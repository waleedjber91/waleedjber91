const transitionDuration = 200;
const loader = document.createElement("div");

loader.className = "site-transition-loader";
loader.setAttribute("role", "status");
loader.setAttribute("aria-live", "polite");
loader.setAttribute("aria-hidden", "true");
loader.setAttribute("aria-label", "Loading page");
loader.innerHTML = `
  <div class="site-transition-loader__content">
    <img src="/assets/integro-loader-logo.png?v=3" alt="Integro Systems">
  </div>`;
document.body.append(loader);

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const link = event.target.closest("a[href]");
  if (
    !link
    || event.defaultPrevented
    || event.button !== 0
    || event.metaKey
    || event.ctrlKey
    || event.shiftKey
    || event.altKey
    || link.hasAttribute("download")
    || (link.target && link.target !== "_self")
    || link.origin !== window.location.origin
  ) {
    return;
  }

  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const destinationPath = link.pathname.replace(/\/+$/, "") || "/";
  if (currentPath === destinationPath && window.location.search === link.search) return;

  event.preventDefault();
  loader.classList.add("site-transition-loader--visible");
  loader.setAttribute("aria-hidden", "false");
  window.setTimeout(() => window.location.assign(link.href), transitionDuration);
}, true);
