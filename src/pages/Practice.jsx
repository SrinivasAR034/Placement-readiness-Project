import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { getHistory } from '../utils/storage';
import { Code, Terminal, Play, CheckCircle, BrainCircuit } from 'lucide-react';

const Practice = () => {
    const [stats, setStats] = useState({ weakSkills: [], solvedCount: 0 });
    const [selectedProblem, setSelectedProblem] = useState(null);
    const [code, setCode] = useState('// Write your solution here\n\nfunction solve() {\n  \n}');
    const [output, setOutput] = useState('');

    // Problem Database
    const problems = {
        'React': [
            { id: 1, title: 'Build a Counter', difficulty: 'Easy', desc: 'Create a increment/decrement counter using useState.' },
            { id: 2, title: 'Fetch API Data', difficulty: 'Medium', desc: 'Fetch data from an API and display it in a list.' }
        ],
        'JavaScript': [
            { id: 3, title: 'Array Flatten', difficulty: 'Medium', desc: 'Write a function to flatten a nested array.' },
            { id: 4, title: 'Debounce Function', difficulty: 'Hard', desc: 'Implement a debounce function from scratch.' }
        ],
        'HTML': [
            { id: 5, title: 'Semantic Layout', difficulty: 'Easy', desc: 'Create a semantic HTML5 blog post structure.' }
        ],
        'CSS': [
            { id: 6, title: 'Flexbox Centering', difficulty: 'Easy', desc: 'Center a div horizontally and vertically.' }
        ],
        'General': [
            { id: 7, title: 'Fibonacci Sequence', difficulty: 'Easy', desc: 'Print the first n numbers of Fibonacci series.' },
            { id: 8, title: 'Palindrome Check', difficulty: 'Easy', desc: 'Check if a string is a palindrome.' }
        ]
    };

    useEffect(() => {
        const history = getHistory();
        const weak = new Set();

        history.forEach(item => {
            Object.entries(item.skillConfidenceMap || {}).forEach(([skill, status]) => {
                if (status === 'practice') weak.add(skill);
            });
        });

        setStats({
            weakSkills: Array.from(weak),
            solvedCount: parseInt(localStorage.getItem('kodnest_solved_count') || '0')
        });
    }, []);

    const getProblems = () => {
        let recommended = [];
        stats.weakSkills.forEach(skill => {
            // Simple keyword matching
            if (skill.match(/react/i)) recommended.push(...problems['React']);
            else if (skill.match(/javascript|js/i)) recommended.push(...problems['JavaScript']);
            else if (skill.match(/html/i)) recommended.push(...problems['HTML']);
            else if (skill.match(/css|tailwind/i)) recommended.push(...problems['CSS']);
        });

        // Dedup and add generals if empty
        recommended = [...new Set(recommended)];
        if (recommended.length === 0) recommended = problems['General'];

        return recommended;
    };

    const handleRun = () => {
        setOutput('Running tests...\nTest Case 1: Passed\nTest Case 2: Passed\n\nResult: Success!');

        // Simple mock "solved" logic
        if (!localStorage.getItem(`solved_${selectedProblem.id}`)) {
            const newCount = stats.solvedCount + 1;
            setStats(prev => ({ ...prev, solvedCount: newCount }));
            localStorage.setItem('kodnest_solved_count', newCount);
            localStorage.setItem(`solved_${selectedProblem.id}`, 'true');
        }
    };

    const solvedList = getProblems();

    return (
        <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Coding Practice</h1>
                    <p className="mt-1 text-slate-500">Targeted challenges based on your analysis.</p>
                </div>
                <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg font-medium text-sm">
                    Solved: {stats.solvedCount}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Problem List */}
                <Card className="lg:col-span-1 h-[600px] overflow-hidden flex flex-col">
                    <CardHeader className="bg-slate-50 border-b border-slate-100 py-3">
                        <CardTitle className="text-sm font-bold flex items-center gap-2">
                            <BrainCircuit className="w-4 h-4 text-primary" /> Recommended for You
                        </CardTitle>
                    </CardHeader>
                    <div className="overflow-y-auto p-2 space-y-2 flex-1">
                        {solvedList.map((prob) => (
                            <div
                                key={prob.id}
                                onClick={() => setSelectedProblem(prob)}
                                className={`p-3 rounded-md cursor-pointer border transition-colors ${selectedProblem?.id === prob.id
                                        ? 'bg-indigo-50 border-indigo-200'
                                        : 'hover:bg-slate-50 border-transparent hover:border-slate-100'
                                    }`}
                            >
                                <div className="flex justify-between items-start">
                                    <h4 className={`font-semibold text-sm ${selectedProblem?.id === prob.id ? 'text-indigo-700' : 'text-slate-700'}`}>
                                        {prob.title}
                                    </h4>
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${prob.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                                            prob.difficulty === 'Medium' ? 'bg-amber-100 text-amber-700' :
                                                'bg-red-100 text-red-700'
                                        }`}>
                                        {prob.difficulty}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{prob.desc}</p>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Editor Area */}
                <Card className="lg:col-span-2 h-[600px] flex flex-col">
                    {selectedProblem ? (
                        <>
                            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                                <div>
                                    <h2 className="font-bold text-slate-900">{selectedProblem.title}</h2>
                                    <p className="text-sm text-slate-500">{selectedProblem.desc}</p>
                                </div>
                                <button
                                    onClick={handleRun}
                                    className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors text-sm font-medium"
                                >
                                    <Play className="w-4 h-4" /> Run Code
                                </button>
                            </div>

                            <div className="flex-1 bg-[#1e1e1e] p-4 font-mono text-sm overflow-hidden relative">
                                <textarea
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                    className="w-full h-full bg-transparent text-slate-300 outline-none resize-none"
                                    spellCheck="false"
                                />
                            </div>

                            <div className="h-40 bg-slate-900 border-t border-slate-700 p-4 font-mono text-xs text-slate-300 overflow-y-auto">
                                <div className="flex items-center gap-2 text-slate-400 mb-2 uppercase tracking-wider font-bold">
                                    <Terminal className="w-3 h-3" /> Console Output
                                </div>
                                <pre className="whitespace-pre-wrap">{output || 'Run your code to see output...'}</pre>
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400">
                            <Code className="w-16 h-16 mb-4 opacity-20" />
                            <p>Select a problem to start coding</p>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
};

export default Practice;
