import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Progress } from '../components/ui/Progress';
import {
    ResponsiveContainer,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Radar
} from 'recharts';
import { PlayCircle, CheckCircle, Calendar, ArrowRight, LayoutDashboard } from 'lucide-react';
import { saveAssessment, getHistory } from '../utils/storage';
import { useNavigate } from 'react-router-dom';

const DashboardHome = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        averageScore: 0,
        totalAssessments: 0,
        skillDistribution: [],
        upcoming: [],
        recentActivity: []
    });

    useEffect(() => {
        let history = getHistory();

        // Auto-seed demo data if empty
        if (history.length === 0) {
            const demoData = {
                id: 'demo-init',
                role: 'Frontend Developer',
                company: 'TechCorp (Demo)',
                createdAt: new Date().toISOString(),
                baseScore: 65,
                readinessScore: 65,
                extractedSkills: {
                    'DSA': ['Arrays', 'Trees', 'DP'],
                    'Sys Design': ['Scalability', 'Databases'],
                    'Comm': ['Mock Interview'],
                    'Resume': ['Formatting', 'Impact'],
                    'Aptitude': ['Logical Reasoning']
                },
                skillConfidenceMap: {
                    'DSA': 'know',
                    'Sys Design': 'practice',
                    'Comm': 'know',
                    'Startups': 'practice'
                },
                checklist: {
                    round1: ['Review Resume', 'Prepare Intro'],
                    round2: ['React Hooks Deep Dive', 'JS Event Loop'],
                    round3: ['Build Portfolio Site'],
                    round4: ['Mock HR Interview']
                },
                plan: [
                    { day: 1, topic: 'Foundations', focus: 'JS ES6+ Features' },
                    { day: 2, topic: 'Frontend Core', focus: 'React State Management' },
                    { day: 3, topic: 'Styling', focus: 'Tailwind CSS Grid/Flex' },
                    { day: 4, topic: 'Testing', focus: 'Unit Testing with Jest' },
                    { day: 5, topic: 'System Design', focus: 'Component Architecture' },
                    { day: 6, topic: 'Mock', focus: 'Frontend Interview Questions' },
                    { day: 7, topic: 'Review', focus: 'Final Polish' }
                ],
                questions: [
                    'Explain the Virtual DOM.',
                    'What is the difference between let, const, and var?',
                    'How does React handle state updates?'
                ]
            };
            saveAssessment(demoData);
            history = [demoData];
        }

        // 1. Calculate Average Score
        const totalScore = history.reduce((acc, curr) => acc + (curr.readinessScore || 0), 0);
        const averageScore = history.length > 0 ? Math.round(totalScore / history.length) : 0;

        // 2. Aggregate Skills for Radar Chart (Average Score per Category)
        // 2. Aggregate Skills for Radar Chart (Fixed 5 Categories for Pentagon Shape)
        const RADAR_CATEGORIES = ['DSA', 'Sys Design', 'Comm', 'Resume', 'Aptitude'];

        // Initialize stats for fixed categories
        const categoryStats = RADAR_CATEGORIES.reduce((acc, cat) => ({
            ...acc,
            [cat]: { totalScore: 0, count: 0 }
        }), {});

        history.forEach(item => {
            const score = item.readinessScore || 0;
            const skills = item.extractedSkills || {};

            // Direct mapping logic
            Object.keys(skills).forEach(category => {
                let targetCat = category;

                // Mappings for backward compatibility
                if (category === 'Core CS') targetCat = 'DSA';
                if (category === 'Web' || category === 'System Design') targetCat = 'Sys Design';
                if (category === 'Languages' || category === 'Communication') targetCat = 'Comm';
                if (category === 'Resume Building') targetCat = 'Resume';

                if (categoryStats[targetCat]) {
                    categoryStats[targetCat].totalScore += score;
                    categoryStats[targetCat].count += 1;
                }
            });
        });

        const skillData = RADAR_CATEGORIES.map(subject => {
            const stat = categoryStats[subject];
            const value = stat.count > 0 ? Math.round(stat.totalScore / stat.count) : 0;

            return {
                subject,
                A: value,
                fullMark: 100
            };
        });

        // Fallback data if empty
        const finalSkillData = skillData.length > 0 ? skillData : [
            { subject: 'No Data', A: 0, fullMark: 100 }
        ];

        // 3. Recent Assessments
        const recent = history.slice(0, 3);

        setStats({
            averageScore,
            totalAssessments: history.length,
            skillDistribution: finalSkillData,
            recentActivity: recent
        });

    }, []);

    // Data for Weekly Goals (Last 7 days) - Keeping static for now as we don't track daily activity yet
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const activity = [true, true, false, true, true, false, false];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                    <p className="mt-1 text-slate-500">Overview of your placement readiness.</p>
                </div>
                <div className="text-sm text-slate-500">
                    Last updated: Just now
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* 1. Overall Readiness */}
                <Card className="flex flex-col items-center justify-center text-center">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-medium text-slate-700">Overall Readiness</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="relative flex items-center justify-center p-4">
                            <svg className="w-40 h-40 transform -rotate-90">
                                <circle
                                    cx="80"
                                    cy="80"
                                    r="70"
                                    stroke="#e2e8f0"
                                    strokeWidth="12"
                                    fill="transparent"
                                />
                                <circle
                                    cx="80"
                                    cy="80"
                                    r="70"
                                    stroke={stats.averageScore >= 70 ? "#16a34a" : stats.averageScore >= 50 ? "#d97706" : "#dc2626"}
                                    strokeWidth="12"
                                    fill="transparent"
                                    strokeDasharray={440}
                                    strokeDashoffset={440 - (440 * stats.averageScore) / 100}
                                    strokeLinecap="round"
                                    className="transition-all duration-1000 ease-out"
                                />
                            </svg>
                            <div className="absolute flex flex-col items-center justify-center">
                                <span className={`text-4xl font-bold ${stats.averageScore >= 70 ? "text-green-600" : stats.averageScore >= 50 ? "text-amber-600" : "text-red-600"}`}>
                                    {stats.averageScore}
                                </span>
                                <span className="text-xs font-medium text-slate-500 uppercase tracking-wide mt-1">/ 100</span>
                            </div>
                        </div>
                        <p className="text-sm text-slate-500 mt-2">Average Readiness Score</p>
                        <p className="text-xs text-slate-400">Based on {stats.totalAssessments} analysis reports</p>
                    </CardContent>
                </Card>

                {/* 2. Skill Breakdown */}
                <Card className="col-span-1 md:col-span-1 lg:col-span-1">
                    <CardHeader className="pb-0">
                        <CardTitle className="text-lg font-medium text-slate-700">Skill Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={stats.skillDistribution}>
                                <PolarGrid stroke="#e2e8f0" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar
                                    name="Skills"
                                    dataKey="A"
                                    stroke="hsl(245, 58%, 51%)"
                                    fill="hsl(245, 58%, 51%)"
                                    fillOpacity={0.3}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* 3. Continue Practice */}
                <Card className="flex flex-col justify-between">
                    <CardHeader>
                        <CardTitle className="text-lg font-medium text-slate-700">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <button
                            onClick={() => navigate('/dashboard/assessments')}
                            className="w-full flex items-center justify-between p-4 bg-indigo-50 rounded-lg text-primary hover:bg-indigo-100 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <LayoutDashboard className="w-5 h-5" />
                                <span className="font-medium">New Analysis</span>
                            </div>
                            <ArrowRight className="w-4 h-4" />
                        </button>

                        <div className="pt-4 border-t border-slate-100">
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-slate-600">Plan Completion</span>
                                <span className="font-medium text-slate-900">30%</span>
                            </div>
                            <Progress value={30} className="h-2" />
                        </div>
                    </CardContent>
                </Card>

                {/* 4. Weekly Goals (Static for now) */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg font-medium text-slate-700">Weekly Consistency</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex justify-between">
                            {days.map((day, i) => (
                                <div key={i} className="flex flex-col items-center gap-1">
                                    <div
                                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${activity[i]
                                            ? 'bg-primary text-white'
                                            : 'bg-slate-100 text-slate-400'
                                            }`}
                                    >
                                        {activity[i] && <CheckCircle className="w-4 h-4" />}
                                        {!activity[i] && day}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="text-xs text-center text-slate-500">You are consistent! Keep it up.</p>
                    </CardContent>
                </Card>

                {/* 5. Recent Assessments */}
                <Card className="col-span-1 md:col-span-2 lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-lg font-medium text-slate-700">Recent Assessments</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {stats.recentActivity.length > 0 ? (
                                stats.recentActivity.map((item, i) => (
                                    <div key={item.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 cursor-pointer" onClick={() => navigate('/dashboard/assessments')}>
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-indigo-50 rounded-lg text-primary">
                                                <Calendar className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-slate-900">{item.role || 'Job Analysis'}</h4>
                                                <p className="text-sm text-slate-500">{item.company || 'Unknown Company'} • {new Date(item.createdAt).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${item.readinessScore >= 70 ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                                Score: {item.readinessScore}
                                            </span>
                                            <ArrowRight className="w-4 h-4 text-slate-400" />
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8 text-slate-400">
                                    No assessments yet. Start your first analysis!
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default DashboardHome;
