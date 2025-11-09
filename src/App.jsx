import React from "react";
import logo from "./assets/taglife-logo.png";
import mark from "./assets/taglifeL.png";
import heroPets from "./assets/hero-pets.png"; // 👈 nuevo

export default function App() {
  return (
    <div className="min-h-screen bg-[#f8fbf9] text-slate-800">
      {/* NAVBAR */}
      <header className="sticky top-0 z-10 border-b border-slate-100 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <img
              src={mark}
              alt="TagLife logo"
              className="h-10 w-10 rounded-full"
            />
            <span className="text-lg font-bold tracking-wide text-[#1B4079]">
              TagLife
            </span>
          </div>

          <nav className="hidden gap-6 text-sm font-medium text-[#4D7C8A] md:flex">
            <a href="#como-funciona" className="hover:text-[#1B4079]">
              Cómo funciona
            </a>
            <a href="#beneficios" className="hover:text-[#1B4079]">
              Beneficios
            </a>
            <a href="#faq" className="hover:text-[#1B4079]">
              Preguntas
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-12 md:flex-row md:py-20">
          {/* LADO IZQUIERDO: TEXTO */}
          <div className="w-full max-w-xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#cbdf90]/60 px-3 py-1 text-xs font-semibold text-[#1B4079]">
              <span className="text-base">🐾</span>
              <span>Identificación inteligente para tu mascota</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-tight text-[#1B4079] md:text-5xl">
              La plaquita inteligente
              <br />
              que cuida a tu mejor amigo
            </h1>

            <p className="text-sm leading-relaxed text-slate-600 md:text-base">
              TagLife combina una plaquita con código QR y un perfil digital
              para que, si tu mascota se pierde, quien la encuentre pueda
              contactarte en segundos. Sin baterías, sin apps complicadas.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button className="inline-flex items-center justify-center rounded-full bg-[#1B4079] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#1B4079]/30 transition hover:bg-[#4D7C8A]">
                Quiero una TagLife
              </button>

              <span className="text-xs text-[#4D7C8A] sm:text-sm">
                Versión piloto en Iquique, Chile 🐾
              </span>
            </div>
          </div>

          {/* LADO DERECHO: TARJETA / MOCKUP */}
          <div className="relative w-full max-w-md">
            {/* manchas de color de fondo */}
            <div className="pointer-events-none absolute -top-8 -right-10 h-24 w-24 rounded-3xl bg-[#8FAD88] opacity-40 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-[#cbdf90] opacity-50 blur-2xl" />

            <div className="relative rounded-3xl bg-white/90 p-4 shadow-xl shadow-slate-200">
              {/* imagen sin recorte forzado */}
              <div className="overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src={heroPets}
                  alt="Mascotas con plaquitas TagLife"
                  className="w-full h-auto"
                />
              </div>

              {/* caption con más aire y letra más sutil */}
              <div className="mt-4 space-y-1.5 text-[11px] md:text-xs text-slate-600">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#1B4079]">
                    Una TagLife para cada miembro de la familia
                  </span>
                  <span className="rounded-full bg-[#cbdf90]/60 px-2 py-0.5 text-[10px] font-semibold text-[#1B4079]">
                    Demo
                  </span>
                </div>
                <p className="leading-relaxed">
                  Perros y gatos con sus plaquitas TagLife: cada QR lleva a un
                  perfil único con los datos de contacto del tutor.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CÓMO FUNCIONA */}
        <section
          id="como-funciona"
          className="border-t border-slate-100 bg-white/60"
        >
          <div className="mx-auto max-w-6xl px-4 py-14">
            {/* encabezado con marca */}
            <div className="flex flex-col items-center gap-3">
              <div className="rounded-full bg-[#f8fbf9] p-2 shadow-md shadow-slate-200">
                <img
                  src={mark}
                  alt="TagLife marca"
                  className="h-32 w-32 rounded-full"
                />
              </div>
              <h2 className="text-center text-2xl font-bold text-[#1B4079] md:text-3xl">
                ¿Cómo funciona TagLife?
              </h2>
              <p className="mx-auto max-w-xl text-center text-sm text-slate-600 md:text-base">
                Tres pasos sencillos para mantener a tu peludo siempre
                identificado y aumentar las posibilidades de volver a casa.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl bg-[#f8fbf9] p-5 shadow-sm">
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#cbdf90] text-sm font-bold text-[#1B4079]">
                  1
                </div>
                <h3 className="mb-2 text-sm font-semibold text-[#1B4079] md:text-base">
                  Compras tu plaquita TagLife
                </h3>
                <p className="text-xs text-slate-600 md:text-sm">
                  Eliges el diseño y te entregamos una plaquita con código QR
                  único para tu mascota, lista para usar.
                </p>
              </div>

              <div className="rounded-2xl bg-[#f8fbf9] p-5 shadow-sm">
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#cbdf90] text-sm font-bold text-[#1B4079]">
                  2
                </div>
                <h3 className="mb-2 text-sm font-semibold text-[#1B4079] md:text-base">
                  Registras a tu mascota
                </h3>
                <p className="text-xs text-slate-600 md:text-sm">
                  Escaneas el QR, creas su perfil con foto, datos de contacto y
                  detalles importantes. Todo se puede actualizar cuando quieras.
                </p>
              </div>

              <div className="rounded-2xl bg-[#f8fbf9] p-5 shadow-sm">
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#cbdf90] text-sm font-bold text-[#1B4079]">
                  3
                </div>
                <h3 className="mb-2 text-sm font-semibold text-[#1B4079] md:text-base">
                  Si se pierde, te contactan
                </h3>
                <p className="text-xs text-slate-600 md:text-sm">
                  Quien la encuentre solo escanea el QR, ve el perfil y puede
                  enviarte sus datos de contacto para coordinar el reencuentro.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFICIOS */}
        <section
          id="beneficios"
          className="border-t border-slate-100 bg-[#f8fbf9]"
        >
          <div className="mx-auto max-w-6xl px-4 py-14">
            <h2 className="text-center text-2xl font-bold text-[#1B4079] md:text-3xl">
              Por qué elegir TagLife
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-sm text-slate-600 md:text-base">
              Diseñado para dueños reales de mascotas en Latinoamérica: simple,
              emocional y accesible.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl bg-linear-to-br from-[#8FAD88]/20 to-[#cbdf90]/40 p-5 shadow-sm">
                <h3 className="mb-2 text-sm font-semibold text-[#1B4079] md:text-base">
                  Siempre actualizable
                </h3>
                <p className="text-xs text-slate-700 md:text-sm">
                  Cambias de número, casa o veterinario, y solo actualizas el
                  perfil. La plaquita sigue siendo la misma.
                </p>
              </div>

              <div className="rounded-2xl bg-linear-to-br from-[#8FAD88]/20 to-[#cbdf90]/40 p-5 shadow-sm">
                <h3 className="mb-2 text-sm font-semibold text-[#1B4079] md:text-base">
                  Sin baterías ni dispositivos caros
                </h3>
                <p className="text-xs text-slate-700 md:text-sm">
                  Funciona con cualquier celular con cámara e internet. No
                  tienes que cargar nada ni pagar planes de datos.
                </p>
              </div>

              <div className="rounded-2xl bg-linear-to-br from-[#8FAD88]/20 to-[#cbdf90]/40 p-5 shadow-sm">
                <h3 className="mb-2 text-sm font-semibold text-[#1B4079] md:text-base">
                  Pensado desde Iquique 🐶
                </h3>
                <p className="text-xs text-slate-700 md:text-sm">
                  Proyecto nacido en Chile, con foco en la realidad local: fácil
                  de usar, soporte cercano y precios justos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-slate-100 bg-white/80">
          <div className="mx-auto max-w-4xl px-4 py-14">
            <h2 className="text-center text-2xl font-bold text-[#1B4079] md:text-3xl">
              Preguntas frecuentes
            </h2>

            <div className="mt-8 space-y-5">
              <div className="rounded-2xl bg-[#f8fbf9] p-4">
                <h3 className="text-sm font-semibold text-[#4D7C8A] md:text-base">
                  ¿Necesito instalar una app?
                </h3>
                <p className="mt-1 text-xs text-slate-600 md:text-sm">
                  No. TagLife funciona desde el navegador. Escaneas el código
                  QR y se abre el perfil de la mascota en una página web
                  adaptable a cualquier celular.
                </p>
              </div>

              <div className="rounded-2xl bg-[#f8fbf9] p-4">
                <h3 className="text-sm font-semibold text-[#4D7C8A] md:text-base">
                  ¿Qué pasa con mis datos?
                </h3>
                <p className="mt-1 text-xs text-slate-600 md:text-sm">
                  Tú decides qué información mostrar. Tu teléfono y correo se
                  usan solo para que puedan contactarte si se pierde tu mascota.
                  No vendemos ni compartimos tus datos.
                </p>
              </div>

              <div className="rounded-2xl bg-[#f8fbf9] p-4">
                <h3 className="text-sm font-semibold text-[#4D7C8A] md:text-base">
                  ¿Funciona sin internet?
                </h3>
                <p className="mt-1 text-xs text-slate-600 md:text-sm">
                  Para cargar el perfil se necesita conexión a internet. Sin
                  embargo, estamos explorando opciones complementarias para
                  zonas con poca cobertura.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* CTA FINAL */}
        <section className="border-t border-slate-100 bg-[#1B4079]">
          <div className="mx-auto max-w-6xl px-4 py-10 text-center text-white md:flex md:items-center md:justify-between md:text-left">
            <div className="space-y-2">
              <h2 className="text-xl font-bold md:text-2xl">
                ¿Te gustaría ser de los primeros en tener una TagLife?
              </h2>
              <p className="text-sm text-slate-100/90 md:max-w-xl">
                Estamos lanzando la versión piloto en Iquique. Muy pronto podrás
                registrar a tu mascota y probar las plaquitas inteligentes.
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <button className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1B4079] shadow-md shadow-black/20 transition hover:bg-slate-100">
                Quiero una TagLife
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-4 text-center text-xs text-slate-500 md:flex-row md:justify-between">
          <p>
            TagLife © {new Date().getFullYear()} – Hecho con amor desde Iquique
            🐾
          </p>
          <p className="text-[11px]">
            Proyecto en desarrollo – esta es una versión demo de la plataforma.
          </p>
        </div>
      </footer>
    </div>
  );
}