export const initials = (name) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

export const fmtDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "—";

export const fmtSalary = (value) => `$${(value / 1000).toFixed(0)}K`;

export const fmtMoney = (value) => `$${Number(value).toLocaleString()}`;
