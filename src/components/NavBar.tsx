// src/components/NavBar.tsx
import { NavLink } from 'react-router-dom';

export default function NavBar() {
    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `px-4 py-2 rounded-full transition-all duration-300 font-medium ${isActive
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
            : 'text-slate-600 hover:bg-slate-100'
        }`;

    return (
        <nav className="flex gap-4">
            <NavLink to="/" className={linkClass}>
                홈
            </NavLink>
            <NavLink to="/team" className={linkClass}>
                팀 소개
            </NavLink>
        </nav>
    );
}