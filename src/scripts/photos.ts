import { normalizeName } from "../lib/normalize";

const storage = "jeffrey-marta:wedding:photos:v1";
const endpoint =
  "https://coolbucket-122193115172-us-east-2-an.s3.us-east-2.amazonaws.com/";
const types: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  heic: "image/heic",
  heif: "image/heif",
  webp: "image/webp",
  avif: "image/avif",
  mov: "video/quicktime",
  mp4: "video/mp4",
};
type Access = {
  url: string;
  expires: number;
  posts: Record<string, Record<string, string>>;
};
const get = <T extends HTMLElement = HTMLButtonElement>(id: string) =>
  document.getElementById(id) as T;
const form = get<HTMLFormElement>("unlock"),
  pass = get<HTMLInputElement>("pass"),
  input = get<HTMLInputElement>("files");
const send = get("send"),
  choose = get("choose"),
  forget = get("forget"),
  list = get<HTMLUListElement>("queue");
const notice = (text: string) =>
  (get<HTMLElement>("notice").textContent = text);
const unavailable =
  "Uploads are unavailable right now. Please try again later.";
const expired =
  "Upload access has expired. Please check with Jeffrey or Marta.";
let access: Access | undefined;
let timer: number;
let busy = false;

function usable(value?: Access): value is Access {
  return (
    value?.url === endpoint &&
    Number.isFinite(value.expires) &&
    value.expires > Date.now() &&
    Object.values(types).every(
      (type) =>
        value.posts?.[type]?.Policy && value.posts[type]["X-Amz-Signature"],
    )
  );
}
function lock(message = "") {
  clearTimeout(timer);
  access = undefined;
  try {
    localStorage.removeItem(storage);
  } catch {}
  form.hidden = false;
  get<HTMLElement>("uploader").hidden = forget.hidden = true;
  pass.value = "";
  pass.type = "password";
  get("show").textContent = "Show";
  notice(message);
}
function unlock(value: Access) {
  access = value;
  form.hidden = true;
  pass.value = "";
  get<HTMLElement>("uploader").hidden = forget.hidden = false;
  clearTimeout(timer);
  timer = window.setTimeout(() => {
    if (!busy) lock("Please unlock again to continue.");
  }, value.expires - Date.now());
}
function restore() {
  if (busy) return;
  try {
    const raw = localStorage.getItem(storage);
    if (raw) {
      const saved = JSON.parse(raw);
      if (usable(saved)) unlock(saved);
      else lock();
    }
  } catch {
    if (!access) lock();
  }
}
restore();
window.addEventListener("pageshow", (event) => {
  if (event.persisted) location.reload();
});
window.addEventListener("storage", (e) => {
  if ((e.key === storage || e.key === null) && !e.newValue) {
    access = undefined;
    if (!busy) lock();
  }
});
get("show").onclick = () => {
  pass.type = pass.type === "password" ? "text" : "password";
  get("show").textContent = pass.type === "password" ? "Show" : "Hide";
};
forget.onclick = () => {
  jobs = [];
  render();
  lock("Access forgotten on this device.");
  pass.focus();
};
const decode = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
form.onsubmit = async (event) => {
  event.preventDefault();
  if (!window.crypto?.subtle) {
    notice("Please open this page in an updated browser over HTTPS.");
    return;
  }
  get("submit").disabled = pass.disabled = true;
  notice("Checking…");
  try {
    const response = await fetch("/upload-policy.enc.json", {
      cache: "no-store",
    }).catch(() => null);
    if (!response) {
      notice("Check your internet connection and try again.");
      return;
    }
    if (!response.ok) {
      notice(unavailable);
      return;
    }
    const envelope = await response.json();
    if (envelope.version !== 1) throw Error();
    if (envelope.expires <= Date.now()) {
      notice(expired);
      return;
    }
    const salt = decode(envelope.salt),
      iv = decode(envelope.iv),
      data = decode(envelope.data);
    const material = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(pass.value),
      "PBKDF2",
      false,
      ["deriveKey"],
    );
    const key = await crypto.subtle.deriveKey(
      { name: "PBKDF2", salt, iterations: 600000, hash: "SHA-256" },
      material,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"],
    );
    const bytes = await crypto.subtle
      .decrypt({ name: "AES-GCM", iv }, key, data)
      .catch(() => null);
    if (!bytes) {
      notice(
        "Wrong password, check your email or ask a friend for the password from the RSVP!",
      );
      pass.disabled = false;
      pass.focus();
      pass.select();
      return;
    }
    const value = JSON.parse(new TextDecoder().decode(bytes));
    if (!usable(value)) throw Error();
    unlock(value);
    notice("");
    try {
      localStorage.setItem(storage, JSON.stringify(value));
    } catch {
      notice("Access will last only while this page is open.");
    }
    choose.focus();
  } catch {
    notice(unavailable);
  } finally {
    pass.disabled = get("submit").disabled = false;
  }
};

