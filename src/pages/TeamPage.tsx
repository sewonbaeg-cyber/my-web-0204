// src/pages/TeamPage.tsx
import { useTeamMembers } from '../hooks/useTeamMembers';
import MemberCard from '../components/MemberCard';
import FilterBar from '../components/FilterBar';

export default function TeamPage() {
    const { members, onlyOnline, toggleFilter } = useTeamMembers();

    return (
        <div className="animate-in fade-in duration-700">
            <FilterBar onlyOnline={onlyOnline} onToggle={toggleFilter} />

            {members.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {members.map((member) => (
                        <MemberCard key={member.id} member={member} />
                    ))}
                </div>
            ) : (
                <div className="py-24 text-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                    <p className="text-slate-400 text-xl font-medium">현재 온라인인 팀원이 없습니다. 💤</p>
                    <button
                        onClick={toggleFilter}
                        className="mt-4 text-blue-600 font-bold hover:underline"
                    >
                        전체 보기로 돌아가기
                    </button>
                </div>
            )}
        </div>
    );
}