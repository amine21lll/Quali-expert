import { ArrowRight, CheckCircle2 } from "lucide-react";

const stats = [
  { value: "50+", label: "Entreprises certifiées" },
  { value: "5", label: "Normes ISO maîtrisées" },
  { value: "98%", label: "Taux de satisfaction" },
];

export default function HeroSection() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-green-50 rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-green-50 rounded-full blur-3xl opacity-40 -translate-x-1/3 translate-y-1/4" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-[70%] bg-gradient-to-b from-transparent via-green-200 to-transparent opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column */}
          <div>
            <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-4 py-2 rounded-full mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Cabinet de conseil ISO & Qualité au Maroc
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-dark leading-[1.1] tracking-tight mb-6">
              DES SYSTÈMES QUALITÉ{" "}
              <span className="text-green-500">CONÇUS POUR ÊTRE UTILISÉS</span>,
              PAS POUR ÊTRE IGNORÉS.
            </h1>

            <p className="text-lg text-dark-600 leading-relaxed mb-8 max-w-lg">
              Nous structurons vos organisations et améliorons vos performances grâce à des systèmes de management ISO adaptés à votre réalité terrain.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              {["ISO 9001", "ISO 14001", "ISO 45001", "ISO 22000", "ISO 27001"].map((norm) => (
                <span
                  key={norm}
                  className="flex items-center gap-1.5 text-sm font-medium text-dark bg-gray-50 border border-gray-200 px-3.5 py-1.5 rounded-full"
                >
                  <CheckCircle2 size={13} className="text-green-500" />
                  {norm}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="btn-primary text-base">
                Demander un diagnostic
                <ArrowRight size={18} />
              </a>
              <a href="#services" className="btn-outline text-base">
                Nos services
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-14 pt-10 border-t border-gray-100">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-dark">{stat.value}</div>
                  <div className="text-xs text-dark-600 mt-1 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — visual */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative">
              {/* Main card */}
              <div className="bg-dark rounded-3xl p-8 w-[420px] shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <span className="text-gray-500 text-xs ml-2">Diagnostic organisationnel</span>
                </div>

                <div className="space-y-4">
                  {[
                    { label: "Structuration", pct: 92 },
                    { label: "Conformité ISO", pct: 87 },
                    { label: "Performance", pct: 95 },
                    { label: "Satisfaction équipes", pct: 89 },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-gray-300 font-medium">{item.label}</span>
                        <span className="text-green-400 font-semibold">{item.pct}%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full"
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="text-xs text-gray-500 mb-2">Résultat après 6 mois</div>
                  <div className="text-2xl font-bold text-white">
                    Performance <span className="text-green-400">+40%</span>
                  </div>
                </div>
              </div>

              {/* Floating card */}
              <div className="absolute -top-6 -right-8 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 float w-48">
                <div className="text-xs text-gray-500 mb-1">Certification obtenue</div>
                <div className="font-bold text-dark">ISO 9001:2015</div>
                <div className="flex items-center gap-1 mt-2">
                  <CheckCircle2 size={14} className="text-green-500" />
                  <span className="text-xs text-green-600 font-medium">Validée</span>
                </div>
              </div>

              {/* Second floating card */}
              <div className="absolute -bottom-4 -left-8 bg-green-500 rounded-2xl p-4 shadow-xl w-44">
                <div className="text-xs text-white/80 mb-1">Entreprises accompagnées</div>
                <div className="text-3xl font-bold text-white">50+</div>
                <div className="text-xs text-white/70 mt-1">au Maroc & Afrique</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
