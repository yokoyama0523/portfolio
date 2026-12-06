type Props = {
  id: string;
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  classes?: { label: string; select: string };
};

export function SelectField({ id, label, options, value, onChange, className, classes }: Props) {
  return (
    <div className={className}>
      <label className={classes?.label ?? "t"} htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        name={id}
        value={value}
        className={classes?.select}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}
