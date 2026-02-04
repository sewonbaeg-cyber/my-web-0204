// src/hooks/useTeamMembers.ts
import { useState, useMemo } from 'react';
import { Member } from '../types/member';

const MOCK_MEMBERS: Member[] = [
    {
        id: '1',
        name: '김철수',
        role: 'Frontend Developer',
        bio: '리액트와 애니메이션을 사랑하는 개발자입니다.',
        imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        isOnline: true,
        skills: ['React', 'TypeScript', 'Tailwind'],
    },
    {
        id: '2',
        name: '이영희',
        role: 'Product Designer',
        bio: '사용자 경험을 최우선으로 생각하는 디자이너입니다.',
        imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        isOnline: false,
        skills: ['Figma', 'UI/UX', 'Prototyping'],
    },
    {
        id: '3',
        name: '박지민',
        role: 'Backend Developer',
        bio: '안정적인 인프라와 효율적인 로직을 설계합니다.',
        imageUrl: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        isOnline: true,
        skills: ['Node.js', 'PostgreSQL', 'Docker'],
    },
    {
        id: '4',
        name: '최수진',
        role: 'Project Manager',
        bio: '팀의 목표를 향한 협업과 소통을 조율합니다.',
        imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        isOnline: true,
        skills: ['Agile', 'Planning', 'Communication'],
    },
];

export function useTeamMembers() {
    const [onlyOnline, setOnlyOnline] = useState(false);

    const filteredMembers = useMemo(() => {
        if (onlyOnline) {
            return MOCK_MEMBERS.filter((m) => m.isOnline);
        }
        return MOCK_MEMBERS;
    }, [onlyOnline]);

    const toggleFilter = () => setOnlyOnline((prev) => !prev);

    return {
        members: filteredMembers,
        onlyOnline,
        toggleFilter,
    };
}
