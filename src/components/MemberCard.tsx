// src/components/MemberCard.tsx
import { Member } from '../types/member';

interface MemberCardProps {
    member: Member;
}

export default function MemberCard({ member }: MemberCardProps) {
    return (
        <div className="group relative bg-white border border-slate-200 rounded-3xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="flex items-start justify-between mb-4">
                <div className="relative">
                    <img
                        src={member.imageUrl}
                        alt={member.name}
                        className="w-20 h-20 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                    {member.isOnline && (
                        <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-4 border-white rounded-full animate-pulse" />
                    )}
                </div>
                <div className="text-right">
                    <p className="text-xs font-semibold text-blue-600 tracking-wider uppercase mb-1">
                        {member.role}
                    </p>
                    <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                </div>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed mb-4">
                {member.bio}
            </p>

            <div className="flex flex-wrap gap-2">
                {member.skills.map((skill) => (
                    <span
                        key={skill}
                        className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-lg uppercase tracking-tight"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
}
