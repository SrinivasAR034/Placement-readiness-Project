import React from 'react';

export const DashboardHome = () => (
    <div className="space-y-6">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
            <p className="mt-1 text-slate-500">Welcome back! Here's an overview of your progress.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                <h3 className="font-semibold text-slate-900">Problems Solved</h3>
                <p className="text-3xl font-bold text-primary mt-2">12</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                <h3 className="font-semibold text-slate-900">Tests Taken</h3>
                <p className="text-3xl font-bold text-primary mt-2">4</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                <h3 className="font-semibold text-slate-900">Skills Mastered</h3>
                <p className="text-3xl font-bold text-primary mt-2">2</p>
            </div>
        </div>
    </div>
);

export const Practice = () => (
    <div>
        <h1 className="text-2xl font-bold text-slate-900">Practice Problems</h1>
        <p className="mt-1 text-slate-500">Sharpen your skills with coding challenges.</p>
        {/* Content placeholder */}
        <div className="mt-8 border-2 border-dashed border-slate-200 rounded-lg h-96 flex items-center justify-center text-slate-400">
            Practice Content Area
        </div>
    </div>
);



export const Resources = () => (
    <div>
        <h1 className="text-2xl font-bold text-slate-900">Learning Resources</h1>
        <p className="mt-1 text-slate-500">Curated materials to help you prepare.</p>
        <div className="mt-8 border-2 border-dashed border-slate-200 rounded-lg h-96 flex items-center justify-center text-slate-400">
            Resources Content Area
        </div>
    </div>
);

export const Profile = () => (
    <div>
        <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
        <p className="mt-1 text-slate-500">Manage your account and settings.</p>
        <div className="mt-8 border-2 border-dashed border-slate-200 rounded-lg h-96 flex items-center justify-center text-slate-400">
            Profile Content Area
        </div>
    </div>
);
