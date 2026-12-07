type Entry = { index: number; url: string };
type Activation = {
  from: Entry | null;
  entry: Entry | null;
  navigationType: string;
};
type WeddingNavigationEvent = Event & {
  activation?: Activation;
  viewTransition?: { types?: Set<string>; ready: Promise<void> };
};
for (const name of ["pageswap", "pagereveal"])
  window.addEventListener(name, (event) => {
    const e = event as WeddingNavigationEvent;
    // A rapid redirect can cancel a native transition before its first frame.
    void e.viewTransition?.ready.catch(() => {});
    const a =
      e.activation ??
      (window as Window & { navigation?: { activation?: Activation } })
        .navigation?.activation;
    if (!e.viewTransition?.types || !a?.from || !a.entry) return;
    const depth = (u: string) =>
      new URL(u).pathname.split("/").filter(Boolean).length;
    const delta = depth(a.entry.url) - depth(a.from.url);
    if (delta || a.navigationType === "traverse")
      e.viewTransition.types.add(
        a.navigationType === "traverse"
          ? a.entry.index < a.from.index
            ? "back"
            : "forward"
          : delta < 0
            ? "back"
            : "forward",
      );
  });
