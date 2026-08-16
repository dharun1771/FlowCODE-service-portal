import React from 'react';
import { Award, Crown, Users, CheckCircle2 } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/siteContent';
import { SupportedLanguage } from '../types/voice';
import { TRANSLATIONS } from '../data/translations';

interface TeamSectionProps {
  currentLanguage: SupportedLanguage;
  highContrast: boolean;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ currentLanguage, highContrast }) => {
  const t = TRANSLATIONS[currentLanguage.code] || TRANSLATIONS.en;

  return (
    <section
      id="team"
      className={`py-16 md:py-24 relative overflow-hidden ${
        highContrast ? 'bg-black text-white' : 'bg-slate-900 text-white'
      }`}
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading & Subtitle */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/25">
            <Users className="w-3.5 h-3.5" />
            <span>{t.team.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            {t.team.heading}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {t.team.subheading}
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {TEAM_MEMBERS.map((member) => {
            const isHead = member.leadershipLevel === 'head';

            return (
              <div
                key={member.registerNumber}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 group shadow-xl ${
                  isHead
                    ? 'bg-gradient-to-b from-amber-950/40 via-slate-900 to-slate-900 border-2 border-amber-500/50 shadow-amber-500/10 lg:scale-105'
                    : 'bg-slate-850/80 border border-slate-700/70 hover:border-slate-600 bg-slate-800/60'
                }`}
              >
                {/* Header ribbon ONLY for Team Lead */}
                {isHead && (
                  <div className="absolute -top-3 right-6 px-3 py-1 rounded-full text-[11px] font-extrabold bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-md flex items-center gap-1">
                    <Crown className="w-3.5 h-3.5 text-slate-950" />
                    <span>{t.team.teamLeadTag}</span>
                  </div>
                )}

                <div>
                  {/* Avatar & Badge Row */}
                  <div className="flex items-center gap-4 mb-5">
                    {/* Professional Initials Avatar Circle */}
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center font-extrabold text-xl shadow-lg transition-transform group-hover:scale-105 ${
                        isHead
                          ? 'bg-gradient-to-tr from-amber-500 to-yellow-400 text-slate-950 font-black ring-4 ring-amber-500/20'
                          : 'bg-gradient-to-tr from-slate-700 to-slate-800 text-sky-300 border border-slate-600'
                      }`}
                    >
                      <span>{member.initials}</span>
                    </div>

                    <div>
                      {/* Name */}
                      <h3 className="text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                        {member.name}
                      </h3>
                      {/* Role Pill */}
                      <div className="mt-1">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            isHead
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                              : 'bg-slate-700/60 text-slate-300 border border-slate-600/60'
                          }`}
                        >
                          {isHead ? <Award className="w-3 h-3 text-amber-400" /> : null}
                          {isHead ? t.team.teamLeadTag : t.team.teamMemberTag}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Register Number Badge */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs mb-4">
                    <span className="text-slate-400 font-medium">{t.team.registerNoLabel}:</span>
                    <span className="font-mono font-bold text-sky-300 bg-sky-950/50 px-2 py-0.5 rounded border border-sky-800/50">
                      {member.registerNumber}
                    </span>
                  </div>

                  {/* Bio */}
                  {member.bio && (
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                      {member.bio}
                    </p>
                  )}
                </div>

                {/* Key Responsibilities */}
                {member.responsibilities && (
                  <div className="pt-3 border-t border-slate-800/80">
                    <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      {t.team.focusAreasLabel}:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {member.responsibilities.map((resp, rIdx) => (
                        <span
                          key={rIdx}
                          className="px-2 py-0.5 rounded text-[11px] bg-slate-800 text-slate-300 border border-slate-700/60 flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-2.5 h-2.5 text-sky-400" />
                          <span>{resp}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
