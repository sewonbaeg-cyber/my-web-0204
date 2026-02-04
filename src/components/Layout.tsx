// src/components/Layout.tsx
import { Outlet } from 'react-router-dom';
import NavBar from './NavBar'; // 👈 우리가 만든 부품 가져오기

export default function Layout() {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-700">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2 group cursor-pointer">
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:rotate-12 transition-transform duration-300">
                            C
                        </div>
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                            Clap Campus
                        </h1>
                    </div>
                    <NavBar />
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-12">
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 min-h-[400px]">
                    <Outlet />
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-12">
                <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-4">
                    <div className="flex items-center gap-2 opacity-80">
                        <div className="w-6 h-6 bg-slate-700 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                            C
                        </div>
                        <span className="font-semibold text-white">Clap Campus</span>
                    </div>
                    <p className="text-sm">
                        © 2026 리액트 아키텍트 실습 • Built with React & Tailwind v4
                    </p>
                </div>
            </footer>
        </div>
    );
}