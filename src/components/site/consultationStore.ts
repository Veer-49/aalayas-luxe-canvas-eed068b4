import { useEffect, useState } from "react";

type Listener = (open: boolean) => void;
let isOpen = false;
const listeners = new Set<Listener>();

export function openConsultation() {
  isOpen = true;
  listeners.forEach((l) => l(isOpen));
}

export function closeConsultation() {
  isOpen = false;
  listeners.forEach((l) => l(isOpen));
}

export function useConsultationOpen() {
  const [open, setOpen] = useState(isOpen);
  useEffect(() => {
    const l: Listener = (v) => setOpen(v);
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  }, []);
  return open;
}
