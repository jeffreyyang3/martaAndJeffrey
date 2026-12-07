const date = new Date(import.meta.env.COMMIT_TIME);

export const lastCommit = Number.isNaN(date.getTime())
  ? null
  : {
      datetime: date.toISOString(),
      label: new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Los_Angeles",
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "short",
      }).format(date),
    };
