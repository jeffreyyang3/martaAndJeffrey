import { url } from "../lib/url";

type Entry = { url: string };
type Activation = {
  from: Entry | null;
  entry: Entry | null;
};

const pickerPath = url("/");
const seatingPath = url("/seating/");
function seatingLevel(path: string) {
  if (!path.startsWith(seatingPath)) return 0;
  const route = path.slice(seatingPath.length);
  if (!route) return 1;
  if (route === "tables/") return 2;
  return /^tables\/\d+\/$/.test(route) ? 3 : 0;
}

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
    const fromPath = new URL(a.from.url).pathname;
    const toPath = new URL(a.entry.url).pathname;
    if (fromPath === pickerPath || toPath === pickerPath) {
      e.viewTransition.types.add("guest-picker");
      return;
    }
    const from = seatingLevel(fromPath);
    const to = seatingLevel(toPath);
    if (from && to && from !== to) {
      e.viewTransition.types.add(to > from ? "seating-push" : "seating-pop");
    }
  });
