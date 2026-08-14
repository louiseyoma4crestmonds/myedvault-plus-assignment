import { FieldModuleProps } from "./FieldModule.types";

export default function FieldModule({
  id,
  type = "text",
  placeholder,
  className,
  value,
  onChange,
  isTextarea = false,
  rows,
  maxLength,
  dataCy,
}: FieldModuleProps & { dataCy?: string }): JSX.Element {
  return (
    <div className="w-full">
      {isTextarea ? (
        <textarea
          id={id}
          data-cy={dataCy}
          placeholder={placeholder}
          className={`${className} w-full`}
          rows={rows}
          maxLength={maxLength}
          value={value}
          onChange={onChange}
        />
      ) : (
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          className={`${className} w-full`}
          value={value}
          onChange={onChange}
          data-cy={dataCy}
        />
      )}
    </div>
  );
}
