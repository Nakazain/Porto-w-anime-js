type InputProps = {
  text: string;
  value: string;
  type?: string;
  textarea?: boolean;
  onChange: (val: string) => void;
};

const fieldClass =
  "w-full px-4 py-3 text-base bg-neutral-900/50 rounded-lg border border-primary/50 outline-none transition-colors duration-200 hover:border-primary focus:border-accent focus:ring-1 focus:ring-accent user-invalid:border-red-500";

export default function Input({
  text,
  type = "text",
  textarea = false,
  onChange,
}: InputProps) {
  return (
    <label className={`flex flex-col gap-2 ${textarea ? "flex-1" : ""}`}>
      <span className="text-xs font-medium uppercase tracking-wider">
        {text}
      </span>
      {textarea ? (
        <textarea
          required
          className={`${fieldClass} flex-1 min-h-32 lg:min-h-20 resize-none`}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          required
          className={fieldClass}
          type={type}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}
