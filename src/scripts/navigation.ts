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
    drawer.getAnimations().map((animation) => animation.finished),
  );
  drawer.close();
}

document.querySelector("#open-menu")?.addEventListener("click", openDrawer);
drawer.addEventListener("cancel", (event) => {
  event.preventDefault();
  void closeDrawer();
});
drawer.addEventListener("click", (event) => {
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
