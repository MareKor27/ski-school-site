// PROTOTYPE ONLY: floating variant switcher for throwaway UI prototypes.
// Never shipped: callers mount it only when import.meta.env.DEV is true.
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import style from "./PrototypeSwitcher.module.scss";

export type PrototypeVariant = { key: string; name: string };

type Props = { variants: PrototypeVariant[]; current: string };

export function PrototypeSwitcher({ variants, current }: Props) {
  const [params, setParams] = useSearchParams();
  const index = Math.max(
    0,
    variants.findIndex((v) => v.key === current)
  );

  const go = (delta: number) => {
    const next = variants[(index + delta + variants.length) % variants.length];
    const p = new URLSearchParams(params);
    p.set("variant", next.key);
    setParams(p, { replace: true });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.isContentEditable)
      )
        return;
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const v = variants[index];
  return (
    <div className={style.bar}>
      <button onClick={() => go(-1)} aria-label="Poprzedni wariant">
        ←
      </button>
      <span>
        <b>{v.key}</b> ({v.name})
      </span>
      <button onClick={() => go(1)} aria-label="Następny wariant">
        →
      </button>
    </div>
  );
}
