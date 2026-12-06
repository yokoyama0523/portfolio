import { pickPrefecture, prefectures } from "../content/prefectures";
import { FormField } from "./form/FormField";
import { ShopSelect } from "./form/ShopSelect";
import { NativeSelectOption } from "./ui/native-select";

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
    <FormField id={id} label={label} required={required} error={error} invalid={invalid}>
      <ShopSelect
        id={id}
        name={id}
        required
        aria-invalid={invalid}
        autoComplete="address-level1"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <NativeSelectOption value="">{pickPrefecture}</NativeSelectOption>
        {prefectures.map((pref) => (
          <NativeSelectOption key={pref}>{pref}</NativeSelectOption>
        ))}
      </ShopSelect>
    </FormField>
  );
}
