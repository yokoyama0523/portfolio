import { pickPrefecture, prefectures } from "../content/prefectures";
import {
  control,
  error as errorClass,
  label as labelClass,
  required as requiredClass,
} from "../ui";

type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: string;
  error?: string;
  invalid?: boolean;
};

export function PrefectureField({
  id,
  label,
  value,
  onChange,
  required,
  error,
  invalid = false,
}: Props) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
        {required && <em className={requiredClass}>{required}</em>}
      </label>
      <select
        id={id}
        name={id}
        required
        aria-invalid={invalid}
        className={`${control} peer`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{pickPrefecture}</option>
        {prefectures.map((pref) => (
          <option key={pref}>{pref}</option>
        ))}
      </select>
      {error && <div className={errorClass}>{error}</div>}
    </div>
  );
}
