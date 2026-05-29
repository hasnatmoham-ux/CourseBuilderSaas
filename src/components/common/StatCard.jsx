export default function StatCard({ label, value, change, tone = 'blue' }) {
  return (
    <div className={`statCard ${tone}`}>
      <span>{label}</span>
      <div className="statValue">{value}</div>
      <small>{change} from last month</small>
    </div>
  );
}
