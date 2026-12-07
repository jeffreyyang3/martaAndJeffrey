const drawer = document.querySelector<HTMLDialogElement>("#drawer")!;
document
  .querySelector("#open-menu")
  ?.addEventListener("click", () => drawer.showModal());
document
  .querySelector("#close-menu")
  ?.addEventListener("click", () => drawer.close());
drawer.addEventListener("click", (e) => {
  if (e.target === drawer && e.clientX > drawer.getBoundingClientRect().right)
    drawer.close();
});
