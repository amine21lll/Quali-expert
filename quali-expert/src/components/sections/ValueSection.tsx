import { ArrowRight } from "lucide-react";

const propositions = [
  {
    number: "01",
    title: "Structure > Chaos",
    description:
      "Les problèmes ne viennent pas des personnes. Ils viennent de l'absence de cadre clair. Nous clarifions les rôles, structurons les processus et rendons les équipes autonomes.",
  },
  {
    number: "02",
    title: "Les systèmes doivent être utilisés",
    description:
      "Un système efficace est un système utilisé. Processus simples, outils sur mesure, standards terrain applicables. Pas de documentation pour la documentation.",
  },
  {
    number: "03",
    title: "Des processus clairs = performance",
    description:
      "Quand tout est urgent, rien n'est structuré. Nous construisons des systèmes ISO qui libèrent le management et redonnent du temps stratégique.",
  },
  {
    number: "04",
    title: "Indicateurs pour décider, pas surveiller",
    description:
      "Des indicateurs utiles, reliés aux décisions, orientés risques, performance et amélioration continue. Pas des tableaux de bord oubliés.",
  },
  {
    number: "05",
    title: "Transmissible & pérenne",
    description:
      "Les organisations évoluent. Le travail, lui, reste. Un système transmissible, stable, qui soutient la croissance sans dépendre de personnes clés.",
  },
  {
    number: "06",
    title: "Accompagnement jusqu'à l'appropriation",
    description:
      "Un système sans appropriation humaine ne vit pas. Accompagnement, formation, suivi : des pratiques ancrées et durables.",
  },
];

export default function ValueSection() {
  return (
    <section id="apropos" className="py-24 bg-dark relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-green-500/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-green-500/5 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-green-400 text-sm font-semibold tracking-widest uppercase mb-3 block">
            Notre philosophie
          </span>
          <h2 className="section-title-white mb-5">
            LA PERFORMANCE COMMENCE{" "}
            <span className="text-green-400">PAR LA STRUCTURE</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Nous intervenons là où se joue réellement la performance : rôles clairs, processus maîtrisés, exigences QSE intégrées au terrain.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {propositions.map((prop) => (
            <div
              key={prop.number}
              className="group border border-white/10 rounded-2xl p-6 hover:border-green-500/30 hover:bg-white/5 transition-all duration-300"
            >
              <div className="text-5xl font-black text-white/5 group-hover:text-green-500/20 transition-colors duration-300 mb-4 leading-none">
                {prop.number}
              </div>
              <h3 className="font-bold text-white text-base mb-3 group-hover:text-green-400 transition-colors duration-300">
                {prop.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors duration-300">
                {prop.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/10 pt-12">
          <div>
            <p className="text-white font-semibold text-xl mb-1">
              Prêt à structurer votre organisation ?
            </p>
            <p className="text-gray-500 text-sm">
              Prenez 30 minutes. Repartez avec un plan d&apos;action concret.
            </p>
          </div>
          <a href="#contact" className="btn-primary whitespace-nowrap">
            Demander un diagnostic
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
