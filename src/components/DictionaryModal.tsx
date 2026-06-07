import React, { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';

const dictionaryData = [
  { term: '사명 (四名)', description: '황권을 넘어서는 권력을 지닌 네 개의 가문 (비휴, 은령, 자오, 백연)을 통틀어 이르는 말.' },
  { term: '천목영 (天木櫻)', description: '신령한 벚꽃과 붉은 버찌를 상징으로 하는 세가. 사명 가문의 실세 유지를 위한 정략혼의 대상이며, 직계는 모두 특별한 체질인 \'앵단지맥\'을 타고난다.' },
  { term: '적앵 (赤櫻)', description: '가장 진한 앵단지맥. 천목영 세가의 직계 중에서도 가장 뛰어난 기운을 지닌 자를 일컫는다.' },
  { term: '앵단지맥 (櫻丹之脈)', description: '파트너(앵주)의 무공 경지를 폭발적으로 높여주는 인간 영약 체질. 성별에 무관하게 앵주의 아이를 품을 수 있다.' },
  { term: '앵주 (櫻主)', description: '앵단지맥과 각인한 상대를 뜻함. 본능적인 보호욕과 분리불안을 느끼며, 앵단지맥의 향기를 통해 정서적 안정을 얻는다.' },
  { term: '각인 (刻印)', description: '두 사람의 첫 입맞춤(접문)으로 이루어지는 영원한 계약. 각인 시 앵단지맥의 허벅지 안쪽에 버찌 모양의 점이 발현되며, 앵주가 사망해도 유지된다.' },
  { term: '합일 (合一)', description: '육체적 관계를 넘어 진심으로 마음이 통하는 정서적, 영적 공명 상태. 합일 시 두 사람 사이에 붉은 실이 보이며 영약 효과가 100% 발현된다.' },
  { term: '반보화경 (半步化境)', description: '화경(최고의 경지)에 오르기 바로 직전인 반 걸음 못 미친 경지. 무공의 수위가 대륙에서 손꼽히는 절대고수임을 의미한다.' },
  { term: '초절정 (超絶頂)', description: '절정(고수)의 경지를 넘어선 엄청난 무공의 달인. 태율이 이 경지의 후기에 이르러 있다.' },
  { term: '대호법 (大護法)', description: '가문이나 문파의 무력을 총괄하고 보호하는 최고 직책.' },
  { term: '창활원 (蒼闊院)', description: '대륙 최고의 고등교육기관. 경세전(문관/행정 창출)과 천무관(무관 육성) 등의 학당이 있음.' },
  { term: '금강황염 (金剛皇炎)', description: '비휴 세가의 극양(極陽)의 기운을 담은 무공. 황보 태율이 구사한다.' },
  { term: '영식 (影蝕)', description: '비휴 세가의 극음(極陰)의 기운이 담긴 검술. 그림자처럼 갉아먹는 특성을 지니며 황보 희량이 다룬다.' }
];

interface DictionaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DictionaryModal({ isOpen, onClose }: DictionaryModalProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = useMemo(() => {
    if (!searchTerm) return dictionaryData;
    const lowerSearch = searchTerm.toLowerCase();
    return dictionaryData.filter(item => 
      item.term.toLowerCase().includes(lowerSearch) || 
      item.description.toLowerCase().includes(lowerSearch)
    );
  }, [searchTerm]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-paper border border-gold/30 rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        <div className="flex items-center justify-between p-4 border-b border-gold/20 bg-gradient-to-r from-yellow-900/20 to-transparent">
          <h2 className="text-gold font-bold text-lg">세계관 용어 사전</h2>
          <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-4 border-b border-gold/10">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input 
              type="text" 
              placeholder="검색할 용어를 입력하세요..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-md py-2.5 pl-9 pr-4 text-sm text-[#E5E5E5] placeholder:text-white/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all font-sans"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredTerms.length > 0 ? (
            filteredTerms.map((item, idx) => (
              <div key={idx} className="bg-black/40 p-4 rounded border border-white/5">
                <h3 className="text-gold font-bold text-sm mb-1.5">{item.term}</h3>
                <p className="text-xs sm:text-sm text-[#E5E5E5]/80 leading-relaxed font-light">{item.description}</p>
              </div>
            ))
          ) : (
            <div className="text-center py-10 text-white/40 text-sm">
              검색 결과가 없습니다.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
