import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { hasEnvVars } from "@/lib/utils";
import Link from "next/link";
import { Suspense } from "react";

export function SiteHeader() {
  return (
    <nav className="sticky top-0 z-50 flex h-16 w-full justify-center border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="flex w-full max-w-6xl items-center justify-between px-5 text-sm lg:px-8">
        <Link href="/" className="flex items-center gap-3 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-slate-950 text-sm font-black text-amber-400">
            TX
          </span>
          <span>
            TXIRBIL
            <span className="ml-1.5 hidden text-muted-foreground sm:inline">
              Planta 4.0
            </span>
          </span>
        </Link>
        {!hasEnvVars ? (
          <EnvVarWarning />
        ) : (
          <Suspense>
            <AuthButton />
          </Suspense>
        )}
      </div>
    </nav>
  );
}