function uuid() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  return Array.from(
    bytes,
    (v, i) =>
      ([4, 6, 8, 10].includes(i) ? "-" : "") + v.toString(16).padStart(2, "0"),
  ).join("");
}
type Job = {
  file: File;
  key: string;
  type: string;
  state: "Ready" | "Sending" | "Uploaded" | "Failed";
  progress: number;
};
let jobs: Job[] = [];
function render() {
  choose.disabled = forget.disabled = busy;
  send.hidden = busy || !jobs.some((j) => j.state === "Ready");
  send.textContent = "Upload selected";
  list.replaceChildren();
  for (const job of jobs) {
    const row = document.createElement("li"),
      label = document.createElement("span"),
      status = document.createElement("small");
    label.textContent = job.file.name;
    status.textContent = job.state;
    row.append(label, status);
    if (job.state === "Sending") {
      const bar = document.createElement("progress");
      bar.max = 100;
      bar.value = job.progress;
      bar.setAttribute("aria-label", job.file.name);
      row.append(bar);
    } else if (!busy && job.state !== "Uploaded") {
      const action = document.createElement("button");
      action.textContent = job.state === "Failed" ? "Retry" : "Remove";
      action.onclick = () => {
        if (job.state === "Failed") void upload([job]);
        else {
          jobs = jobs.filter((j) => j !== job);
          render();
        }
      };
      row.append(action);
    }
    list.append(row);
  }
}
choose.onclick = () => input.click();
input.onchange = () => {
  const errors: string[] = [];
  const name =
    normalizeName(document.documentElement.dataset.selectedName || "").replace(
      / /g,
      "-",
    ) || "guest";
  for (const file of Array.from(input.files || [])) {
    const ext = file.name.match(/\.([a-z0-9]+)$/i)?.[1].toLowerCase() || "";
    const type = types[ext];
    if (
      !Object.prototype.hasOwnProperty.call(types, ext) ||
      !file.size ||
      file.size > 250000000
    ) {
      errors.push(
        file.name +
          " — " +
          (!file.size
            ? "empty file"
            : file.size > 250000000
              ? "over 250 MB"
              : "unsupported format"),
      );
      continue;
    }
    jobs.push({
      file,
      key: "wedding-uploads/" + name + "-" + uuid() + "." + ext,
      type,
      state: "Ready",
      progress: 0,
    });
  }
  input.value = "";
  notice(errors.join(" · "));
  render();
};
function post(job: Job, auth: Access) {
  return new Promise<boolean>((resolve) => {
    const body = new FormData();
    for (const [key, value] of Object.entries(auth.posts[job.type]))
      body.append(key, key === "key" ? job.key : value);
    body.append("file", job.file);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", endpoint);
    xhr.timeout = 30 * 60 * 1000;
    xhr.upload.onprogress = (e) => {
      if (!e.lengthComputable) return;
      job.progress = Math.floor((100 * e.loaded) / e.total);
      const bar = list.children[jobs.indexOf(job)]?.querySelector("progress");
      if (bar) bar.value = job.progress;
    };
    xhr.onloadend = () => resolve(xhr.status >= 200 && xhr.status < 300);
    xhr.send(body);
  });
}
async function upload(pending: Job[]) {
  if (busy) return;
  if (!usable(access)) {
    lock("Please unlock again to continue.");
    return;
  }
  const auth = access;
  busy = true;
  notice("Uploading… Please keep this page open.");
  async function worker() {
    while (pending.length && access === auth && usable(auth)) {
      const job = pending.shift()!;
      job.state = "Sending";
      job.progress = 0;
      render();
      job.state = (await post(job, auth).catch(() => false))
        ? "Uploaded"
        : "Failed";
      render();
    }
  }
  await Promise.all([worker(), worker()]);
  busy = false;
  if (jobs.every((j) => j.state === "Uploaded")) {
    jobs = [];
    notice("Thank you for sharing! Your files have been uploaded.");
    choose.querySelector("span")!.textContent = "Upload more";
  } else if (jobs.some((j) => j.state === "Failed"))
    notice("Some uploads failed. Check your connection and retry.");
  else notice("");
  render();
  if (!access || !usable(auth)) lock("Please unlock again to continue.");
}
send.onclick = () => void upload(jobs.filter((j) => j.state === "Ready"));
