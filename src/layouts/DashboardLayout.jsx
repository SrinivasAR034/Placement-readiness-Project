import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Code, ClipboardCheck, BookOpen, User, CheckCircle } from 'lucide-react';

const DashboardLayout = () => {
    const navItems = [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { label: 'Practice', path: '/dashboard/practice', icon: Code },
        { label: 'Assessments', path: '/dashboard/assessments', icon: ClipboardCheck },
        { label: 'Resources', path: '/dashboard/resources', icon: BookOpen },
        { label: 'Profile', path: '/dashboard/profile', icon: User },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
                <div className="p-6 flex items-center gap-2 border-b border-slate-100">
                    <CheckCircle className="h-8 w-8 text-primary" />
                    <span className="text-xl font-bold text-slate-900">Placement Prep</span>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/dashboard'}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-colors ${isActive
                                        ? 'bg-indigo-50 text-primary'
                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                    }`
                                }
                            >
                                <Icon className="h-5 w-5" />
                                {item.label}
                            </NavLink>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
                            <User className="h-6 w-6 text-slate-400" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-900">Student User</p>
                            <p className="text-xs text-slate-500">student@example.com</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Mobile Header (visible on small screens) */}
                <header className="bg-white border-b border-slate-200 md:hidden h-16 flex items-center px-4 justify-between">
                    <div className="flex items-center gap-2">
                        <CheckCircle className="h-6 w-6 text-primary" />
                        <span className="text-lg font-bold text-slate-900">Placement Prep</span>
                    </div>
                    {/* Add mobile menu toggle here if needed */}
                </header>

                {/* Dashboard Content area */}
                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
