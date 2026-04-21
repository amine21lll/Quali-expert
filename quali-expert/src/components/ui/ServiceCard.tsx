import { CheckCircle2, ArrowRight } from "lucide-react";

interface ServiceCardProps {
  id: number;
  title: string;
  subtitle: string;
  highlight: string;
  promise: string;
  objective: string;
  content: string[];
  result: string;
  index: number;
}

export default function ServiceCard({
  id,
  title,
  subtitle,
  highlight,
  promise,
  objective,
  content,
  result,
  index,
}: ServiceCardProps) {
  return (
    <div 
      className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden relative"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {/* Number Badge */}
      <div className="absolute top-0 right-0">
        <div className="bg-[#f39200] text-white w-14 h-14 flex items-center justify-center font-bold text-xl rounded-bl-3xl shadow-lg group-hover:scale-110 transition-transform duration-300">
          {id}
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-0">
        {/* Left Section: Info */}
        <div className="lg:col-span-3 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-gray-50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1.5 h-8 bg-[#f39200] rounded-full" />
            <h3 className="text-2xl font-bold text-dark uppercase tracking-tight">
              {title}
            </h3>
          </div>
          
          <p className="text-dark-600 font-medium mb-6 text-sm lg:text-base">
            {subtitle}
          </p>

          <h4 className="text-[#f39200] font-bold text-lg lg:text-xl mb-8 leading-snug">
            &quot;{highlight}&quot;
          </h4>

          <div className="space-y-6">
            <div>
              <div className="text-xs font-bold text-dark uppercase tracking-widest mb-2 opacity-50">
                Promesse :
              </div>
              <p className="text-dark-700 leading-relaxed italic">
                {promise}
              </p>
            </div>

            <div>
              <div className="text-xs font-bold text-dark uppercase tracking-widest mb-2 opacity-50">
                Objectif :
              </div>
              <p className="text-dark-700 leading-relaxed">
                {objective}
              </p>
            </div>
          </div>
        </div>

        {/* Right Section: Content Pack */}
        <div className="lg:col-span-2 p-8 lg:p-12 bg-gray-50/50 flex flex-col justify-between">
          <div>
            <h5 className="text-xs font-bold text-dark uppercase tracking-widest mb-6">
              Contenu du pack :
            </h5>
            <ul className="space-y-4 mb-10">
              {content.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#f39200] flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-dark-700">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mb-10">
              <div className="text-xs font-bold text-[#f39200] uppercase tracking-widest mb-2">
                Résultat :
              </div>
              <p className="font-bold text-dark">
                {result}
              </p>
            </div>
          </div>

          <a href="#contact" className="btn-orange w-full justify-center group-hover:scale-[1.02] transition-transform">
            Demander un diagnostic
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </div>
  );
}
