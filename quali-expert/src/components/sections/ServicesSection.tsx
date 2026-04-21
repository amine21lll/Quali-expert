import ServiceCard from "@/components/ui/ServiceCard";

const services = [
  {
    id: 1,
    title: "Socle Conformité ISO",
    subtitle: "ISO 9001 / 14001 / 45001",
    highlight: "Construire des bases solides pour votre système de management",
    promise: "Une mise en conformité rapide et structurée sans bureaucratie inutile.",
    objective: "Obtenir votre certification tout en posant les bases d'une organisation robuste.",
    content: [
      "Diagnostic de conformité initial",
      "Définition du périmètre et de la politique",
      "Cartographie des processus simplifiée",
      "Accompagnement à la rédaction documentaire",
      "Animation du premier cycle d'audit",
    ],
    result: "Certification obtenue et socle de management opérationnel.",
  },
  {
    id: 2,
    title: "Entreprise Responsable QSE",
    subtitle: "ISO 9001 / 14001 / 45001",
    highlight: "Intégrer Qualité, Sécurité et Environnement dans un système unique",
    promise: "Transformer vos obligations QSE en levier stratégique.",
    objective: "Passer d'obligations réglementaires dispersées à un système intégré cohérent et crédible.",
    content: [
      "Système de management intégré (SMI)",
      "Maîtrise des risques opérationnels",
      "Standardisation QSE terrain",
      "Programme d'audits internes",
      "Préparation certification ISO",
    ],
    result: "Moins de risques, plus de crédibilité, plus de business.",
  },
  {
    id: 3,
    title: "Performance Opérationnelle",
    subtitle: "Optimisation & pilotage",
    highlight: "Passer d'un système conforme à un système performant",
    promise: "Standardiser et optimiser poste par poste avec des outils ultra personnalisés.",
    objective: "Transformer votre système ISO en véritable outil décisionnel.",
    content: [
      "Standardisation détaillée par fonction",
      "Tableaux de bord décisionnels",
      "Optimisation des flux",
      "Réduction des coûts cachés",
      "Approche risques & performance",
    ],
    result: "Une organisation pilotée, précise et rentable.",
  },
  {
    id: 4,
    title: "Excellence Métier & Référentiels",
    subtitle: "Normes sectorielles",
    highlight: "Aligner votre système aux exigences spécifiques de votre métier",
    promise: "Construire un système parfaitement adapté à votre secteur.",
    objective: "Transformer les exigences réglementaires en avantage concurrentiel.",
    content: [
      "ISO 21001 (Éducation)",
      "ISO 22000 (Agroalimentaire)",
      "ISO 27001 (Sécurité IT)",
      "ISO 37001 (Anti-corruption)",
      "Accompagnement Lean Management",
    ],
    result: "Positionnement premium et crédibilité renforcée.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-gray-50/30">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <span className="text-[#f39200] text-sm font-bold tracking-[0.2em] uppercase mb-4 block">
            Nos Services
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-dark tracking-tight leading-tight mb-8">
            DES SYSTÈMES ISO CONÇUS POUR ÊTRE UTILISÉS. <br className="hidden md:block" /> 
            <span className="text-[#f39200]">PAS POUR ÊTRE ARCHIVÉS.</span>
          </h2>
          <p className="text-dark-600 text-lg lg:text-xl font-medium leading-relaxed">
            Chez <span className="text-dark font-bold">Quali-Expert</span>, nous ne faisons pas du Conseil ISO Classique. 
            <br className="hidden md:block" /> 
            Nous <span className="text-[#f39200] font-bold">structurons des organisations</span>.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-12 lg:space-y-20">
          {services.map((service, index) => (
            <ServiceCard 
              key={service.id} 
              {...service} 
              index={index} 
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 p-10 lg:p-16 bg-dark rounded-[3rem] text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#f39200]/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-500/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          
          <div className="relative z-10">
            <h3 className="section-title-white mb-6">
              Prêt à structurer votre performance ?
            </h3>
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
              Chaque organisation est unique. Obtenez un diagnostic stratégique complet et personnalisé de votre situation.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#contact" className="btn-orange text-lg px-10 py-5">
                Prendre rendez-vous
              </a>
              <a href="tel:+212600000000" className="btn-outline border-white text-white hover:bg-white hover:text-dark text-lg px-10 py-5">
                Contact direct
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
