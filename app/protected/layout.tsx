import { ProtectedNav } from "@/components/protected-nav";
import { LogoutButton } from "@/components/logout-button";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col lg:flex-row">
        <aside className="border-b bg-slate-950 px-4 py-4 text-white lg:w-64 lg:border-b-0 lg:border-r lg:border-slate-800 lg:px-5 lg:py-6">
          <div className="flex items-center justify-between gap-4 lg:block">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-amber-400 text-sm font-black text-slate-950">
                TX
              </span>
              <div>
                <p className="font-bold leading-tight">TXIRBIL</p>
                <p className="text-xs text-slate-400">Planta 4.0</p>
              </div>
            </div>
            <div className="lg:hidden">
              <LogoutButton />
            </div>
          </div>

          <ProtectedNav />

          <div className="mt-auto hidden border-t border-slate-800 pt-5 lg:block">
            <p className="mb-3 truncate text-xs text-slate-400">
              {String(data.claims.email ?? "")}
            </p>
            <LogoutButton />
          </div>
        </aside>

        <section className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          {children}
        </section>
      </div>
    </main>
  );
}
