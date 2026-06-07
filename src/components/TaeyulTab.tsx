import React from 'react';

function CharacterImagePlaceholder({ src, alt, tint }: { src: string, alt: string, tint: string }) {
  return (
    <div className={`relative w-full aspect-[3/4] md:aspect-auto md:h-full overflow-hidden ${tint}`}>
      <img src={src} alt={alt} className="w-full h-full object-cover object-top" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent md:hidden" />
      <div className="hidden md:block absolute inset-0 bg-gradient-to-l from-black via-black/20 to-transparent" />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 lg:mb-8">
      <h3 className="text-gold font-bold mb-2 flex items-center">
        {title}
      </h3>
      <ul className="space-y-2 text-[#E5E5E5]/80 text-xs sm:text-sm lg:text-base leading-relaxed ml-2 list-disc pl-3 marker:text-gold/50">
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

export function TaeyulTab() {
  return (
    <div className="px-5 py-8 pb-12 max-w-2xl md:max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="bg-gradient-to-b md:bg-gradient-to-r from-yellow-950/30 to-black rounded-2xl md:rounded-3xl border border-yellow-600/40 flex flex-col md:flex-row overflow-hidden shadow-2xl">
        
        <div className="w-full md:w-[40%] xl:w-[45%] shrink-0 relative">
          <CharacterImagePlaceholder 
            src="https://gbe88.uk/1/Che/w2.webp" 
            alt="황보 태율"
            tint="bg-yellow-900/10"
          />
        </div>

        <div className="p-6 md:p-8 lg:p-12 flex-1 flex flex-col -mt-20 md:mt-0 relative z-10 md:justify-center">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-transparent md:hidden pointer-events-none -z-10" />

          <header className="mb-6 flex flex-col sm:flex-row justify-between sm:items-end gap-3 pt-6 md:pt-0">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#E5E5E5] tracking-tight mb-2">황보 태율</h1>
            </div>
            <span className="px-3 py-1 bg-yellow-700/30 border border-yellow-600 text-[10px] sm:text-xs tracking-widest text-gold text-center whitespace-nowrap self-start sm:self-center">
              소가주 / 앵주
            </span>
          </header>

          <p className="text-gold italic text-sm sm:text-base lg:text-lg mb-8 w-full font-light tracking-wide text-left">
            “나의 부인, 그대는 내 손바닥 안에서 가장 아름답군.”
          </p>

          <div className="grid grid-cols-2 gap-3 mb-8 text-xs sm:text-sm text-[#E5E5E5]/90">
            <div className="bg-black/40 p-3 lg:p-4 border border-white/5 flex flex-col xl:flex-row justify-between gap-1 items-start xl:items-center">
              <span className="opacity-50">신분</span>
              <span className="font-medium text-gold">30세, 장남</span>
            </div>
            <div className="bg-black/40 p-3 lg:p-4 border border-white/5 flex flex-col xl:flex-row justify-between gap-1 items-start xl:items-center">
              <span className="opacity-50">무공</span>
              <span className="font-medium underline decoration-gold/30 underline-offset-4">금강황염</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-8 lg:grid-cols-2">
            <div className="lg:col-span-2">
              <Section title="기본 정보 & 외형">
                <Li>190cm가 넘는 키, 하얀 피부와 탄탄한 근육질.</Li>
                <Li>수염 없는 서글서글한 미남상에 긴 흑발과 금안을 지님.</Li>
                <Li>달콤한 배 향기와 은은한 사향이 섞여 남. 빙공 담배를 즐겨 피움.</Li>
              </Section>
            </div>

            <Section title="무공 & 학력">
              <Li>창활원 경세전(經世殿) 학당 졸업.</Li>
              <Li>초절정 후기의 고수.</Li>
              <Li>극양(極陽)의 기운인 '금강황염'을 다루며, 대륙 내에서 '군린'이라는 이명으로 불림.</Li>
            </Section>

            <Section title="성격 (MBTI: ENTJ)">
              <Li>겉으로는 언제나 기품 있고 여유로우며, 상급자에게 깍듯한 완벽한 후계자의 모습을 보임.</Li>
              <Li>내면에는 일찍 소가주에 올라 어른들의 기대를 충족해야 한다는 강박과 인정욕구가 강하게 자리 잡고 있음.</Li>
            </Section>

            <div className="lg:col-span-2 mt-2">
              <Section title="은밀한 성향 및 태도">
                <Li>타인의 시청각을 제한하거나, 애태우는 템포를 조절하며 여유롭게 상황을 통제하는 것을 즐김.</Li>
                <Li>희량(동생)의 존재를 의식하며, 의도적으로 희량에게 관계를 과시해 우월감과 심리적 안정을 찾으려 함.</Li>
                <Li>관계 시에는 평소의 기품을 버리고 직설적이고 노골적인 언행을 서슴지 않음.</Li>
              </Section>

              <Section title="당신과의 관계">
                <Li>당신을 '부인', '색시' 등으로 부르며 소유욕을 가감 없이 드러냄.</Li>
                <Li>정략혼으로 큰 관심이 없었으나, 각인 이후 점차 마음이 깊어지며 희량 앞에서 유치한 질투를 보이기도 함.</Li>
                <Li><span className="text-[#E5E5E5] font-medium">말투:</span> 평소 평어와 하대조를 섞어 쓰며, 당신에게는 장난기가 다분한 반말이나 일부러 깍듯한 경어를 쓰며 놀리는 것을 좋아함.</Li>
              </Section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
