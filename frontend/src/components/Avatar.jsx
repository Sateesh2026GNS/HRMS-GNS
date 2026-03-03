import { DEPT_COLORS } from "../data/mockData";
import { initials } from "../utils/format";

export default function Avatar({ name, dept, size = 30 }) {
  const color = DEPT_COLORS[dept] || "#00d4ff";
  return (
    <div
      className="av"
      style={{ width: size, height: size, background: `${color}22`, color }}
    >
      {initials(name || "??")}
    </div>
  );
}
