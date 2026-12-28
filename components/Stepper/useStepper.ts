import { useEffect, useRef, useState } from "react";
import { clampValue, cleanText, formatValue, parseValue, StepperRules } from "./stepper.service";

export type StepSign = -1 | 1;

const REPEAT_INTERVAL = 120;

interface StepperOptions {
  value: number;
  onChange: (value: number) => void;
  rules: StepperRules;
}

export function useStepper({ value, onChange, rules }: StepperOptions) {
  /** Texte en cours de frappe, gardé tel quel. `null` hors saisie. */
  const [draft, setDraft] = useState<string | null>(null);
  const valueBeforeTyping = useRef(value);
  const repeatTimer = useRef<ReturnType<typeof setInterval>>(undefined);

  // Le défilement tourne entre deux rendus : il lit la dernière valeur et le dernier onChange ici.
  const latest = useRef({ value, onChange });
  useEffect(() => {
    latest.current = { value, onChange };
  });

  function update(next: number) {
    if (next === latest.current.value) return;
    latest.current.value = next;
    latest.current.onChange(next);
  }

  function stopRepeat() {
    clearInterval(repeatTimer.current);
  }

  useEffect(() => stopRepeat, []);

  function move(sign: StepSign) {
    setDraft(null);
    update(clampValue(latest.current.value + sign * rules.step, rules));
    valueBeforeTyping.current = latest.current.value;
  }

  return {
    text: draft ?? formatValue(value, rules.kind),
    move,
    stopRepeat,

    startRepeat(sign: StepSign) {
      stopRepeat();
      move(sign);
      repeatTimer.current = setInterval(() => move(sign), REPEAT_INTERVAL);
    },

    startTyping() {
      valueBeforeTyping.current = latest.current.value;
    },

    /** Vide ou illisible, la valeur revient à celle d'avant la saisie. */
    type(text: string) {
      const cleaned = cleanText(text, rules.kind);
      setDraft(cleaned);
      update(parseValue(cleaned, rules) ?? valueBeforeTyping.current);
    },

    endTyping() {
      setDraft(null);
    },
  };
}
