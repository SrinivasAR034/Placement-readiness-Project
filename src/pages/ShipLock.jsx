
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Lock, Rocket, XCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CHECKLIST_KEY = 'prp_test_checklist';
const TOTAL_TESTS = 10;

const ShipLock = () => {
    const navigate = useNavigate();
    const [isLocked, setIsLocked] = useState(true);
    const [passedCount, setPassedCount] = useState(0);

    useEffect(() => {
        const saved = localStorage.getItem(CHECKLIST_KEY);
        let count = 0;
        if (saved) {
            const data = JSON.parse(saved);
            count = Object.values(data).filter(Boolean).length;
        }
        setPassedCount(count);
        setIsLocked(count < TOTAL_TESTS);
    }, []);

    if (isLocked) {
        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans">
                <div className="max-w-md w-full bg-white rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                    <div className="bg-red-50 p-6 text-center border-b border-red-100">
                        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Lock className="w-8 h-8" />
                        </div>
                        <h1 className="text-2xl font-bold text-red-900">Deployment Locked</h1>
                        <p className="text-red-700 mt-2 text-sm">
                            Verification protocols incomplete.
                        </p>
                    </div>
                    <div className="p-8 text-center space-y-6">
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                                <span>Progress</span>
                                <span>{passedCount} / {TOTAL_TESTS} Checks</span>
                            </div>
                            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-red-500 transition-all duration-500"
                                    style={{ width: `${(passedCount / TOTAL_TESTS) * 100}%` }}
                                ></div>
                            </div>
                        </div>

                        <p className="text-slate-500 text-sm">
                            You cannot access the shipping console until all quality assurance tests are marked as passed.
                        </p>

                        <button
                            onClick={() => navigate('/prp/07-test')}
                            className="w-full py-3 bg-slate-900 text-white font-bold rounded-md hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
                        >
                            <ArrowLeft className="w-4 h-4" /> Return to Checklist
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-indigo-900 flex items-center justify-center p-4 font-sans text-white">
            <div className="max-w-2xl w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">

                <div className="w-24 h-24 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto backdrop-blur-sm border border-green-500/30 shadow-[0_0_40px_-10px_rgba(34,197,94,0.5)]">
                    <Rocket className="w-12 h-12" />
                </div>

                <div className="space-y-4">
                    <h1 className="text-5xl font-extrabold tracking-tight">Ready for Takeoff</h1>
                    <p className="text-xl text-indigo-200 max-w-lg mx-auto leading-relaxed">
                        All systems verified. The Placement Readiness Platform is ready for production deployment.
                    </p>
                </div>

                <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto text-sm">
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-lg">
                        <div className="text-green-400 font-bold mb-1">10/10</div>
                        <div className="text-slate-400">Tests Passed</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-lg">
                        <div className="text-blue-400 font-bold mb-1">v1.0.0</div>
                        <div className="text-slate-400">Version</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-lg">
                        <div className="text-purple-400 font-bold mb-1">Stable</div>
                        <div className="text-slate-400">Status</div>
                    </div>
                </div>

                <div className="pt-8">
                    <button
                        onClick={() => alert("Deployment Simulation Started...")}
                        className="px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:scale-105 transition-transform shadow-xl hover:shadow-2xl"
                    >
                        Initiate Launch Sequence
                    </button>
                    <p className="mt-4 text-xs text-slate-500 uppercase tracking-widest">Authorized Personnel Only</p>
                </div>

            </div>
        </div>
    );
};

export default ShipLock;
