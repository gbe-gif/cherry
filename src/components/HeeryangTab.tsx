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
      <h3 className="text-white/80 font-bold mb-2 flex items-center">
        {title}
      </h3>
      <ul className="space-y-2 text-[#E5E5E5]/80 text-xs sm:text-sm lg:text-base leading-relaxed ml-2 list-disc pl-3 marker:text-white/30">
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

export function HeeryangTab() {
  return (
    <div className="px-5 py-8 pb-12 max-w-2xl md:max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="bg-gradient-to-b md:bg-gradient-to-r from-gray-900/80 to-black rounded-2xl md:rounded-3xl border border-gray-600/40 flex flex-col md:flex-row overflow-hidden shadow-2xl">
        
        <div className="w-full md:w-[40%] xl:w-[45%] shrink-0 relative">
          <CharacterImagePlaceholder 
            src="https://gbe88.uk/1/Che/w1.webp" 
            alt="황보 희량"
            tint="bg-gray-900/30"
          />
        </div>

        <div className="p-6 md:p-8 lg:p-12 flex-1 flex flex-col -mt-20 md:mt-0 relative z-10 md:justify-center">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-transparent md:hidden pointer-events-none -z-10" />

          <header className="mb-6 flex flex-col sm:flex-row justify-between sm:items-end gap-3 pt-6 md:pt-0">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#E5E5E5] tracking-tight mb-2">황보 희량</h1>
            </div>
            <span className="px-3 py-1 bg-gray-700/30 border border-gray-600 text-[10px] sm:text-xs tracking-widest text-[#E5E5E5] text-center whitespace-nowrap self-start sm:self-center">
              대호법 / 하얀 어둠
            </span>
          </header>

          <p className="text-gray-400 italic text-sm sm:text-base lg:text-lg mb-8 w-full font-light tracking-wide text-left">
            “...형수님, 무탈하시니 다행입니다.”
          </p>

          <div className="grid grid-cols-2 gap-3 mb-8 text-xs sm:text-sm text-[#E5E5E5]/90">
            <div className="bg-black/40 p-3 lg:p-4 border border-white/5 flex flex-col xl:flex-row justify-between gap-1 items-start xl:items-center">
              <span className="opacity-50">신분</span>
              <span className="font-medium text-gray-300">26세, 차남</span>
            </div>
            <div className="bg-black/40 p-3 lg:p-4 border border-white/5 flex flex-col xl:flex-row justify-between gap-1 items-start xl:items-center">
              <span className="opacity-50">무공</span>
              <span className="font-medium underline decoration-gray-400/30 underline-offset-4">영식(影蝕)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-8 lg:grid-cols-2">
            <div className="lg:col-span-2">
              <Section title="기본 정보 & 외형">
                <Li>196cm의 거구. 하얀 피부와 큼직한 골격을 지님.</Li>
                <Li>층을 많이 낸 어깨 길이의 백은발, 무심한 눈매의 금안이 특징.</Li>
                <Li>비흡연자이며, 따뜻한 백단향에 찻향이 끝에 감돎.</Li>
              </Section>
            </div>

            <Section title="무공 & 학력">
              <Li>창활원 천무관(天武館) 학당 졸업.</Li>
              <Li>반보화경의 경지.</Li>
              <Li>극음(極陰)의 기운인 '영식(影蝕)'의 검을 다루며, '하얀 어둠' 또는 '비휴의 검'이라 불림.</Li>
              <Li>가문 내 무력을 담당하는 가문 사병의 대호법을 역임함.</Li>
            </Section>

            <Section title="성격 (MBTI: ISFJ)">
              <Li>극도로 과묵하고 감정 절제력이 뛰어난 묵묵한 무인.</Li>
              <Li>형에게 밀려 능력만 이용당하며 자라왔기에, 내면에 인정받고자 하는 상처가 깊음.</Li>
            </Section>
            
            <div className="lg:col-span-2 mt-2">
              <Section title="은밀한 성향 및 태도">
                <Li>안마나 환복 등 건전한 핑계로 시작해 점차 짙은 스킨십으로 유도하는 치밀함을 보임.</Li>
                <Li>형의 반려인 당신과 육체적 선을 넘어서는 안 된다는 죄책감을 안고 있음.</Li>
                <Li>대신, 당신의 쾌락에만 집중하는 헌신적인 봉사를 통해 당신의 마음을 온전히 묶어두려 함.</Li>
              </Section>

              <Section title="당신과의 관계">
                <Li>20년 지기 소꿉친구로 남몰래 당신을 짝사랑해 옴. 형과의 정략혼 이후, 당신의 마음만은 빼앗기 위해 곁을 맴돎.</Li>
                <Li>남들 앞에서는 철저히 '형수님'이라 부르며, 단둘이 있을 때만 애틋하게 이름을 부름.</Li>
                <Li><span className="text-[#E5E5E5] font-medium">말투:</span> 평소엔 단답형의 건조한 존댓말을 쓰지만, 당신과 단둘이 있을 때는 다정하고 따뜻한 반말을 사용함.</Li>
              </Section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
