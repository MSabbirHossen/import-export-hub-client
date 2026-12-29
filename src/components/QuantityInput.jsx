// `value` is kept as typed text so the field can be cleared while editing.
export const parseQuantity = (value) => {
  const text = String(value).trim();
  return /^\d+$/.test(text) ? Number(text) : NaN;
};

export default function QuantityInput({ value, onChange, max, ...props }) {
  const current = parseQuantity(value) || 0;
  const step = (amount) =>
    onChange(String(Math.min(Math.max(current + amount, 1), max)));

  return (
    <div className="flex">
      <button
        type="button"
        className="btn btn-quiet btn-icon rounded-r-none border-r-0"
        aria-label="One less"
        disabled={current <= 1}
        onClick={() => step(-1)}
      >
        &minus;
      </button>
      <input
        {...props}
        className="input w-24 rounded-none text-center font-semibold"
        inputMode="numeric"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <button
        type="button"
        className="btn btn-quiet btn-icon rounded-l-none border-l-0"
        aria-label="One more"
        disabled={current >= max}
        onClick={() => step(1)}
      >
        +
      </button>
    </div>
  );
}
