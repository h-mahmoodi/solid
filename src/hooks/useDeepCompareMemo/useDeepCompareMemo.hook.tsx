import { useRef } from "react";
import { isEqual } from "lodash";

export function useDeepCompareMemo<T>(value: T): T {
  const ref = useRef<T>(value);

  if (!isEqual(ref.current, value)) {
    ref.current = value;
  }

  return ref.current;
}
