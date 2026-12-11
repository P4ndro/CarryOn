import { useEffect, useState } from "react";

/** True only after the first client render, so persisted (localStorage)
 *  state never causes a server/client hydration mismatch. */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
