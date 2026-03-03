export default function Field({ label, children }) {
  return (
    <div className="fg">
      <label className="fl">{label}</label>
      {children}
    </div>
  );
}
