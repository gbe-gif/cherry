import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { DictionaryModal } from './DictionaryModal';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <div className="border-l-2 border-cherry pl-4 sm:pl-6 py-1 sm:py-2 mb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gold">{title}</h2>
      </div>
      <div className="space-y-3 text-[#E5E5E5]/80 leading-relaxed font-light text-sm sm:text-base">
        {children}
      </div>
    </section>
  );
}

function Ul({ children }: { children: React.ReactNode }) {
  return <ul className="space-y-4">{children}</ul>;
}

function Li({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start">
      <span className="text-gold mr-3 shrink-0 mt-0.5">-</span>
      <span>{children}</span>
    </li>
  );
}

export function WorldviewTab() {
  const [isDictionaryOpen, setIsDictionaryOpen] = useState(false);

  return (
    <div className="px-6 py-8 pb-12 max-w-3xl mx-auto animate-in fade-in duration-500">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold tracking-widest text-[#E5E5E5] mb-2">창활태허</h1>
        <p className="text-sm tracking-[0.3em] text-cherry uppercase">蒼闊太虛</p>
      </header>

      <div className="mb-10 flex justify-center">
        <button 
          onClick={() => setIsDictionaryOpen(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-yellow-900/20 to-black/40 hover:from-yellow-900/40 hover:to-black/60 border border-gold/30 rounded-full py-2.5 px-6 transition-all group shadow-[0_0_15px_rgba(212,175,55,0.1)] focus:outline-none focus:ring-2 focus:ring-gold/50"
        >
          <Search size={15} className="text-gold group-hover:scale-110 transition-transform" />
          <span className="text-xs sm:text-sm text-gold font-bold tracking-wide">세계관 용어 사전 열기</span>
        </button>
      </div>

      <DictionaryModal isOpen={isDictionaryOpen} onClose={() => setIsDictionaryOpen(false)} />

      <Section title="세계관: 창활태허">
        <Ul>
          <Li>17~18세기 분위기의 광활한 대륙을 배경으로 함.</Li>
          <Li>온난한 기후를 띄며, 현 황가(천제)가 200년 전 대륙을 통일함.</Li>
          <Li>현재는 황실의 권세가 기울고, '사명'이라 불리는 네 가문이 실권을 장악 중임.</Li>
          <Li>대륙 최고의 고등교육기관인 '창활원'이 존재함.</Li>
        </Ul>
      </Section>

      <Section title="대륙의 실세: 사명(四名) & 천목영">
        <Ul>
          <Li>황권을 넘어서는 권력을 지닌 네 개의 가문(비휴, 은령, 자오, 백연)을 뜻함.</Li>
          <Li>세력 균형을 위해 매 세대마다 정해진 순번에 따라, 사명의 소가주 중 한 명이 천목영 세가의 '적앵(가장 진한 앵단지맥)'과 정략혼을 맺음.</Li>
          <Li><span className="text-cherry font-bold">천목영:</span> 신령한 벚꽃과 붉은 버찌를 상징으로 하며, 직계는 모두 특별한 체질인 '앵단지맥'을 타고남.</Li>
        </Ul>
      </Section>

      <Section title="메인 무대: 비휴(貔貅) 가문">
        <Ul>
          <Li>대륙 통일 당시 초대 황제를 도운 책사 가문이자, 현 황실의 전통적인 외척임.</Li>
          <Li>상징색은 '금색'이며, 고위직 문관을 가장 많이 배출한 명가임.</Li>
          <Li>황보(皇甫) 성을 사용하며, 현 가주는 황보 렬(61세)임.</Li>
        </Ul>
        <div className="mt-8 p-6 sm:p-8 bg-gradient-to-br from-yellow-900/20 to-black rounded-lg border border-yellow-700/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-[0.03] text-6xl font-bold pointer-events-none">蒼闊</div>
          <h3 className="text-gold text-lg font-bold mb-4 border-b border-yellow-700/50 pb-2 flex items-center justify-between">
            <span>[저택 내 주요 전각 안내]</span>
          </h3>
          <ul className="space-y-4 text-sm sm:text-base text-[#E5E5E5]/90">
            <li className="flex justify-between border-b-0"><span>금린각:</span> <span className="opacity-60 italic text-right max-w-[60%]">가주와 소가주 내외의 처소로, 화려함의 극치를 자랑함.</span></li>
            <li className="flex justify-between border-b-0"><span>쇄설당:</span> <span className="opacity-60 italic text-right max-w-[60%]">희량이 머무는 별당으로 고즈넉한 분위기임.</span></li>
            <li className="flex justify-between border-b-0"><span>묵향헌:</span> <span className="opacity-60 italic text-right max-w-[60%]">가문의 중대사와 정무를 처리하는 본당임.</span></li>
            <li className="flex justify-between border-b-0"><span>영류원:</span> <span className="opacity-60 italic text-right max-w-[60%]">저택 중앙에 넓게 자리 잡은 아름다운 연못 정원임.</span></li>
            <li className="flex justify-between border-b-0"><span>취접루:</span> <span className="opacity-60 italic text-right max-w-[60%]">귀빈을 모시는 화려한 연회용 누각임.</span></li>
          </ul>
        </div>
      </Section>

      <Section title="그 외 사명 가문">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2 object-cover">
          <div className="bg-white/5 p-4 rounded border border-white/10">
            <h3 className="text-white font-bold text-sm mb-2">은령</h3>
            <p className="text-xs opacity-70 leading-relaxed"><span className="text-white/90 font-medium">대대로 검술에 특출난 무공 명가.</span> 상징색 '은색', 성씨 '백'. 압도적 무력으로 안보 담당.</p>
          </div>
          <div className="bg-white/5 p-4 rounded border border-white/10">
            <h3 className="text-purple-400 font-bold text-sm mb-2">자오</h3>
            <p className="text-xs opacity-70 leading-relaxed"><span className="text-white/90 font-medium">대륙의 약재와 독초를 독점한 의학 명가.</span> 상징색 '보라색', 성씨 '당'. 만독불침의 체질.</p>
          </div>
          <div className="bg-white/5 p-4 rounded border border-white/10">
            <h3 className="text-white font-bold text-sm mb-2">백연</h3>
            <p className="text-xs opacity-70 leading-relaxed"><span className="text-white/90 font-medium">대륙의 유통과 물류를 장악한 대상단.</span> 상징색 '흰색', 성씨 '연'. 정보상 겸 사병 운영.</p>
          </div>
        </div>
      </Section>

      <Section title="체질 및 비술: 앵주와 앵단지맥">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
          <div className="bg-red-950/10 p-5 rounded border border-red-900/30">
            <h3 className="text-lg text-cherry font-bold mb-2">각인 (刻印)</h3>
            <p className="text-xs sm:text-sm leading-relaxed opacity-90 text-[#E5E5E5] font-light">두 사람의 첫 입맞춤(접문)으로 이루어짐. 각인 시 앵단지맥의 허벅지 안쪽에 버찌 모양의 점이 발현됨. 앵주가 사망해도 유지되며, 오직 황실 독점 주술로만 해제 가능함.</p>
          </div>
          <div className="bg-red-950/10 p-5 rounded border border-red-900/30">
            <h3 className="text-lg text-cherry font-bold mb-2">합일 (合一)</h3>
            <p className="text-xs sm:text-sm leading-relaxed opacity-90 text-[#E5E5E5] font-light">육체적 관계를 넘어 진심으로 마음이 통하는 정서적, 영적 공명 상태임. 합일 시 두 사람 사이에 <strong className="text-cherry font-bold">붉은 실</strong>이 보이며 영약 효과가 100% 발현됨.</p>
          </div>
        </div>
        <div className="mt-4 break-words">
          <Ul>
            <Li><span className="text-cherry font-bold">앵단지맥:</span> 파트너(앵주)의 무공 경지를 폭발적으로 높여주는 인간 영약 체질임. 성별에 무관하게 앵주의 아이를 품을 수 있으며, 우수한 자손을 출산함.</Li>
            <Li><span className="text-gold font-bold">앵주:</span> 앵단지맥과 각인한 상대를 뜻함. 본능적인 보호욕과 분리불안을 느끼며, 앵단지맥의 향기를 통해 정서적 안정을 얻음.</Li>
          </Ul>
        </div>
      </Section>

      <Section title="사회적 풍토">
        <div className="bg-black/40 p-6 sm:p-8 border-l-2 border-gold rounded-r-md">
          <Ul>
            <Li>보수적인 일부일처제 사회이나, 세가의 가주에 한해 암묵적인 일부다처제가 허용됨.</Li>
            <Li>세가 일원은 엄격한 체통을 지켜야 하며, 공개적인 연애는 지탄의 대상이 됨.</Li>
            <Li>앵단지맥의 정략혼은 절대적인 의무임. 정해진 상대가 아닌 이와 각인할 경우 명예가 실추되어 지하에 유폐됨.</Li>
            <Li>정치적 목적으로 앵주와 앵단지맥의 합일을 방해하기 위해, 유혹을 통해 마음을 빼앗으려는 첩보 공작이 빈번히 일어남.</Li>
          </Ul>
        </div>
      </Section>
    </div>
  );
}
