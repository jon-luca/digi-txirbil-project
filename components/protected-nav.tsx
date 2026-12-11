"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Factory,
  Gauge,
  PackageCheck,
  ClipboardCheck,
} from "lucide-react";

const enlaces = [
  { href: "/protected", etiqueta: "Panel de control", icono: Gauge, exacta: true },
  { href: "/protected/ordenes", etiqueta: "Órdenes de fabricación", icono: PackageCheck },
  { href: "/protected/planta", etiqueta: "Partes e incidencias", icono: Factory },
  { href: "/protected/calidad", etiqueta: "Calidad", icono: ClipboardCheck },
  { href: "/protected/asistente", etiqueta: "Asistente IA", icono: Bot },
];

export function ProtectedNav() {
  const ruta = usePathname();

  return (
    <nav
      aria-label="Navegación de administración"
      className="mt-5 flex gap-2 overflow-x-auto pb-1 lg:mt-8 lg:flex-col lg:overflow-visible"
    >
      {enlaces.map(({ href, etiqueta, icono: Icono, exacta }) => {
        const activa = exacta ? ruta === href : ruta.startsWith(href);

        return (
          <Link
            key={href}
            href={href}
            aria-current={activa ? "page" : undefined}
            className={
              "flex min-h-11 shrink-0 items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition lg:w-full " +
              (activa
                ? "bg-amber-400 text-slate-950"
                : "text-slate-300 hover:bg-slate-800 hover:text-white")
            }
          >
            <Icono className="h-4 w-4" />
            <span>{etiqueta}</span>
          </Link>
        );
      })}
    </nav>
  );
}
