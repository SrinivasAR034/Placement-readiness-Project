import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { getHistory, clearHistory } from '../utils/storage';
import { User, Shield, Trash2, LogOut, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const navigate = useNavigate();
    const [history, setHistory] = useState([]);
    const [user, setUser] = useState({ name: 'Guest User', role: 'Aspiring Engineer' });
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        setHistory(getHistory());
        const savedUser = localStorage.getItem('kodnest_user_profile');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const handleSave = () => {
        localStorage.setItem('kodnest_user_profile', JSON.stringify(user));
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
    };

    const handleClearData = () => {
        if (window.confirm("Are you sure? This will delete all your analysis history and progress.")) {
            clearHistory();
            localStorage.removeItem('kodnest_solved_count');
            // Force reload to reset demo seed logic if needed, or just nav to dashboard
            window.location.href = '/dashboard';
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
                <p className="mt-1 text-slate-500">Manage your account and data preferences.</p>
            </div>

            {/* User Details */}
            <Card>
                <CardHeader className="border-b border-slate-100 pb-4">
                    <CardTitle className="text-lg flex items-center gap-2">
                        <User className="w-5 h-5 text-primary" /> Personal Details
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Display Name</label>
                            <input
                                type="text"
                                value={user.name}
                                onChange={(e) => setUser({ ...user, name: e.target.value })}
                                className="w-full p-2 border border-slate-300 rounded-md outline-none focus:border-primary"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Target Role</label>
                            <input
                                type="text"
                                value={user.role}
                                onChange={(e) => setUser({ ...user, role: e.target.value })}
                                className="w-full p-2 border border-slate-300 rounded-md outline-none focus:border-primary"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <button
                            onClick={handleSave}
                            className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-md hover:bg-slate-800 transition-colors text-sm font-medium"
                        >
                            {isSaved ? <span className="text-green-400">Saved!</span> : <><Save className="w-4 h-4" /> Save Changes</>}
                        </button>
                    </div>
                </CardContent>
            </Card>

            {/* Stats Summary */}
            <Card>
                <CardHeader className="border-b border-slate-100 pb-4">
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Shield className="w-5 h-5 text-primary" /> Platform Stats
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="p-4 bg-slate-50 rounded-lg">
                            <div className="text-2xl font-bold text-slate-900">{history.length}</div>
                            <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">Assessments</div>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-lg">
                            <div className="text-2xl font-bold text-slate-900">{localStorage.getItem('kodnest_solved_count') || 0}</div>
                            <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">Problems Solved</div>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-lg">
                            <div className="text-2xl font-bold text-slate-900">Active</div>
                            <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">Account Status</div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Danger Zone */}
            <div className="border border-red-100 rounded-lg overflow-hidden bg-red-50/50">
                <div className="p-4 border-b border-red-100 bg-red-50 flex items-center gap-2 text-red-700 font-bold">
                    <Trash2 className="w-4 h-4" /> Danger Zone
                </div>
                <div className="p-6 flex items-center justify-between">
                    <div>
                        <h4 className="font-bold text-slate-900">Clear all data</h4>
                        <p className="text-sm text-slate-500">Delete all your history, progress, and settings.</p>
                    </div>
                    <button
                        onClick={handleClearData}
                        className="px-4 py-2 bg-white border border-red-200 text-red-600 rounded-md hover:bg-red-50 font-medium text-sm transition-colors"
                    >
                        Clear Data
                    </button>
                </div>
            </div>

            <div className="text-center pt-8">
                <button onClick={() => navigate('/')} className="text-slate-400 hover:text-slate-600 text-sm flex items-center justify-center gap-1 mx-auto">
                    <LogOut className="w-3 h-3" /> Sign Out
                </button>
            </div>
        </div>
    );
};

export default Profile;
