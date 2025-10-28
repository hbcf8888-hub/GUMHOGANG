
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import IconCard from './components/IconCard';
import ProgramHighlight from './components/ProgramHighlight';

// --- SVG Icons (defined outside component for performance) ---
const LeafIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.121 15.536c-1.171 1.952-3.07 1.952-4.242 0-1.172-1.953-1.172-5.119 0-7.072 1.171-1.952 3.07-1.952 4.242 0 1.172 1.953 1.172 5.119 0 7.072z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
  </svg>
);

const HeartIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
  </svg>
);

const UsersIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.124-1.28-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.124-1.28.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const MusicNoteIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-12v10c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
    </svg>
);

const SparklesIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6.343 6.343l2.829 2.829m11.314-5.657l-2.829 2.829M21 12h-4M12 21v-4m-3.172-3.172l-2.828 2.828m5.656-5.656l2.829 2.829m5.657 11.314l-2.829-2.829M12 5V3m3.172 3.172l2.828-2.828M6.343 17.657l-2.828-2.828" />
    </svg>
);

const GroupIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const festivalInfo = {
  mainPrograms: [
    '개막식 & 콘서트 (소프라노 강혜정, 바리톤 고성현 등)',
    '금호강 가요제',
    '북구 프린지 공연',
    '폐막 콘서트 (뮤지, 크라잉넛 등)',
    '생활문화 버스킹 공연',
  ],
  experiencePrograms: [
    '특화놀이터 (편백나무, 모래, 그린, 몸짓)',
    '강멍 놀이터 (강변 도서관, 놀이소품 대여)',
    '수상 레포츠 체험 (요트, 카약 등)',
    '물수제비 챔피언 이벤트',
    '다양한 기관 홍보·체험 부스',
  ],
  communityPrograms: [
    '떼춤·떼창 퍼포먼스',
    '가면 무도회 댄스',
    '북구 23개 동 화합 부스 운영',
    '주민 참여형 이벤트 다수',
  ],
};

function App() {
  return (
    <div className="bg-slate-50 text-slate-800" style={{ fontFamily: "'Noto Sans KR', sans-serif" }}>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white bg-slate-900">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-40" 
            style={{ backgroundImage: "url('https://picsum.photos/1600/900?image=1011')" }}
          ></div>
          <div className="relative z-10 p-6">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight mb-4" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
              금호강 바람소리길 축제
            </h2>
            <p className="text-lg md:text-2xl font-light mb-2" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
              대구 북구 대표 종합 문화축제
            </p>
            <div className="mt-6 text-xl md:text-2xl font-semibold bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2 inline-block">
              <p>2025년 9월 27일(토) - 9월 28일(일)</p>
              <p>금호강 산격대교 하단 일원</p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">자연 속에서 즐기는 우리들의 축제</h2>
            <p className="max-w-3xl mx-auto text-slate-600 mb-12 text-lg">
              금호강의 아름다운 자연을 배경으로, 주민이 함께 만들고 즐기는 종합 문화축제입니다.<br/>
              단순히 보고 즐기는 것을 넘어, '힐링'과 '친환경'의 가치를 더했습니다.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <IconCard 
                icon={<HeartIcon />} 
                title="힐링" 
                description="강변에 마련된 '강멍 놀이터'와 편안한 쉼터에서 일상의 피로를 잊고 재충전의 시간을 가져보세요." 
              />
              <IconCard 
                icon={<LeafIcon />} 
                title="친환경" 
                description="다회용기 사용, 폐현수막 재활용 등 환경을 생각하는 착한 축제를 실천하며 자연과 공존합니다." 
              />
              <IconCard 
                icon={<UsersIcon />} 
                title="참여와 화합" 
                description="떼춤·떼창 퍼포먼스, 23개 동 화합 부스 등 모든 세대가 함께 어울리며 즐기는 축제의 장을 만듭니다." 
              />
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="bg-slate-900 py-16 md:py-24">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">2025 축제 티저 영상</h2>
                <div className="aspect-video max-w-4xl mx-auto rounded-lg overflow-hidden shadow-2xl">
                    <iframe 
                        src="https://www.youtube-nocookie.com/embed/NvQwVhB8AWg" 
                        title="YouTube video player" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                        className="w-full h-full"
                    ></iframe>
                </div>
            </div>
        </section>

        {/* Program Highlights Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">주요 프로그램</h2>
            <div className="grid lg:grid-cols-3 gap-8 items-stretch">
              <ProgramHighlight category="무대 프로그램" items={festivalInfo.mainPrograms} icon={<MusicNoteIcon />} />
              <ProgramHighlight category="체험형 프로그램" items={festivalInfo.experiencePrograms} icon={<SparklesIcon />} />
              <ProgramHighlight category="주민참여 프로그램" items={festivalInfo.communityPrograms} icon={<GroupIcon />} />
            </div>
          </div>
        </section>
        
        {/* Gallery Section */}
        <section className="bg-white py-16 md:py-24">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">축제 현장 엿보기</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="grid gap-4">
                        <img className="h-auto max-w-full rounded-lg shadow-md transform hover:scale-105 transition-transform duration-300 cursor-pointer" src="https://picsum.photos/id/1015/500/800" alt="Festival scene 1" />
                        <img className="h-auto max-w-full rounded-lg shadow-md transform hover:scale-105 transition-transform duration-300 cursor-pointer" src="https://picsum.photos/id/103/500/300" alt="Festival scene 2" />
                    </div>
                    <div className="grid gap-4">
                        <img className="h-auto max-w-full rounded-lg shadow-md transform hover:scale-105 transition-transform duration-300 cursor-pointer" src="https://picsum.photos/id/211/500/300" alt="Festival scene 3" />
                        <img className="h-auto max-w-full rounded-lg shadow-md transform hover:scale-105 transition-transform duration-300 cursor-pointer" src="https://picsum.photos/id/1043/500/800" alt="Festival scene 4" />
                    </div>
                    <div className="grid gap-4">
                        <img className="h-auto max-w-full rounded-lg shadow-md transform hover:scale-105 transition-transform duration-300 cursor-pointer" src="https://picsum.photos/id/1053/500/800" alt="Festival scene 5" />
                        <img className="h-auto max-w-full rounded-lg shadow-md transform hover:scale-105 transition-transform duration-300 cursor-pointer" src="https://picsum.photos/id/1069/500/300" alt="Festival scene 6" />
                    </div>
                     <div className="grid gap-4">
                        <img className="h-auto max-w-full rounded-lg shadow-md transform hover:scale-105 transition-transform duration-300 cursor-pointer" src="https://picsum.photos/id/319/500/300" alt="Festival scene 7" />
                        <img className="h-auto max-w-full rounded-lg shadow-md transform hover:scale-105 transition-transform duration-300 cursor-pointer" src="https://picsum.photos/id/326/500/800" alt="Festival scene 8" />
                    </div>
                </div>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

export default App;
