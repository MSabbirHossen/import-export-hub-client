import { FcGoogle } from "react-icons/fc";

export default function GoogleButton({ onClick, disabled }) {
  return (
    <>
      <div className="my-6 flex items-center gap-4 text-sm text-muted">
        <span className="h-px flex-1 bg-line" />
        or
        <span className="h-px flex-1 bg-line" />
      </div>
      <button type="button" className="btn btn-quiet w-full" onClick={onClick} disabled={disabled}>
        <FcGoogle size={20} aria-hidden="true" />
        Continue with Google
      </button>
    </>
  );
}
