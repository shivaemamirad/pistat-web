export default function Field({ label, hint, children }) {
  return (
    <div className="bg-white rounded shadow border p-4">
      <div className="font-semibold">{label}</div>
      {hint ? <div className="text-sm text-gray-600 mt-1">{hint}</div> : null}
      <div className="mt-3">{children}</div>
    </div>
  );
}
