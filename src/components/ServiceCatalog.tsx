import React, { useState } from 'react';
import {
  HeartPulse,
  Sprout,
  ShieldCheck,
  ShoppingBag,
  FileText,
  GraduationCap,
  Car,
  Sun,
  Vote,
  Search,
  Mic,
  Sparkles,
  Building2,
  Layers
} from 'lucide-react';
import { GOV_SERVICES } from '../data/siteContent';
import { GovService, SupportedLanguage } from '../types/voice';
import { TRANSLATIONS } from '../data/translations';
import { LOCALIZED_SERVICES } from '../data/localizedContent';

interface ServiceCatalogProps {
  currentLanguage: SupportedLanguage;
  onSelectServiceQuery: (prompt: string) => void;
  onOpenServiceModal: (service: GovService) => void;
  highContrast: boolean;
}

export const ServiceCatalog: React.FC<ServiceCatalogProps> = ({
  currentLanguage,
  onSelectServiceQuery,
  onOpenServiceModal,
  highContrast
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const t = TRANSLATIONS[currentLanguage.code] || TRANSLATIONS.en;

  const categories = [
    { id: 'all', name: t.services.allTab },
    { id: 'rural', name: t.services.ruralTab },
    { id: 'health', name: t.services.healthTab },
    { id: 'welfare', name: t.services.welfareTab },
    { id: 'identity', name: t.services.identityTab },
    { id: 'grievances', name: t.services.grievanceTab },
    { id: 'utilities', name: t.services.utilitiesTab }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'HeartPulse':
        return <HeartPulse className="w-5 h-5 text-rose-400" />;
      case 'Sprout':
        return <Sprout className="w-5 h-5 text-emerald-400" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-sky-400" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-5 h-5 text-amber-400" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-indigo-400" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-cyan-400" />;
      case 'Car':
        return <Car className="w-5 h-5 text-blue-400" />;
      case 'Sun':
        return <Sun className="w-5 h-5 text-yellow-400" />;
      case 'Vote':
        return <Vote className="w-5 h-5 text-purple-400" />;
      default:
        return <Layers className="w-5 h-5 text-sky-400" />;
    }
  };

  const filteredServices = GOV_SERVICES.filter((srv) => {
    const loc = LOCALIZED_SERVICES[srv.id]?.[currentLanguage.code] || LOCALIZED_SERVICES[srv.id]?.en;
    const title = loc?.title || srv.title;
    const desc = loc?.description || srv.description;
    const dept = loc?.department || srv.department;

    const matchesCat =
      selectedCategory === 'all' ||
      srv.category === selectedCategory ||
      (selectedCategory === 'rural' && (srv.category === 'agriculture' || srv.category === 'welfare'));
    const matchesSearch =
      title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dept.toLowerCase().includes(searchTerm.toLowerCase()) ||
      srv.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section
      id="services"
      className={`py-16 md:py-24 ${
        highContrast ? 'bg-black text-white' : 'bg-slate-900 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-3">
              <Building2 className="w-3.5 h-3.5" />
              <span>{t.services.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {t.services.heading}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              {t.services.subheading}
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.services.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* Category Filters Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30'
                  : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/60'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const loc = LOCALIZED_SERVICES[service.id]?.[currentLanguage.code] || LOCALIZED_SERVICES[service.id]?.en;
            const title = loc?.title || service.title;
            const department = loc?.department || service.department;
            const description = loc?.description || service.description;
            const processingTime = loc?.processingTime || service.processingTime;
            const fee = loc?.fee || service.fee;
            const prompt = loc?.samplePrompt || service.samplePrompt;

            const localizedServiceObj: GovService = {
              ...service,
              title,
              department,
              description,
              processingTime,
              fee,
              samplePrompt: prompt,
              eligibility: loc?.eligibility || service.eligibility,
              documents: loc?.documents || service.documents
            };

            return (
              <div
                key={service.id}
                className="rounded-2xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/70 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-sky-500/50 hover:shadow-xl group"
              >
                <div>
                  {/* Header: Icon & Popular Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                      {getIcon(service.iconName)}
                    </div>
                    {service.popular && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Popular
                      </span>
                    )}
                  </div>

                  {/* Title & Department */}
                  <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                    {title}
                  </h3>
                  <p className="text-xs text-sky-400 font-medium mt-1">
                    {department}
                  </p>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-300 mt-3 line-clamp-3 leading-relaxed">
                    {description}
                  </p>

                  {/* Quick details */}
                  <div className="mt-4 pt-3 border-t border-slate-700/50 space-y-1.5 text-xs text-slate-400">
                    <div className="flex items-center justify-between">
                      <span>Processing Time:</span>
                      <span className="text-slate-200 font-medium">{processingTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Official Fee:</span>
                      <span className="text-emerald-400 font-medium">{fee}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 pt-4 border-t border-slate-700/60 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectServiceQuery(prompt)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold shadow-md active:scale-95 transition cursor-pointer"
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>{t.services.askVoice}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenServiceModal(localizedServiceObj)}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-semibold border border-slate-600 transition cursor-pointer"
                  >
                    {t.services.viewDetails}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-16 bg-slate-800/30 rounded-3xl border border-slate-800">
            <Search className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <p className="text-base font-semibold text-slate-300">No public schemes found</p>
            <p className="text-xs text-slate-500 mt-1">Try adjusting your search keywords or category filters</p>
          </div>
        )}
      </div>
    </section>
  );
};
