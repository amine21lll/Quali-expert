import { Search, Layout, Rocket, LineChart } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Diagnostic",
    subtitle: "Comprendre avant d'agir",
    description:
      "Analyse complète de votre organisation : processus existants, gaps par rapport aux référentiels ISO, culture qualité, points forts et axes d'amélioration prioritaires.",
    duration: "1-2 semaines",
  },
  {
    number: "02",
    icon: Layout,
    title: "Structuration",
    subtitle: "Concevoir le bon système",
    description:
      "Co-construction de votre système de management adapté à votre réalité terrain. Cartographie des processus, rédaction documentaire, définition des indicateurs.",
    duration: "3-6 semaines",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Mise en place",
    subtitle: "Déployer avec les équipes",
    description:
      "Déploiement opérationnel du système avec vos équipes. Formations, pilotes sur des processus clés, ajustements terrain, préparation à l'audit de certification.",
    duration: "4-8 semaines",
  },
  {
    number: "04",
    icon: LineChart,
    title: "Suivi",
    subtitle: "Ancrer et améliorer",
    description:
      "Accompagnement post-déploiement pour ancrer les pratiques. Revues de direction, audits internes, plans d'amélioration continue et montée en compétences.",
    duration: "Continu",
  },
];

export default function MethodologySection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-tag">Notre Méthode</span>
          <h2 className="section-title mb-5">
            Une approche en{" "}
            <span className="text-green-500">4 étapes</span>
          </h2>
          <p className="text-dark-600 text-lg leading-relaxed">
            Méthode éprouvée pour structurer votre organisation et obtenir votre certification dans les meilleurs délais.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-200 to-transparent" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative group">
                  {/* Step indicator */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative z-10 w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/30 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={20} className="text-white" />
                    </div>
                    <span className="text-4xl font-black text-gray-100 group-hover:text-green-100 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  <div className="mb-1">
                    <span className="text-xs text-green-600 font-semibold uppercase tracking-wider">
                      {step.subtitle}
                    </span>
                  </div>
                  <h3 className="font-bold text-dark text-xl mb-3">
                    {step.title}
                  </h3>
                  <p className="text-dark-600 text-sm leading-relaxed mb-4">
                    {step.description}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-dark bg-gray-100 px-3 py-1.5 rounded-full">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    {step.duration}
                  </div>

                  {/* Arrow connector (desktop) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-6 -right-4 z-10 text-green-300">
                      →
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-16 bg-green-50 border border-green-100 rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0">
            <Search size={20} className="text-white" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-dark text-lg mb-1">
              Tout commence par un diagnostic gratuit
            </h4>
            <p className="text-dark-600 text-sm">
              30 minutes pour comprendre votre situation, identifier vos priorités et définir la feuille de route adaptée à votre organisation.
            </p>
          </div>
          <a href="#contact" className="btn-primary whitespace-nowrap text-sm flex-shrink-0">
            Réserver mon diagnostic
          </a>
        </div>
      </div>
    </section>
  );
}
