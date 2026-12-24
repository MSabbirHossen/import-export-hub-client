import { useCallback } from "react";
import { useSearchParams } from "react-router";

// Keeps the page number in the address, so Back and shared links work.
export function usePageParam() {
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Number.parseInt(params.get("page"), 10) || 1);

  const setPage = useCallback(
    (next) => {
      setParams((previous) => {
        const updated = new URLSearchParams(previous);
        if (next > 1) updated.set("page", String(next));
        else updated.delete("page");
        return updated;
      });
      window.scrollTo({ top: 0 });
    },
    [setParams],
  );

  return [page, setPage];
}
