import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Progress } from '../components/ui/Progress';
import { analyzeJobDescription } from '../utils/jobAnalysis';
import { saveAssessment, getHistory, getAssessment, updateAssessment } from '../utils/storage';
import { FileText, History, ArrowRight, CheckCircle, Calendar, MessageSquare, Search, ArrowLeft, Download, Copy, Play } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

const Assessments = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('new'); // 'new', 'history', 'results'
    const [history, setHistory] = useState([]);
    const [currentResult, setCurrentResult] = useState(null);
    const [liveScore, setLiveScore] = useState(0);

    // Form State
    const [role, setRole] = useState('');
    const [company, setCompany] = useState('');
    const [jdText, setJdText] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = () => {
        setHistory(getHistory());
    };

    const handleAnalyze = () => {
        if (!jdText) return;

        // 1. Validation Logic
        if (jdText.length < 200) {
            alert("This JD is too short to analyze deeply. Please paste the full JD for better output.");
            // We allow them to proceed, but warned them.
            if (jdText.length < 50) return;
        }

        setLoading(true);

        // Simulate processing time for "Real" feel
        setTimeout(() => {
            const result = analyzeJobDescription(jdText, company, role);
            saveAssessment(result);
            setCurrentResult(result);
            setLoading(false);
            setActiveTab('results');
            loadHistory(); // Refresh history list
        }, 800);
    };

    const handleLoadHistory = (id) => {
        const item = getAssessment(id);
        if (item) {
            setCurrentResult(item);
            setActiveTab('results');
        }
    };

    // --- Interactive Logic ---

    // Initialize live score when result loads
    useEffect(() => {
        if (currentResult) {
            // Use persisted finalScore if available, else calc
            setLiveScore(currentResult.finalScore || currentResult.baseScore || 0);
        }
    }, [currentResult]);

    // Recalculate score (local helper, not setting state directly to ensure sync)
    const calculateScoreVal = (result, confidenceMap) => {
        let score = result.baseScore || 35;

        Object.values(confidenceMap).forEach(status => {
            if (status === 'know') score += 2;
            if (status === 'practice') score -= 2;
        });

        return Math.max(0, Math.min(100, score));
    };

    const handleSkillToggle = (skill) => {
        if (!currentResult) return;

        const newMap = { ...currentResult.skillConfidenceMap };
        newMap[skill] = newMap[skill] === 'know' ? 'practice' : 'know';

        // Update Score
        const newScore = calculateScoreVal(currentResult, newMap);
        const now = new Date().toISOString();

        const updatedResult = {
            ...currentResult,
            skillConfidenceMap: newMap,
            finalScore: newScore,
            updatedAt: now
        };

        setCurrentResult(updatedResult);
        setLiveScore(newScore);
        updateAssessment(updatedResult); // Persist changes
        loadHistory();
    };

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        // Toast notification could go here
        alert("Copied to clipboard!");
    };

    const handleDownload = () => {
        if (!currentResult) return;

        const { role, company, checklist, plan7Days, questions } = currentResult;

        let content = `PLACEMENT READINESS REPORT\nRole: ${role}\nCompany: ${company}\nDate: ${new Date().toLocaleDateString()}\n\n`;

        content += `=== PREPARATION CHECKLIST ===\n`;
        Object.entries(checklist).forEach(([round, items]) => {
            content += `\n${round.toUpperCase()}\n`;
            items.forEach(item => content += `- [ ] ${item}\n`);
        });

        content += `\n=== 7-DAY PLAN ===\n`;
        (plan7Days || []).forEach(day => {
            content += `Day ${day.day}: ${day.topic} - ${day.focus}\n`;
        });

        content += `\n=== INTERVIEW QUESTIONS ===\n`;
        questions.forEach((q, i) => content += `${i + 1}. ${q}\n`);

        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${role.replace(/\s+/g, '_')}_Plan.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const resetForm = () => {
        setRole('');
        setCompany('');
        setJdText('');
        setActiveTab('new');
    };

    // --- Views ---

    const renderNewAnalysis = () => (
        <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-slate-900">Job Readiness Analysis</h2>
                <p className="text-slate-500 mt-2">Paste a Job Description to get a tailored preparation plan.</p>
            </div>

            <Card>
                <CardContent className="space-y-4 pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Role Title</label>
                            <input
                                type="text"
                                className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                placeholder="e.g. Frontend Developer"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Company</label>
                            <input
                                type="text"
                                className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                placeholder="e.g. Google"
                                value={company}
                                onChange={(e) => setCompany(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Job Description <span className="text-red-500">*</span></label>
                        <textarea
                            className="w-full h-48 p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none font-mono text-sm"
                            placeholder="Paste the full JD text here..."
                            value={jdText}
                            onChange={(e) => setJdText(e.target.value)}
                        />
                        <p className="text-xs text-slate-400 text-right">{jdText.length} characters</p>
                    </div>

                    <button
                        onClick={handleAnalyze}
                        disabled={!jdText || loading}
                        className="w-full py-3 bg-primary text-white font-semibold rounded-md hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <span>Analyzing...</span>
                        ) : (
                            <>
                                <Search className="w-4 h-4" /> Analyze Readiness
                            </>
                        )}
                    </button>
                </CardContent>
            </Card>
        </div>
    );

    const renderHistory = () => (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Analysis History</h2>
                    <p className="text-slate-500">Your past job readiness reports.</p>
                </div>
                <button onClick={() => setActiveTab('new')} className="text-primary hover:underline text-sm font-medium">
                    + New Analysis
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {history.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-slate-400 bg-slate-50 rounded-lg border border-dashed border-slate-200">
                        No history found. Start a new analysis!
                    </div>
                ) : (
                    history.map((item) => (
                        <Card key={item.id} className="cursor-pointer hover:border-primary transition-colors group" onClick={() => handleLoadHistory(item.id)}>
                            <CardContent className="p-5 flex flex-col h-full justify-between">
                                <div>
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-slate-900 line-clamp-1">{item.role || 'Unknown Role'}</h3>
                                        <span className="text-xs text-slate-400 whitespace-nowrap">{new Date(item.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <p className="text-sm text-slate-500 mb-4">{item.company || 'Unknown Company'}</p>

                                    <div className="flex flex-wrap gap-1 mb-4">
                                        {Object.keys(item.extractedSkills).slice(0, 3).map(cat => (
                                            <span key={cat} className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full">
                                                {cat}
                                            </span>
                                        ))}
                                        {Object.keys(item.extractedSkills).length > 3 && (
                                            <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full">
                                                +{Object.keys(item.extractedSkills).length - 3}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between mt-2 pt-3 border-t border-slate-100">
                                    <div className="text-sm font-medium">
                                        Score: <span className={item.readinessScore >= 70 ? 'text-green-600' : 'text-amber-600'}>{item.readinessScore}</span>
                                    </div>
                                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors" />
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );

    const renderResults = () => {
        if (!currentResult) return <div>Loading...</div>;

        const { extractedSkills, checklist, plan, questions, companyProfile, roundFlow } = currentResult;

        return (
            <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
                {/* Header with Company Intel */}
                <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 opacity-10">
                        {/* Abstract BG pattern could go here */}
                    </div>

                    <button onClick={() => setActiveTab('history')} className="flex items-center text-sm text-slate-500 hover:text-slate-900 mb-4 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-1" /> Back to History
                    </button>

                    <div className="flex flex-col md:flex-row gap-6 justify-between">
                        <div className="flex-1">
                            {/* Company Intel Tags */}
                            <div className="flex items-center gap-2 mb-2">
                                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${companyProfile?.size === 'Enterprise' ? 'bg-purple-50 text-purple-700 border-purple-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`}>
                                    {companyProfile?.size || 'Unknown Size'}
                                </span>
                                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded border bg-blue-50 text-blue-700 border-blue-200">
                                    {companyProfile?.industry || 'Tech'}
                                </span>
                            </div>

                            <h1 className="text-3xl font-bold text-slate-900 mb-1">
                                {currentResult.role || 'Role Analysis'}
                            </h1>
                            <p className="text-lg text-slate-600 mb-4">
                                at <span className="font-semibold">{currentResult.company || 'Target Company'}</span>
                            </p>

                            {/* Hiring Focus Block */}
                            <div className="inline-flex items-start gap-3 bg-slate-50 p-3 rounded-md border border-slate-100 max-w-xl">
                                <div className="mt-1 bg-indigo-100 p-1.5 rounded-full text-primary">
                                    <Search className="w-3 h-3" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-slate-900">Typical Hiring Focus</h4>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {companyProfile?.hiringFocus || "General technical aptitude and problem solving."}
                                    </p>
                                </div>
                            </div>

                            <p className="text-[10px] text-slate-400 mt-2 italic">* Demo Mode: Company intel generated heuristically.</p>
                        </div>

                        {/* Readiness Score */}
                        <div className="flex flex-col items-center justify-center min-w-[140px] p-6 bg-slate-50 rounded-lg border border-slate-100 h-fit">
                            <span className="text-sm text-slate-500 font-medium">Readiness Score</span>
                            <div className="flex items-baseline gap-1 my-2">
                                <span className={`text-5xl font-bold transition-all duration-300 ${liveScore >= 75 ? 'text-green-600' : liveScore >= 50 ? 'text-amber-500' : 'text-red-500'}`}>
                                    {liveScore}
                                </span>
                                <span className="text-slate-400 text-sm">/ 100</span>
                            </div>
                            <div className="flex flex-wrap gap-1 justify-center mt-2 max-w-[200px]">
                                {Object.keys(extractedSkills).slice(0, 3).map(sk => (
                                    <span key={sk} className="text-[10px] px-2 py-1 bg-white border border-slate-200 rounded-full text-slate-600">
                                        {sk}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Tabs/Sections */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Left Col: Round Timeline (Replaces simple list) */}
                    <div className="lg:col-span-1 space-y-6">
                        <Card className="h-full border-l-4 border-l-primary/80">
                            <CardHeader className="pb-4 border-b border-slate-100">
                                <CardTitle className="flex items-center gap-2">
                                    <History className="w-5 h-5 text-primary" /> Hiring Workflow
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <div className="space-y-0 relative">
                                    {/* Vertical Line */}
                                    <div className="absolute left-4 top-2 bottom-4 w-0.5 bg-slate-200"></div>

                                    {(roundFlow || []).map((round, idx) => (
                                        <div key={idx} className="relative pl-10 pb-8 last:pb-0 group">
                                            {/* Dot */}
                                            <div className="absolute left-[11px] top-1.5 w-3 h-3 rounded-full bg-white border-2 border-slate-300 group-hover:border-primary group-hover:scale-110 transition-all z-10"></div>

                                            <div className="flex flex-col gap-1">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs font-bold text-primary uppercase tracking-wider">{round.stage}</span>
                                                    <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{round.type}</span>
                                                </div>
                                                <h4 className="font-bold text-slate-900">{round.title}</h4>
                                                <p className="text-sm text-slate-600 mb-2">{round.description}</p>

                                                {/* Why it matters toggle/text */}
                                                <div className="mt-1 bg-amber-50 p-2 rounded border border-amber-100 text-xs text-amber-900">
                                                    <strong>💡 Why this matters:</strong> {round.whyItMatters}
                                                </div>

                                                {/* Corresponding Checklist Items (Mapping old structure to new flow roughly) */}
                                                <div className="mt-3 space-y-2">
                                                    {checklist[`round${idx + 1}`] && checklist[`round${idx + 1}`].map((item, i) => (
                                                        <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                                                            <input type="checkbox" className="mt-0.5 accent-primary" />
                                                            <span>{item}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Col: Plan & Questions */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* 7 Day Plan */}
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0">
                                <CardTitle className="flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-primary" /> Custom 7-Day Plan
                                </CardTitle>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleCopy(plan.map(p => `Day ${p.day}: ${p.topic}`).join('\n'))}
                                        className="text-slate-400 hover:text-primary transition-colors"
                                        title="Copy Plan"
                                    >
                                        <Copy className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={handleDownload}
                                        className="text-slate-400 hover:text-primary transition-colors"
                                        title="Download Report"
                                    >
                                        <Download className="w-4 h-4" />
                                    </button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {plan.map((day, i) => (
                                        <div key={i} className="flex gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                                            <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 text-primary rounded-lg flex flex-col items-center justify-center font-bold">
                                                <span className="text-[10px] uppercase">Day</span>
                                                <span className="text-lg leading-none">{day.day}</span>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-slate-900">{day.topic}</h4>
                                                <p className="text-sm text-slate-500">{day.focus}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Questions */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <MessageSquare className="w-5 h-5 text-primary" /> Likely Interview Questions
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                    {questions.map((q, i) => (
                                        <li key={i} className="flex gap-3 text-sm text-slate-700 bg-slate-50 p-3 rounded-md">
                                            <span className="font-bold text-indigo-300">{i + 1}.</span>
                                            {q}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>

                </div>
            </div>
        );
    };

    return (
        <div className="max-w-7xl mx-auto">
            {/* Top Nav for sub-tabs */}
            <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg w-fit mb-6">
                <button
                    onClick={() => resetForm()}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'new' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
                >
                    New Analysis
                </button>
                <button
                    onClick={() => setActiveTab('history')}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'history' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
                >
                    History
                </button>
            </div>

            <div className="min-h-[600px]">
                {activeTab === 'new' && renderNewAnalysis()}
                {activeTab === 'history' && renderHistory()}
                {activeTab === 'results' && renderResults()}
            </div>
        </div>
    );
};

export default Assessments;
