export default function StatusBadge({ status }) {
  if (!status) return null;
  const value = String(status);
  const tone = value.toLowerCase().replace(/[^a-z]+/g, "-");
  return <span className={`badge badge-${tone}`}>{value.replace(/_/g, " ")}</span>;
}
