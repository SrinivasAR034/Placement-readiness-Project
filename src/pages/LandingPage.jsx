import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, Video, BarChart3, CheckCircle } from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            {/* Hero Section */}
            <header className="bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <CheckCircle className="h-8 w-8 text-primary" />
                        <span className="text-xl font-bold text-slate-900">Placement Prep</span>
                    </div>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
                    >
                        Log In
                    </button>
                </div>
            </header>

            <main className="flex-grow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
                    <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight sm:text-6xl mb-6">
                        Ace Your <span className="text-primary">Placement</span>
                    </h1>
                    <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto mb-10">
                        Practice, assess, and prepare for your dream job with our comprehensive placement readiness platform.
                    </p>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
                    >
                        Get Started
                    </button>
                </div>

                {/* Features Grid */}
                <section className="bg-white py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
                            {/* Feature 1 */}
                            <div className="flex flex-col items-center text-center">
                                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 text-primary mb-6">
                                    <Code className="h-8 w-8" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">Practice Problems</h3>
                                <p className="text-slate-600">
                                    Solve real-world coding challenges and build your technical problem-solving skills.
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="flex flex-col items-center text-center">
                                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 text-primary mb-6">
                                    <Video className="h-8 w-8" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">Mock Interviews</h3>
                                <p className="text-slate-600">
                                    Simulate interview scenarios with AI-driven feedback to boost your confidence.
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div className="flex flex-col items-center text-center">
                                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 text-primary mb-6">
                                    <BarChart3 className="h-8 w-8" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">Track Progress</h3>
                                <p className="text-slate-600">
                                    Visualize your growth with detailed analytics and performance insights.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400">
                    <p>&copy; {new Date().getFullYear()} Placement Prep Platform. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
