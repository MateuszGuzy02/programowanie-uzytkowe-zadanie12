export default function AppActionButton({ label, onClick, disabled }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}