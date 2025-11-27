import { useEffect, useMemo, useState } from "react";

export default function useDebounce<T>({
  value,
  delay = 500,
}: {
  value: T;
  delay?: number;
}) {
  const stringVal = JSON.stringify(value);
  const [debouncedValue, setDebouncedValue] = useState(stringVal);
  const [isDebounce, setIsDebounce] = useState(true);

  useEffect(
    () => {
      
      const handler = setTimeout(() => {
        setIsDebounce(false);
        setDebouncedValue(stringVal);
      }, delay);

      
      
      
      return () => {
        setIsDebounce(true);
        clearTimeout(handler);
      };
    },
    [stringVal, delay], 
  );

  const finalValue = useMemo(
    () => JSON.parse(debouncedValue),
    [debouncedValue],
  );
  return { value: finalValue as T, isDebounce };
}
