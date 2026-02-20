import React, { useState } from 'react';
import './Shell.css';
import { Button } from '../ui/Button';

export const Shell = ({
    children,
    projectName = "KodNest Premium Build System",
    stepCurrent = 1,
    stepTotal = 5,
    status = "In Progress",
    contextTitle,
    contextSubtitle,
    secondaryPanelContent
}) => {
    const [proofs, setProofs] = useState({
        uiBuilt: false,
        logicWorking: false,
        testPassed: false,
        deployed: false
    });

    const toggleProof = (key) => {
        setProofs(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    return (
        <div className="shell-container">
            {/* Top Bar */}
            <header className="shell-top-bar">
                <div className="shell-project-name">{projectName}</div>
                <div className="shell-progress">
                    Step {stepCurrent} / {stepTotal}
                </div>
                <div className="shell-status">
                    <span className={`status-badge status-${status.toLowerCase().replace(' ', '-')}`}>
                        {status}
                    </span>
                </div>
            </header>

            {/* Context Header */}
            <section className="shell-context-header">
                <h1>{contextTitle}</h1>
                <p>{contextSubtitle}</p>
            </section>

            {/* Main Content Area */}
            <main className="shell-main">
                <div className="shell-workspace">
                    {children}
                </div>
                <aside className="shell-secondary-panel">
                    {secondaryPanelContent}
                </aside>
            </main>

            {/* Proof Footer */}
            <footer className="shell-footer">
                <div className="proof-checklist">
                    <label className="proof-item">
                        <input
                            type="checkbox"
                            checked={proofs.uiBuilt}
                            onChange={() => toggleProof('uiBuilt')}
                        />
                        <span>UI Built</span>
                    </label>
                    <label className="proof-item">
                        <input
                            type="checkbox"
                            checked={proofs.logicWorking}
                            onChange={() => toggleProof('logicWorking')}
                        />
                        <span>Logic Working</span>
                    </label>
                    <label className="proof-item">
                        <input
                            type="checkbox"
                            checked={proofs.testPassed}
                            onChange={() => toggleProof('testPassed')}
                        />
                        <span>Test Passed</span>
                    </label>
                    <label className="proof-item">
                        <input
                            type="checkbox"
                            checked={proofs.deployed}
                            onChange={() => toggleProof('deployed')}
                        />
                        <span>Deployed</span>
                    </label>
                </div>
                <div className="proof-actions">
                    {/* Placeholder for finish action */}
                    <Button variant="ghost" disabled={!Object.values(proofs).every(Boolean)}>Complete Step</Button>
                </div>
            </footer>
        </div>
    );
};
