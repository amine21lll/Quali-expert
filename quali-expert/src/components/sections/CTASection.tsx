import { ArrowRight, Clock, CheckCircle2 } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
        <div className="bg-dark rounded-3xl p-12 md:p-16 relative overflow-hidden">
          {/* Background decorations */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-green-500/10 blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-green-500/10 blur-3xl translate-x-1/2 translate-y-1/2" />
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold px-4 py-2 rounded-full mb-8">
              <Clock size={12} />
              Seulement 30 minutes
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6">
              Prenez 30 minutes pour{" "}
              <span className="text-green-400">améliorer votre organisation</span>
            </h2>

            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Repartez avec une lecture nette de vos priorités et des premières actions concrètes. Sans engagement.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
              {[
                "Diagnostic personnalisé",
                "Sans engagement",
                "Réponse sous 24h",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-gray-400">
                  <CheckCircle2 size={14} className="text-green-500" />
                  {item}
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-primary text-base mx-auto">
              Demander un diagnostic
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
