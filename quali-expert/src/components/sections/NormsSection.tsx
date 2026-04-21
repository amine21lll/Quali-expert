const norms = [
  {
    code: "ISO 9001",
    title: "Management de la Qualité",
    description:
      "La norme de référence mondiale pour les systèmes de management de la qualité. Améliorez la satisfaction client et optimisez vos processus.",
    domains: ["Industrie", "Services", "Construction", "Commerce"],
    color: "from-green-500/10 to-green-500/5",
    badge: "bg-green-100 text-green-700",
  },
  {
    code: "ISO 14001",
    title: "Management Environnemental",
    description:
      "Structurez votre démarche environnementale, réduisez votre impact et valorisez votre engagement RSE auprès de vos parties prenantes.",
    domains: ["Industrie", "BTP", "Chimie", "Logistique"],
    color: "from-teal-500/10 to-teal-500/5",
    badge: "bg-teal-100 text-teal-700",
  },
  {
    code: "ISO 45001",
    title: "Santé & Sécurité au Travail",
    description:
      "Protégez vos collaborateurs avec un système de management SST robuste. Réduisez les risques et garantissez un environnement de travail sûr.",
    domains: ["BTP", "Industrie", "Mines", "Énergie"],
    color: "from-orange-500/10 to-orange-500/5",
    badge: "bg-orange-100 text-orange-700",
  },
  {
    code: "ISO 22000",
    title: "Sécurité des Aliments",
    description:
      "Assurez la sécurité alimentaire tout au long de la chaîne de valeur. Maîtrisez les risques HACCP et répondez aux exigences réglementaires.",
    domains: ["Agroalimentaire", "Restauration", "Distribution"],
    color: "from-yellow-500/10 to-yellow-500/5",
    badge: "bg-yellow-100 text-yellow-700",
  },
  {
    code: "ISO 27001",
    title: "Sécurité de l'Information",
    description:
      "Protégez vos données sensibles et systèmes d'information. Démontrez votre maturité en cybersécurité à vos clients et partenaires.",
    domains: ["IT", "Finance", "Santé", "Services"],
    color: "from-purple-500/10 to-purple-500/5",
    badge: "bg-purple-100 text-purple-700",
  },
];

export default function NormsSection() {
  return (
    <section id="normes" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-tag">Normes ISO</span>
          <h2 className="section-title mb-5">
            5 référentiels, une seule{" "}
            <span className="text-green-500">expertise</span>
          </h2>
          <p className="text-dark-600 text-lg leading-relaxed">
            Nous maîtrisons les normes ISO les plus demandées et vous accompagnons vers la certification dans votre secteur.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {norms.map((norm, index) => (
            <div
              key={norm.code}
              className={`bg-gradient-to-br ${norm.color} border border-gray-200 rounded-2xl p-7 card-hover group bg-white`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <span
                  className={`text-xs font-bold px-3 py-1.5 rounded-full ${norm.badge}`}
                >
                  {norm.code}
                </span>
                <div className="w-8 h-8 rounded-full border-2 border-current opacity-20 group-hover:opacity-40 transition-opacity" />
              </div>

              <h3 className="font-bold text-dark text-lg mb-3">{norm.title}</h3>
              <p className="text-dark-600 text-sm leading-relaxed mb-5">
                {norm.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {norm.domains.map((domain) => (
                  <span
                    key={domain}
                    className="text-xs text-dark-600 bg-white border border-gray-200 px-2.5 py-1 rounded-full"
                  >
                    {domain}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* CTA card */}
          <div className="bg-dark rounded-2xl p-7 flex items-center justify-center card-hover">
            <div className="text-center">
              <div className="text-5xl font-black text-white/10 mb-2">+</div>
              <p className="text-gray-400 text-sm mb-4">Et bien d&apos;autres normes sectorielles</p>
              <a href="#contact" className="btn-primary text-sm">
                Nous contacter
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
