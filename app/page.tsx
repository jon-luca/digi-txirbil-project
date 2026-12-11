import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  Activity,
  ArrowRight,
  Factory,
  Gauge,
  HeartPulse,
  Plane,
  ShieldCheck,
  TrainFront,
  Waves,
  Wind,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  const sectores = [
    { nombre: "Eólico", icono: Wind },
    { nombre: "Ferroviario", icono: TrainFront },
    { nombre: "Aeronáutico", icono: Plane },
    { nombre: "Hidráulico", icono: Waves },
    { nombre: "Sanitario", icono: HeartPulse },
  ];

  const maquinas = [
    ["TC-01", "Torno CNC 2 ejes", "2012", "45", "2 turnos"],
    ["TC-02", "Torno CNC con herramienta motorizada", "2019", "55", "3 turnos"],
    ["TC-03", "Torno CNC de cabezal móvil", "2021", "60", "3 turnos"],
    ["CM-01", "Centro de mecanizado vertical 3 ejes", "2015", "50", "2 turnos"],
    ["CM-02", "Centro de mecanizado vertical 3 ejes", "2020", "55", "3 turnos"],
    ["CM-03", "Centro de mecanizado 5 ejes", "2009", "85", "3 turnos"],
    ["RE-01", "Rectificadora cilíndrica CNC", "2014", "60", "2 turnos"],
    ["FC-01", "Fresadora convencional", "1998", "35", "1 turno"],
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <SiteHeader />

      <section className="relative border-b border-slate-800 bg-slate-950 text-white">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(245,158,11,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,.12)_1px,transparent_1px)] [background-size:48px_48px]" />
        <div className="relative mx-auto grid min-h-[560px] w-full max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.15fr_.85fr] lg:px-8">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
              <Activity className="h-3.5 w-3.5" />
              Mecanizado de precisión desde 1994
            </div>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] sm:text-6xl">
              Precisión en planta.
              <span className="block text-amber-400">Datos para decidir.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              TXIRBIL Planta 4.0 conecta producción, calidad y mantenimiento
              para mejorar cada turno y cada pieza fabricada.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/protected"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-amber-400 px-5 font-semibold text-slate-950 transition hover:bg-amber-300"
              >
                Acceso a planta
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#maquinas"
                className="inline-flex h-12 items-center justify-center rounded-md border border-white/20 px-5 font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
              >
                Conocer la planta
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-2xl border border-amber-400/20" />
            <div className="relative rounded-xl border border-white/10 bg-slate-900/95 p-5 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-400">
                    Estado de planta
                  </p>
                  <p className="mt-1 font-semibold">Resumen operativo</p>
                </div>
                <Gauge className="h-8 w-8 text-amber-400" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10">
                {[
                  ["8", "Máquinas"],
                  ["34", "Personas"],
                  ["3", "Turnos"],
                  ["10", "Clientes"],
                ].map(([valor, etiqueta]) => (
                  <div key={etiqueta} className="bg-slate-900 p-5">
                    <p className="text-2xl font-bold text-amber-400">{valor}</p>
                    <p className="mt-1 text-xs text-slate-400">{etiqueta}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-md bg-emerald-400/10 px-3 py-3 text-sm text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                Calidad certificada según ISO 9001
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 md:grid-cols-[.75fr_1.25fr] md:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
              La empresa
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Fabricamos piezas que otros confían en colocar.
            </h2>
          </div>
          <div className="border-l-2 border-amber-400 pl-5 text-base leading-7 text-muted-foreground sm:pl-8">
            <p>
              TXIRBIL Mecanizados S.L. es un taller familiar de mecanizado por
              subcontratación situado en la margen izquierda de Bizkaia.
            </p>
            <p className="mt-4">
              Trabajamos a plano para clientes exigentes y fabricamos series
              pequeñas y medianas con trazabilidad, precisión y control de calidad.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {sectores.map(({ nombre, icono: Icono }) => (
            <div
              key={nombre}
              className="group rounded-xl border bg-card p-5 transition hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-lg"
            >
              <Icono className="h-7 w-7 text-amber-500 transition group-hover:scale-110" />
              <p className="mt-5 font-semibold">{nombre}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="maquinas" className="border-y bg-muted/40">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                Medios productivos
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Nuestro parque de máquinas
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Factory className="h-4 w-4" />
              8 máquinas · 3 turnos críticos
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="divide-y md:hidden">
              {maquinas.map(([codigo, nombre, año, costeHora, turnos]) => (
                <article key={codigo} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="rounded-md bg-slate-950 px-2 py-1 font-mono text-xs font-bold text-amber-400">
                        {codigo}
                      </span>
                      <h3 className="mt-3 font-semibold">{nombre}</h3>
                    </div>
                    <span className="shrink-0 text-sm font-semibold">
                      {costeHora} €/h
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {año} · {turnos}
                  </p>
                </article>
              ))}
            </div>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="border-b bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Código</th>
                    <th className="px-5 py-4 font-semibold">Máquina</th>
                    <th className="px-5 py-4 font-semibold">Año</th>
                    <th className="px-5 py-4 text-right font-semibold">Coste/h</th>
                    <th className="px-5 py-4 text-right font-semibold">Turnos</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {maquinas.map(([codigo, nombre, año, costeHora, turnos]) => (
                    <tr key={codigo} className="transition hover:bg-muted/50">
                      <td className="px-5 py-4">
                        <span className="rounded-md bg-slate-950 px-2 py-1 font-mono text-xs font-bold text-amber-400">
                          {codigo}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-medium">{nombre}</td>
                      <td className="px-5 py-4 text-muted-foreground">{año}</td>
                      <td className="px-5 py-4 text-right">{costeHora} €/h</td>
                      <td className="px-5 py-4 text-right font-semibold">{turnos}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
