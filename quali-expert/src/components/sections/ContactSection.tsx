"use client";

import { useState } from "react";
import { 
  Send, CheckCircle2, AlertCircle, FileEdit, PhoneCall, Monitor, FileCheck, HelpCircle 
} from "lucide-react";

const secteurs = [
  "Industrie",
  "BTP & Construction",
  "Agroalimentaire",
  "Services",
  "Santé",
  "Éducation & Formation",
  "Logistique & Transport",
  "Commerce",
  "IT & Numérique",
  "Autre",
];

const besoins = [
  "Mise en place ISO",
  "Audit interne",
  "Structuration organisationnelle",
  "Amélioration continue",
  "Formation",
  "Mise à niveau",
];

const normes = [
  "ISO 9001", "ISO 14001", "ISO 45001", 
  "ISO 22000", "ISO 27001", "ISO 21001", 
  "ISO 37001", "QSE Intégré"
];

const tailles = [
  "1 - 10 salariés",
  "11 - 50 salariés",
  "51 - 250 salariés",
  "+ de 250 salariés",
];

const urgences = [
  "Immédiat (sous 2 semaines)",
  "Sous 1 mois",
  "Sous 3 à 6 mois",
  "Information uniquement",
];

const steps = [
  {
    icon: FileEdit,
    title: "FORMULAIRE DE QUALIFICATION",
    desc: "(2 MINUTES)",
  },
  {
    icon: PhoneCall,
    title: "APPEL COURT",
    desc: "DE VALIDATION",
  },
  {
    icon: Monitor,
    title: "DIAGNOSTIC STRATÉGIQUE",
    desc: "(30 MIN VISIO)",
  },
  {
    icon: FileCheck,
    title: "PROPOSITION STRUCTURÉE",
    desc: "(PÉRIMÈTRE, MÉTHODE, CALENDRIER)",
  },
];

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactSection() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [selectedBesoins, setSelectedBesoins] = useState<string[]>([]);
  const [selectedNormes, setSelectedNormes] = useState<string[]>([]);

  const toggleItem = (item: string, list: string[], setter: (v: string[]) => void) => {
    setter(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          ...data, 
          besoins: selectedBesoins, 
          normes: selectedNormes,
          decisionnaire: formData.get("decisionnaire") === "on"
        }),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
        setSelectedBesoins([]);
        setSelectedNormes([]);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* 1. Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-dark font-bold tracking-[0.3em] uppercase text-xs mb-4 block opacity-60">
            Contact
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-dark leading-[1.1] mb-8">
            CLARIFIONS VOTRE STRUCTURE EN <br />
            <span className="text-[#f39200]">30 MINUTES.</span>
          </h2>
          <div className="space-y-2 text-dark font-medium opacity-80 italic">
            <p>Vous partagez votre contexte.</p>
            <p>Nous identifions vos fragilités structurelles et vos actions prioritaires.</p>
          </div>
        </div>

        {/* 2. Process Section */}
        <div className="mb-32">
          <h3 className="text-center font-bold text-dark tracking-[0.2em] text-sm mb-12 relative inline-table left-1/2 -translate-x-1/2">
            COMMENT ÇA SE PASSE
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-[#f39200] rounded-full" />
          </h3>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="bg-white p-6 lg:p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center group hover:shadow-lg transition-all duration-300 relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#f39200] text-white w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shadow-md">
                    {idx + 1}
                  </div>
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-[#f39200]" size={32} />
                  </div>
                  <h4 className="text-xs font-black text-dark mb-2 leading-tight uppercase">
                    {step.title}
                  </h4>
                  <p className="text-[10px] font-bold text-dark-600 opacity-60 uppercase">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Form Section */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-center font-bold text-dark tracking-[0.2em] text-sm mb-12 uppercase">
            Formulaire
          </h3>

          <div className="bg-white rounded-[3rem] shadow-2xl shadow-gray-200/50 p-8 lg:p-16 border border-gray-100">
            {status === "success" ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 size={40} className="text-green-500" />
                </div>
                <h3 className="text-3xl font-bold text-dark mb-4">Demande reçue !</h3>
                <p className="text-dark-600 text-lg mb-10 max-w-md mx-auto">
                  Merci de votre confiance. Un expert Quali-Expert analyse votre dossier et vous contactera sous 24 heures ouvrées.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="btn-outline-orange text-sm"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                {/* Identity */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-dark ml-1 uppercase">Nom *</label>
                    <input name="nom" type="text" required placeholder="NOM" className="input-field !bg-gray-50/50 focus:!ring-[#f39200]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-dark ml-1 uppercase">Prénom *</label>
                    <input name="prenom" type="text" required placeholder="PRÉNOM" className="input-field !bg-gray-50/50 focus:!ring-[#f39200]" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-dark ml-1 uppercase">Entreprise *</label>
                  <input name="entreprise" type="text" required placeholder="ENTREPRISE" className="input-field !bg-gray-50/50 focus:!ring-[#f39200]" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-dark ml-1 uppercase">Email *</label>
                  <div className="relative">
                    <input name="email" type="email" required placeholder="Email" className="input-field !bg-gray-50/50 focus:!ring-[#f39200]" />
                  </div>
                  <p className="text-[10px] text-gray-400 ml-1">Pour vous envoyer le récapitulatif</p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-dark ml-1 uppercase">Téléphone *</label>
                  <div className="flex gap-3">
                    <div className="w-16 h-[52px] bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center text-xl">
                      🇲🇦
                    </div>
                    <input name="telephone" type="tel" required placeholder="Téléphone" className="input-field flex-1 !bg-gray-50/50 focus:!ring-[#f39200]" />
                  </div>
                  <p className="text-[10px] text-gray-400 ml-1">Pour fixer le créneau rapidement</p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-dark ml-1 uppercase">Secteur d&apos;activité *</label>
                  <select name="secteur" required className="input-field !bg-gray-50/50 focus:!ring-[#f39200]">
                    <option value="">Sélectionnez votre secteur</option>
                    {secteurs.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Qualification */}
                <div className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-dark ml-1 uppercase">Nature du besoin *</label>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {besoins.map((besoin) => (
                        <label key={besoin} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            className="hidden"
                            checked={selectedBesoins.includes(besoin)}
                            onChange={() => toggleItem(besoin, selectedBesoins, setSelectedBesoins)}
                          />
                          <div className={`w-5 h-5 rounded border-2 transition-all flex items-center justify-center ${
                            selectedBesoins.includes(besoin) ? "bg-[#f39200] border-[#f39200]" : "border-gray-200 group-hover:border-[#f39200]"
                          }`}>
                            {selectedBesoins.includes(besoin) && <CheckCircle2 size={12} className="text-white" />}
                          </div>
                          <span className={`text-sm ${selectedBesoins.includes(besoin) ? "text-dark font-bold" : "text-dark-600"}`}>
                            {besoin}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 pt-4">
                    <label className="text-xs font-bold text-dark ml-1 uppercase">Norme Concernée *</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {normes.map((norme) => (
                        <label key={norme} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            className="hidden"
                            checked={selectedNormes.includes(norme)}
                            onChange={() => toggleItem(norme, selectedNormes, setSelectedNormes)}
                          />
                          <div className={`w-5 h-5 rounded border-2 transition-all flex items-center justify-center ${
                            selectedNormes.includes(norme) ? "bg-[#f39200] border-[#f39200]" : "border-gray-200 group-hover:border-[#f39200]"
                          }`}>
                            {selectedNormes.includes(norme) && <CheckCircle2 size={12} className="text-white" />}
                          </div>
                          <span className={`text-sm ${selectedNormes.includes(norme) ? "text-dark font-bold" : "text-dark-600"}`}>
                            {norme}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 pt-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-dark ml-1 uppercase">Taille de l&apos;entreprise *</label>
                    <select name="taille" required className="input-field !bg-gray-50/50 focus:!ring-[#f39200]">
                      <option value="">Effectif</option>
                      {tailles.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-dark ml-1 uppercase">Urgence *</label>
                    <select name="urgence" required className="input-field !bg-gray-50/50 focus:!ring-[#f39200]">
                      <option value="">Délai souhaité</option>
                      {urgences.map((u) => (
                        <option key={u} value={u}>{u}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-4">
                  <label className="flex items-center gap-4 cursor-pointer group p-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200 hover:border-[#f39200] transition-colors">
                    <input type="checkbox" name="decisionnaire" className="w-5 h-5 accent-[#f39200]" />
                    <div className="space-y-0.5">
                      <span className="text-sm font-bold text-dark block">Niveau de décision *</span>
                      <span className="text-xs text-dark-600 opacity-60 italic">Je suis le décideur final / Co-décideur</span>
                    </div>
                  </label>
                </div>

                <div className="space-y-2 pt-4">
                  <label className="text-xs font-bold text-dark ml-1 uppercase">Message libre</label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Décrivez votre contexte (2-3 lignes suffisent)"
                    className="input-field !bg-gray-50/50 focus:!ring-[#f39200] resize-none"
                  />
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2.5 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
                    <AlertCircle size={16} className="flex-shrink-0" />
                    Une erreur est survenue. Veuillez réessayer ou nous contacter directement.
                  </div>
                )}

                <div className="pt-6 relative">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-orange w-full justify-center text-lg py-5 shadow-xl shadow-orange-500/20"
                  >
                    {status === "loading" ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      "Demander mon diagnostic"
                    )}
                  </button>
                  <p className="text-center text-[10px] font-bold text-dark-600 opacity-40 uppercase tracking-widest mt-6">
                    UN DIAGNOSTIC ORIENTÉ DÉCISION — PAS UN AUDIT COMMERCIAL.
                    <br />
                    <span className="mt-2 block italic text-[9px]">L&apos;objectif n&apos;est pas de vendre à tout prix. Nous évaluons d&apos;abord la pertinence de l&apos;accompagnement.</span>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
