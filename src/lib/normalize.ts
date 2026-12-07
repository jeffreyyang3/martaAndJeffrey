export function normalizeName(value: string) {
  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function matchesName(name: string, query: string) {
  const words = query.split(" ");
  const parts = name.split(" ");
  return (
    words.every((word) => parts.some((part) => part.includes(word))) ||
    name.replaceAll(" ", "").includes(query.replaceAll(" ", ""))
  );
}
