
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { CheckCircle, AlertTriangle, RotateCcw, Lock } from 'lucide-react';

const CHECKLIST_KEY = 'prp_test_checklist';

const TEST_ITEMS = [
    { id: 1, label: 'JD required validation works', hint: 'Try empty JD input, verify alert/error.' },
    { id: 2, label: 'Short JD warning shows for <200 chars', hint: 'Input < 200 chars, verify warning.' },
    { id: 3, label: 'Skills extraction groups correctly', hint: 'Verify categories (Web, Data, etc.) in results.' },
    { id: 4, label: 'Round mapping changes based on company + skills', hint: 'Check Enterprise vs Startup round flows.' },
    { id: 5, label: 'Score calculation is deterministic', hint: 'Analyze same JD twice, check if score matches.' },
    { id: 6, label: 'Skill toggles update score live', hint: 'Toggle "I know this", verify score changes.' },
    { id: 7, label: 'Changes persist after refresh', hint: 'Reload page after toggling skills.' },
    { id: 8, label: 'History saves and loads correctly', hint: 'Check "History" tab for past reports.' },
    { id: 9, label: 'Export buttons copy the correct content', hint: 'Click Copy Plan/Checklist, paste to verify.' },
    { id: 10, label: 'No console errors on core pages', hint: 'F12 > Console. Navigate through app.' }
];

const TestChecklist = () => {
    const [checkedItems, setCheckedItems] = useState({});

    useEffect(() => {
        const saved = localStorage.getItem(CHECKLIST_KEY);
        if (saved) {
            setCheckedItems(JSON.parse(saved));
        }
    }, []);

    const toggleItem = (id) => {
        const newState = { ...checkedItems, [id]: !checkedItems[id] };
        setCheckedItems(newState);
        localStorage.setItem(CHECKLIST_KEY, JSON.stringify(newState));
    };

    const resetChecklist = () => {
        if (confirm('Are you sure you want to reset the checklist?')) {
            setCheckedItems({});
            localStorage.removeItem(CHECKLIST_KEY);
        }
    };

    const passedCount = Object.values(checkedItems).filter(Boolean).length;
    const totalCount = TEST_ITEMS.length;
    const isReady = passedCount === totalCount;

    return (
        <div className="min-h-screen bg-slate-50 p-8 font-sans text-slate-900">
            <div className="max-w-3xl mx-auto space-y-8">

                {/* Header Section */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">QA Test Protocol</h1>
                        <p className="text-slate-500 mt-1">Verify all system integrity checks before enabling release.</p>
                    </div>
                    <div className="text-right">
                        <div className={`text-2xl font-bold ${isReady ? 'text-green-600' : 'text-amber-600'}`}>
                            {passedCount} / {totalCount}
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Tests Passed</span>
                    </div>
                </div>

                {/* Status Banner */}
                {!isReady ? (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-center gap-3 text-amber-900 animate-in fade-in slide-in-from-top-2">
                        <AlertTriangle className="w-5 h-5 text-amber-600" />
                        <div>
                            <span className="font-bold">Shipping Locked.</span> Fix issues and check all boxes to proceed.
                        </div>
                    </div>
                ) : (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3 text-green-900 animate-in fade-in slide-in-from-top-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <div>
                            <span className="font-bold">Ready to Ship.</span> All systems go.
                        </div>
                    </div>
                )}

                {/* Checklist Card */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-4">
                        <CardTitle className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-primary" /> Application Integrity
                        </CardTitle>
                        <div className="flex gap-3">
                            <button
                                onClick={() => {
                                    const allPassed = TEST_ITEMS.reduce((acc, item) => ({ ...acc, [item.id]: true }), {});
                                    setCheckedItems(allPassed);
                                    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(allPassed));
                                }}
                                className="text-xs font-bold text-green-600 hover:text-green-700 flex items-center gap-1 transition-colors"
                            >
                                <CheckCircle className="w-3 h-3" /> Mark All
                            </button>
                            <div className="h-4 w-px bg-slate-200"></div>
                            <button
                                onClick={resetChecklist}
                                className="text-xs font-medium text-slate-400 hover:text-red-500 flex items-center gap-1 transition-colors"
                            >
                                <RotateCcw className="w-3 h-3" /> Reset
                            </button>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                        <div className="divide-y divide-slate-100">
                            {TEST_ITEMS.map((item) => (
                                <div key={item.id} className="py-4 hover:bg-slate-50 transition-colors px-4 -mx-4 first:mt-2">
                                    <label className="flex items-start gap-3 cursor-pointer group">
                                        <div className="relative flex items-center justify-center mt-0.5">
                                            <input
                                                type="checkbox"
                                                className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded checked:bg-primary checked:border-primary transition-all"
                                                checked={!!checkedItems[item.id]}
                                                onChange={() => toggleItem(item.id)}
                                            />
                                            <CheckCircle className="w-3.5 h-3.5 text-white absolute opacity-0 peer-checked:opacity-100 pointer-events-none transition-all scale-50 peer-checked:scale-100" />
                                        </div>
                                        <div>
                                            <span className={`font-medium transition-colors ${checkedItems[item.id] ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                                                {item.label}
                                            </span>
                                            {item.hint && (
                                                <p className="text-xs text-slate-400 mt-1">
                                                    Goal: {item.hint}
                                                </p>
                                            )}
                                        </div>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Navigation Footer */}
                <div className="flex justify-end pt-4">
                    {isReady ? (
                        <a href="/prp/08-ship" className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-md shadow-md transition-all flex items-center gap-2">
                            Proceed to Ship <CheckCircle className="w-4 h-4" />
                        </a>
                    ) : (
                        <div className="px-6 py-3 bg-slate-200 text-slate-400 font-bold rounded-md flex items-center gap-2 cursor-not-allowed">
                            <Lock className="w-4 h-4" /> Ship Locked
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default TestChecklist;
