import type { ComponentProps } from "react";

type Props = {
  id: string;
  label: string;
  value: string;
  onValue: (value: string) => void;
  error?: string;
  multiline?: boolean;
} & Pick<
  ComponentProps<"input">,
  "name" | "type" | "inputMode" | "autoComplete" | "maxLength" | "placeholder"
>;

export function Field({
  id,
  label,
  onValue,
  error,
  multiline,
  type,
  ...rest
}: Props) {
  const control = {
    ...rest,
    id,
    "aria-required": true,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? id + "-erro" : undefined,
    onChange: (event: { target: { value: string } }) =>
      onValue(event.target.value),
  };
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea {...control} />
      ) : (
        <input type={type} {...control} />
      )}
      {error && (
        <p id={id + "-erro"} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
