// src/components/FilterBar.tsx
interface FilterBarProps {
    onlyOnline: boolean;
    onToggle: () => void;
}

export default function FilterBar({ onlyOnline, onToggle }: FilterBarProps) {
    return (
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-900">우리 팀원들</h2>

            <button
                onClick={onToggle}
                className={`flex items-center gap-3 px-5 py-2.5 rounded-2xl transition-all duration-300 font-medium text-sm ${onlyOnline
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-400'
                    }`}
            >
                <span className={`w-2 h-2 rounded-full ${onlyOnline ? 'bg-white' : 'bg-green-500'}`} />
                온라인인 사람만 보기
            </button>
        </div>
    );
}
