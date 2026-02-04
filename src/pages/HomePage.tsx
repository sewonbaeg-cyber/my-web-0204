// src/pages/HomePage.tsx
import { Link } from 'react-router-dom';

export default function HomePage() {
    return (
        <div className="py-12 flex flex-col items-center text-center">
            <span className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-bold mb-6 tracking-wide">
                NEW GENERATION ARCHITECTS
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-tight">
                미래를 설계하는 <br />
                <span className="text-blue-600">클랩 캠퍼스 팀</span>입니다
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mb-10 leading-relaxed">
                우리는 혁신적인 기술과 감각적인 디자인을 통해 사용자에게 최고의 경험을 제공합니다.
                함께 성장하며 세상을 변화시킬 준비가 된 전문가들을 만나보세요.
            </p>
            <Link
                to="/team"
                className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-blue-600 transition-all duration-300 shadow-xl hover:shadow-blue-200 active:scale-95"
            >
                우리 팀원들 만나보기 →
            </Link>
        </div>
    );
}