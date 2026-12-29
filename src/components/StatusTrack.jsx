const STEPS = [
  ["pending", "Requested"],
  ["confirmed", "Confirmed"],
  ["shipped", "Shipped"],
  ["delivered", "Delivered"],
];

export default function StatusTrack({ status }) {
  if (status === "cancelled") {
    return <p className="font-semibold text-danger">Cancelled</p>;
  }
  const reached = STEPS.findIndex(([key]) => key === status);

  return (
    <div>
      <p className="text-sm font-semibold">
        {STEPS[reached]?.[1]}
        <span className="font-normal text-muted">
          {reached < 3 ? `, next: ${STEPS[reached + 1][1].toLowerCase()}` : ""}
        </span>
      </p>
      <div className="mt-2 flex gap-1" aria-hidden="true">
        {STEPS.map(([key], index) => (
          <span
            key={key}
            className={`h-2 flex-1 ${index <= reached ? "bg-brand" : "bg-sunken"}`}
          />
        ))}
      </div>
    </div>
  );
}
