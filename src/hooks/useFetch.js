import { useCallback, useEffect, useState } from "react";

// Loads data and ignores answers that arrive after a newer request started.
// `load` must be stable: wrap it in useCallback or define it outside the component.
export function useFetch(load) {
  const [state, setState] = useState({ loading: true });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    setState((previous) => ({ ...previous, loading: true, error: null }));

    load().then(
      (body) =>
        current &&
        setState({ loading: false, data: body.data, pagination: body.pagination }),
      (error) => current && setState({ loading: false, error }),
    );

    return () => {
      current = false;
    };
  }, [load, attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);
  const setData = useCallback(
    (update) => setState((s) => ({ ...s, data: update(s.data) })),
    [],
  );

  return { ...state, reload, setData };
}
