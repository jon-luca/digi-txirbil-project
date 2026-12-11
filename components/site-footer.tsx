import { ThemeSwitcher } from "@/components/theme-switcher";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t px-5 py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-5 text-center text-xs sm:flex-row sm:text-left">
        <p>TXIRBIL Mecanizados S.L. · Empresa ficticia con fines educativos</p>
        <nav aria-label="Información legal" className="flex flex-wrap items-center justify-center gap-4">
          <Link className="transition hover:text-amber-500" href="/legal/aviso-legal">
            Aviso legal
          </Link>
          <Link className="transition hover:text-amber-500" href="/legal/privacidad">
            Privacidad
          </Link>
          <Link className="transition hover:text-amber-500" href="/legal/cookies">
            Cookies
          </Link>
        </nav>
        <ThemeSwitcher />
      </div>
    </footer>
  );
}
