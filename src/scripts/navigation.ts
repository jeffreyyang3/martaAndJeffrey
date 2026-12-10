const drawer = document.querySelector<HTMLDialogElement>("#drawer")!;

function openDrawer() {
  drawer.showModal();
  // Apply the starting styles before transitioning the newly visible dialog.
  drawer.getBoundingClientRect();
  drawer.classList.add("is-visible");
}

async function closeDrawer() {
  if (!drawer.classList.contains("is-visible")) return;

  drawer.classList.remove("is-visible");
  // Keep the drawer and its backdrop in the top layer until the slide finishes.
  await Promise.allSettled(
    drawer.getAnimations({ subtree: true }).map((animation) => animation.finished),
  );
  drawer.close();
}

document.querySelector("#open-menu")?.addEventListener("click", openDrawer);
drawer.addEventListener("cancel", (event) => {
  event.preventDefault();
  void closeDrawer();
});
drawer.addEventListener("click", (event) => {
  const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
  if (
    link &&
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey &&
    (!link.target || link.target === "_self") &&
    !link.hasAttribute("download") &&
    link.origin === location.origin
  ) {
    event.preventDefault();
    if (drawer.classList.contains("is-visible")) {
      void closeDrawer().then(() => location.assign(link.href));
    }
    return;
  }

  if (event.target !== drawer) return;

  const { left, right, top, bottom } = drawer.getBoundingClientRect();
  if (
    event.clientX < left ||
    event.clientX >= right ||
    event.clientY < top ||
    event.clientY >= bottom
  ) {
    void closeDrawer();
  }
});
