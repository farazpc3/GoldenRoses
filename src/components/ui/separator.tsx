import * as React from "react";

import { cn } from "@/lib/utils";

function Label({ children }: { children: React.ReactNode }) {
  return <span className="px-2 text-xs uppercase tracking-wide text-muted-foreground">{children}</span>;
}

export function Separator({ className, label }: { className?: string; label?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="h-px flex-1 bg-border" />
      {label ? <Label>{label}</Label> : null}
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}
