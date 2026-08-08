interface FieldErrorProps {
  message?: string;
}

export default function FieldError({
  message,
}: FieldErrorProps) {
  if (!message) return null;

  return (
    <p
      className="
      mt-2
      text-sm
      text-red-400
      animate-in
      fade-in
      slide-in-from-top-1
      duration-200
      "
    >
      {message}
    </p>
  );
}