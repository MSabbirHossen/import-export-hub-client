import { useRef, useState } from "react";

// A button that asks first, in a native dialog (focus trap and Escape included).
export default function ConfirmButton({
  children,
  title,
  description,
  confirmLabel,
  onConfirm,
  className = "btn btn-danger",
  ...props
}) {
  const dialog = useRef(null);
  const [busy, setBusy] = useState(false);

  const confirm = async () => {
    setBusy(true);
    try {
      await onConfirm();
    } finally {
      setBusy(false);
      dialog.current?.close();
    }
  };

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => dialog.current.showModal()}
        {...props}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        className="m-auto w-[min(28rem,calc(100vw-2rem))] border border-line bg-surface p-6 text-ink"
      >
        <h2 className="text-xl">{title}</h2>
        <p className="mt-2 text-muted">{description}</p>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            className="btn btn-quiet"
            disabled={busy}
            onClick={() => dialog.current.close()}
          >
            Go back
          </button>
          <button type="button" className="btn btn-danger" disabled={busy} onClick={confirm}>
            {busy ? "Working…" : confirmLabel}
          </button>
        </div>
      </dialog>
    </>
  );
}
