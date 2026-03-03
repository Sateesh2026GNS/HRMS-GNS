export default function Badge({ status }) {
  const map = {
    Active: "bg", active: "bg",
    Inactive: "br", inactive: "br",
    "On Leave": "by",
    Approved: "bg", approved: "bg",
    Pending: "by", pending: "by",
    Rejected: "br", rejected: "br",
    Open: "bb", Closed: "bgr",
    Processed: "bb", Paid: "bg",
    hired: "bg", applied: "bb", screening: "by", interview: "bb", offered: "bp2",
  };
  const display = typeof status === "string" ? status.charAt(0).toUpperCase() + status.slice(1) : status;
  return <span className={`badge ${map[status] || "bgr"}`}>{display}</span>;
}
