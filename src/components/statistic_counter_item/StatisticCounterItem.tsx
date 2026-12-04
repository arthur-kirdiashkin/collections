import "./statistic_counter_item.css";

interface StatisticCounterItemProps {
  label: string;
  value: number;
}

export default function StatisticCounterItem({
  label,
  value,
}: StatisticCounterItemProps) {
  return (
    <div className="statistic-item">
      <p className="statistic-item__label">{label}</p>
      <p className="statistic-item__value">{value}</p>
    </div>
  );
}
