import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { getHistory } from '../utils/storage';
import { BookOpen, Video, ExternalLink, Filter, Star } from 'lucide-react';

const Resources = () => {
    const [filter, setFilter] = useState('All');
    const [userRole, setUserRole] = useState(null);

    useEffect(() => {
        const history = getHistory();
        if (history.length > 0) {
            // Infer role from most recent analysis
            const role = history[0].role || '';
            if (role.match(/frontend|react|ui/i)) setUserRole('Frontend');
            else if (role.match(/backend|node|java/i)) setUserRole('Backend');
            else if (role.match(/data|sql/i)) setUserRole('Data');
        }
    }, []);

    const resources = [
        { id: 1, title: 'React Documentation', type: 'Docs', category: 'Frontend', url: 'https://react.dev', desc: 'The official React docs, rewritten with hooks first.' },
        { id: 2, title: 'Namaste JavaScript', type: 'Video', category: 'Frontend', url: 'https://youtube.com', desc: 'Deep dive into JS internals by Akshay Saini.' },
        { id: 3, title: 'NeetCode.io', type: 'Video', category: 'DSA', url: 'https://neetcode.io', desc: 'Best roadmap for LeetCode patterns.' },
        { id: 4, title: 'System Design Primer', type: 'Docs', category: 'Backend', url: 'https://github.com/donnemartin/system-design-primer', desc: 'The ultimate guide to scalable systems.' },
        { id: 5, title: 'CS50', type: 'Video', category: 'CS Basics', url: 'https://cs50.harvard.edu', desc: 'Harvard\'s intro to Computer Science.' },
        { id: 6, title: 'Tailwind CSS', type: 'Docs', category: 'Frontend', url: 'https://tailwindcss.com', desc: 'Utility-first CSS framework reference.' },
        { id: 7, title: 'SQLZoo', type: 'Docs', category: 'Data', url: 'https://sqlzoo.net', desc: 'Interactive SQL tutorials.' }
    ];

    const filteredResources = filter === 'All'
        ? resources
        : resources.filter(r => r.category === filter);

    return (
        <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold text-slate-900">Learning Library</h1>
                <p className="mt-2 text-slate-500 max-w-2xl mx-auto">
                    Curated resources to bridge your skill gaps.
                    {userRole && <span className="block mt-1 text-indigo-600 font-medium">✨ Personalized for {userRole} role</span>}
                </p>
            </div>

            {/* Filter Bar */}
            <div className="flex justify-center gap-2 mb-8 flex-wrap">
                {['All', 'Frontend', 'Backend', 'Data', 'DSA', 'CS Basics'].map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === cat
                                ? 'bg-slate-900 text-white shadow-md'
                                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredResources.map((res) => (
                    <Card key={res.id} className="hover:shadow-md transition-shadow group border-slate-200">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-2 rounded-lg ${res.type === 'Video' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                                    {res.type === 'Video' ? <Video className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
                                </div>
                                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider text-right">
                                    {res.category}
                                </span>
                            </div>

                            <h3 className="font-bold text-slate-900 text-lg mb-2 group-hover:text-primary transition-colors">
                                {res.title}
                            </h3>
                            <p className="text-sm text-slate-500 mb-6 line-clamp-2">
                                {res.desc}
                            </p>

                            <a
                                href={res.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                            >
                                Start Learning <ExternalLink className="w-3 h-3 ml-1" />
                            </a>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Resources;
