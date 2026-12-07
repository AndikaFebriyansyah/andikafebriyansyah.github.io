import { useCallback, useEffect, useRef, useState } from "react";

const DURATION_MS = 3500;

export function useToast() {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  const timer = useRef<number>(0);

  const say = useCallback((text: string) => {
    clearTimeout(timer.current);
    setMessage(text);
    setVisible(true);
    timer.current = window.setTimeout(() => setVisible(false), DURATION_MS);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return { message, visible, say };
}
