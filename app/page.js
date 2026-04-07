export default function Home() {
  return (
    <div className="min-h-screen bg-[#f4f4f4] text-slate-800">
      <section className="relative overflow-hidden border-b border-slate-200">
        <div className="absolute inset-0">
          <div className="absolute -left-24 top-40 h-72 w-[55%] rounded-[100%] bg-[#6b7280]" />
          <div className="absolute -left-10 top-48 h-72 w-[65%] rounded-[100%] bg-white" />
          <div className="absolute left-0 bottom-0 h-56 w-full rounded-t-[45%] bg-[#1f2a56]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-8">
                <div className="text-6xl lg:text-7xl font-bold tracking-tight text-[#1f2a56] leading-none">SB</div>
                <div className="mt-2 text-4xl lg:text-5xl font-light text-slate-700 leading-none">Lean</div>
                <div className="text-4xl lg:text-5xl font-semibold text-slate-600 leading-none">Consulting</div>
              </div>

              <h1 className="text-3xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight max-w-2xl">
                Orden operativo y mejora continua para empresas industriales y de servicios técnicos
              </h1>

              <p className="mt-6 text-lg text-slate-700 leading-relaxed max-w-2xl">
                Ayudo a PyMEs industriales a identificar desperdicios, ordenar procesos, mejorar tiempos de respuesta y optimizar la gestión de repuestos y posventa mediante diagnósticos Lean claros, técnicos y accionables.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button className="rounded-2xl bg-[#1f2a56] text-white px-6 py-3 text-sm font-medium shadow-sm hover:opacity-90">
                  Solicitar reunión
                </button>
                <button className="rounded-2xl border border-slate-400 bg-white/90 px-6 py-3 text-sm font-medium text-slate-700 hover:bg-white">
                  Ver servicio
                </button>
              </div>
            </div>

            <div className="relative z-10 lg:justify-self-end w-full max-w-xl">
              <div className="rounded-[28px] border border-slate-300 bg-white/90 p-8 shadow-lg backdrop-blur">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Servicio principal</div>
                <h2 className="mt-3 text-2xl lg:text-3xl font-bold text-slate-900">Diagnóstico Lean de Operaciones y Repuestos</h2>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  Un análisis corto y técnico para detectar cuellos de botella, esperas, reprocesos, faltantes y oportunidades concretas de mejora sin necesidad de inversiones significativas.
                </p>
                <ul className="mt-6 space-y-3 text-slate-700 text-base">
                  <li>• Relevamiento del flujo operativo actual</li>
                  <li>• Identificación de desperdicios y puntos de fricción</li>
                  <li>• Revisión de stock, faltantes y criticidad</li>
                  <li>• Quick wins y KPIs sugeridos</li>
                  <li>• Informe técnico + reunión final</li>
                </ul>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-slate-100 p-4">
                    <div className="text-xs uppercase tracking-wide text-slate-500">Duración</div>
                    <div className="mt-1 text-lg font-semibold text-slate-900">2 a 3 semanas</div>
                  </div>
                  <div className="rounded-2xl bg-slate-100 p-4">
                    <div className="text-xs uppercase tracking-wide text-slate-500">Referencia</div>
                    <div className="mt-1 text-lg font-semibold text-slate-900">USD 550</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">Qué problemas resuelvo</h3>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Demoras, reprocesos, quiebres de stock, desorden operativo, urgencias permanentes y baja visibilidad sobre los indicadores del negocio.
            </p>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">Cómo trabajo</h3>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Con enfoque Lean y mirada industrial: observo, mapeo, priorizo y traduzco los hallazgos en acciones concretas, medibles y aplicables.
            </p>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">Para quién</h3>
            <p className="mt-4 text-slate-600 leading-relaxed">
              PyMEs industriales, talleres, servicios técnicos, concesionarios y empresas con operaciones, mantenimiento, repuestos o posventa.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Sobre mí</h2>
            <p className="mt-5 text-slate-600 leading-relaxed text-lg">
              Soy Sebastián Balassone, Ingeniero Industrial, con experiencia en gestión operativa, repuestos y posventa en entornos industriales. Trabajo con herramientas de Lean Service y mejora de procesos para ayudar a las empresas a ordenar su operación y mejorar resultados sin complejizar su estructura.
            </p>
          </div>
          <div className="rounded-[28px] bg-[#1f2a56] text-white p-8 shadow-sm">
            <div className="text-sm uppercase tracking-[0.2em] text-slate-300">Principios de trabajo</div>
            <ul className="mt-5 space-y-3 text-slate-100 leading-relaxed">
              <li>• Flujo sobre acumulación</li>
              <li>• Medir antes de opinar</li>
              <li>• Estandarizar antes de escalar</li>
              <li>• Mejorar sin sobredimensionar</li>
              <li>• Liberar capital antes de invertir</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute right-[-10%] top-0 h-72 w-[70%] rounded-[100%] bg-[#1f2a56]" />
          <div className="absolute right-[-5%] top-8 h-72 w-[55%] rounded-[100%] bg-white" />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Coordinemos una conversación inicial</h2>
            <p className="mt-4 text-slate-700 leading-relaxed text-lg max-w-2xl">
              Una reunión breve puede ser suficiente para detectar si existe una oportunidad real de mejora en tus procesos operativos, mantenimiento, repuestos o posventa.
            </p>
          </div>
          <div className="rounded-[28px] border border-slate-300 bg-white p-8 shadow-lg justify-self-start md:justify-self-end w-full max-w-md">
            <div className="text-3xl font-bold text-slate-900">Sebastián Balassone</div>
            <div className="mt-3 text-sm text-slate-600">SB Lean Consulting</div>
            <div className="text-sm text-slate-600">Consultor en Lean Service y Optimización Operativa</div>
            <div className="mt-6 space-y-2 text-slate-700">
              <div>Instagram: @sbleanconsulting</div>
              <div>Tel: 341 521 1400</div>
              <div>Email: sbleanconsulting@gmail.com</div>
              <div>Rosario, Santa Fe</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}