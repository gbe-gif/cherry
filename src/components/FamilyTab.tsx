import React from 'react';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-gold font-bold mb-2 flex items-center text-sm md:text-base border-b border-yellow-700/30 pb-2">
        {title}
      </h3>
      <ul className="space-y-1.5 text-[#E5E5E5]/80 text-xs sm:text-sm leading-relaxed ml-2 list-disc pl-3 marker:text-gold/50">
        {children}
      </ul>
    </div>
  );
}

function Li({ children }: { children: React.ReactNode }) {
  return (
    <li>
      <span>{children}</span>
    </li>
  );
}

export function FamilyTab() {
  return (
    <div className="px-5 py-8 pb-12 max-w-2xl mx-auto animate-in fade-in duration-500">
      <header className="mb-8 flex flex-col sm:flex-row justify-between items-start mb-6 gap-3">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#E5E5E5] tracking-tight mb-2">비휴 가문원</h1>
          <p className="text-xs tracking-[0.2em] text-[#E5E5E5]/40 uppercase">Family Members</p>
        </div>
      </header>

      <div className="space-y-6">
        {/* 황보 렬 Card */}
        <div className="bg-gradient-to-br from-yellow-900/20 to-black p-6 sm:p-8 rounded-lg border border-yellow-700/30 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-[0.03] text-6xl font-bold pointer-events-none">貔貅</div>
          
          <div className="relative z-10">
            <header className="flex flex-col sm:flex-row justify-between items-start mb-6 gap-3 border-b border-yellow-700/50 pb-4">
              <div>
                <h2 className="text-2xl font-bold text-[#E5E5E5] mb-1">황보 렬</h2>
              </div>
              <span className="px-3 py-1 bg-yellow-700/30 border border-yellow-600 text-[10px] tracking-widest text-[#E5E5E5] text-center whitespace-nowrap">
                61세 · 현 비휴 세가 가주
              </span>
            </header>

            <Section title="외형">
              <Li>185cm의 큰 골격.</Li>
              <Li>흑발과 금안을 지님.</Li>
            </Section>

            <Section title="특징 (MBTI: ESTJ)">
              <Li>대단히 엄격하고 전통을 중시하는 가부장적인 인물.</Li>
              <Li>자신을 닮은 장남 태율을 지독하게 편애하여, 형제간 갈등의 근본적 원인을 제공함.</Li>
              <Li>천체197년에 사별.</Li>
            </Section>
          </div>
        </div>
      </div>
    </div>
  );
}
