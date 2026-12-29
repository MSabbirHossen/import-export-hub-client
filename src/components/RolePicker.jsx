import { ROLE_OPTIONS } from "../utils/roles";

export default function RolePicker({ value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-1.5 font-semibold">What will you do here?</legend>
      <div className="divide-y divide-line border border-line bg-surface">
        {ROLE_OPTIONS.map((option) => (
          <label key={option.value} className="flex items-start gap-3 p-3.5 hover:bg-sunken">
            <input
              type="radio"
              name="role"
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="mt-1 size-4 accent-brand"
            />
            <span>
              <span className="block font-semibold">{option.label}</span>
              <span className="block text-sm text-muted">{option.description}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
