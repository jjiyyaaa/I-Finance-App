import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
};

export function PhoneFrame({ title, children }: Props) {
  return (
    <div className="flex shrink-0 flex-col">
      <p className="mb-2 text-center text-xs font-medium text-slate-500">{title}</p>
      <div className="w-[min(100vw-2rem,360px)] overflow-hidden rounded-[2rem] border border-slate-300/80 bg-canvas shadow-xl">
        <div className="max-h-[780px] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
