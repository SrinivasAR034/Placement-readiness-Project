export const analyzeJobDescription = (jdText, company, role) => {
    const lowerJD = jdText.toLowerCase();

    // 1. Skill Extraction
    const categories = {
        'coreCS': ['dsa', 'oop', 'dbms', 'os', 'networks', 'operating systems', 'computer networks', 'data structures', 'algorithms'],
        'languages': ['java', 'python', 'javascript', 'typescript', 'c\\+\\+', 'c#', 'golang', 'ruby', 'swift', 'kotlin'],
        'web': ['react', 'next.js', 'node.js', 'express', 'rest', 'graphql', 'html', 'css', 'tailwind', 'redux'],
        'data': ['sql', 'mongodb', 'postgresql', 'mysql', 'redis', 'nosql', 'firebase'],
        'cloud': ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'ci/cd', 'linux', 'git', 'jenkins'],
        'testing': ['selenium', 'cypress', 'playwright', 'junit', 'pytest', 'jest']
    };

    // Initialize with empty arrays to Ensure Schema
    const extractedSkills = {
        coreCS: [],
        languages: [],
        web: [],
        data: [],
        cloud: [],
        testing: [],
        other: [] // Fallback category
    };

    let totalCategoriesDetected = 0;

    for (const [category, keywords] of Object.entries(categories)) {
        const found = keywords.filter(keyword => {
            try {
                // Use regex for boundary check where safe, fallback for symbols
                if (['c++', 'c#', 'c\\+\\+'].includes(keyword)) return lowerJD.includes(keyword.replace('\\', ''));
                const regex = new RegExp(`\\b${keyword}\\b`, 'i');
                return regex.test(lowerJD) || lowerJD.includes(keyword);
            } catch (e) {
                return lowerJD.includes(keyword);
            }
        });

        if (found.length > 0) {
            extractedSkills[category] = found;
            totalCategoriesDetected++;
        }
    }

    // Default Behavior if no skills detected
    if (totalCategoriesDetected === 0) {
        extractedSkills.other = ["Communication", "Problem solving", "Basic coding", "Projects"];
    }

    // 2. Readiness Score
    let score = 35; // Base score
    score += Math.min(totalCategoriesDetected * 10, 40); // Max 40 for wide coverage
    if (company && company.length > 1) score += 5;
    if (role && role.length > 1) score += 5;
    if (jdText.length > 500) score += 15;
    score = Math.min(score, 100);

    // 3. Generate Artifacts
    const skillConfidenceMap = {};
    Object.values(extractedSkills).flat().forEach(skill => {
        skillConfidenceMap[skill] = 'practice';
    });

    const companyProfile = estimateCompanyProfile(company, jdText);
    const roundMapping = generateRoundFlow(companyProfile, extractedSkills, role); // Mapped to requested name
    const checklist = generateChecklist(extractedSkills, role, roundMapping);
    const plan7Days = generatePlan(extractedSkills, role); // Mapped to requested name
    const questions = generateQuestions(extractedSkills, role);

    const now = new Date().toISOString();

    return {
        id: Date.now().toString(),
        createdAt: now,
        updatedAt: now,
        company: company || "",
        role: role || "",
        jdText,
        extractedSkills,
        skillConfidenceMap,
        baseScore: score,
        finalScore: score, // Initially same as base
        companyProfile,
        roundMapping, // Renamed from roundFlow
        checklist,
        plan7Days, // Renamed from plan
        questions
    };
};

// --- New Logic: Company Intelligence ---

const estimateCompanyProfile = (companyName, jdText) => {
    const lowerName = (companyName || '').toLowerCase();
    const lowerJD = (jdText || '').toLowerCase();

    // 1. Size Heuristics
    const enterpriseList = ['google', 'amazon', 'microsoft', 'meta', 'apple', 'netflix', 'tcs', 'infosys', 'wipro', 'accenture', 'capgemini', 'deloitte', 'ibm', 'oracle', 'salesforce', 'adobe', 'uber', 'linkedin'];
    const isEnterprise = enterpriseList.some(e => lowerName.includes(e));

    let size = 'Startup'; // Default
    if (isEnterprise) size = 'Enterprise';
    else if (lowerJD.includes('mnc') || lowerJD.includes('global') || lowerJD.includes('fortune 500')) size = 'Enterprise';
    else if (lowerJD.includes('mid-size') || lowerJD.includes('established') || lowerJD.includes('series b') || lowerJD.includes('series c')) size = 'Mid-Size';

    // 2. Industry Heuristics
    let industry = 'Technology Services';
    if (lowerJD.includes('fintech') || lowerJD.includes('bank') || lowerJD.includes('financial')) industry = 'FinTech';
    else if (lowerJD.includes('health') || lowerJD.includes('medical') || lowerJD.includes('pharma')) industry = 'HealthTech';
    else if (lowerJD.includes('ecommerce') || lowerJD.includes('retail') || lowerJD.includes('shopping')) industry = 'E-Commerce';
    else if (lowerJD.includes('saas') || lowerJD.includes('cloud')) industry = 'SaaS Product';

    // 3. Hiring Focus
    let hiringFocus = 'Practical Coding & Dev Quality';
    if (size === 'Enterprise') hiringFocus = 'DSA, System Design & Core CS Fundamentals';
    if (size === 'Mid-Size') hiringFocus = 'Balance of DSA & Framework Depth';

    return {
        name: companyName || 'Unknown Company',
        size,
        industry,
        hiringFocus
    };
};

// --- New Logic: Round Mapping ---

const generateRoundFlow = (companyProfile, skills, role) => {
    const rounds = [];
    const isEnterprise = companyProfile.size === 'Enterprise';
    const isIntern = role && /intern|fresher|trainee/i.test(role);

    // Round 1: Screening / OA
    if (isEnterprise) {
        rounds.push({
            stage: 'Round 1',
            title: 'Online Assessment (OA)',
            type: 'test',
            description: 'Automated test covering DSA (2-3 problems) and Aptitude.',
            whyItMatters: 'Filters thousands of applicants. Speed and accuracy are key.'
        });
    } else {
        rounds.push({
            stage: 'Round 1',
            title: 'Resume Shortlist & Screening',
            type: 'screening',
            description: 'Recruiter call to check culture fit and basic experience.',
            whyItMatters: 'Ensures your profile aligns with their immediate needs.'
        });
    }

    // Round 2: Technical Loop 1
    if (isEnterprise) {
        rounds.push({
            stage: 'Round 2',
            title: 'Technical Interview I (DSA)',
            type: 'code',
            description: 'Live coding session focusing on Data Structures & Algorithms.',
            whyItMatters: 'Tests your problem-solving process and code efficiency.'
        });
    } else {
        rounds.push({
            stage: 'Round 2',
            title: 'Technical Task / Machine Coding',
            type: 'code',
            description: 'Take-home assignment or live pair programming on a real feature.',
            whyItMatters: 'Startups value "can you build this?" over abstract theory.'
        });
    }

    // Round 3: Technical Loop 2 (Skill/System)
    if (isEnterprise && !isIntern) {
        rounds.push({
            stage: 'Round 3',
            title: 'Technical Interview II (System Design)',
            type: 'design',
            description: 'High-Level Design (HLD) or Low-Level Design (LLD) based on seniority.',
            whyItMatters: 'Evaluates ability to build scalable and maintainable systems.'
        });
    } else if (skills['Web'] || skills['Mobile']) {
        rounds.push({
            stage: 'Round 3',
            title: 'Framework Deep Dive',
            type: 'tech',
            description: `In-depth questions on ${skills['Web'] ? 'React/Node' : 'your stack'} and best practices.`,
            whyItMatters: 'Verifies you have deep knowledge of the tools you use daily.'
        });
    } else {
        rounds.push({
            stage: 'Round 3',
            title: 'CS Fundamentals & Logic',
            type: 'tech',
            description: 'Discussions on DBs, OS, and core logic puzzles.',
            whyItMatters: 'Tests strong engineering foundations.'
        });
    }

    // Round 4: Managerial / HR
    rounds.push({
        stage: 'Round 4',
        title: 'Managerial / Culture Fit',
        type: 'hr',
        description: 'Behavioral questions (STAR method) and team fit assessment.',
        whyItMatters: 'Determines if you are a good long-term addition to the team.'
    });

    return rounds;
};

const generateChecklist = (skills, role, roundMapping) => {
    // Skills are now camelCase: coreCS, languages, web, data...
    const hasResult = (cat) => skills[cat] && skills[cat].length > 0;
    const isIntern = role && /intern|fresher|trainee/i.test(role);
    const isSenior = role && /senior|lead|principal|architect/i.test(role);

    return {
        round1: [
            isIntern ? 'Practice Aptitude (Time & Work, Profit & Loss)' : 'Review Resume Projects & Metrics',
            'Prepare "Tell me about yourself" introduction',
            isSenior ? 'Prepare System Design Portfolio' : 'Brush up on basic Communication Etiquette',
            'Research Company Values'
        ],
        round2: [
            hasResult('coreCS') ? `Revise Deep Dive: ${skills['coreCS'][0]}` : 'Brush up on Basic CS Fundamentals',
            hasResult('languages') ? `Live Coding in ${skills['languages'][0]} (Strings/Arrays)` : 'Solve 5 Easy LeetCode Problems',
            isSenior ? 'Review Distributed Systems Concepts' : 'Review Time Complexity Analysis',
            'Practice 2 Medium DSA Problems'
        ],
        round3: [
            hasResult('web') ? 'Prepare Project Architecture Diagram' : 'List Top 3 Projects on Resume',
            hasResult('data') ? `Review SQL Joins and ${skills['data'][0]} internals` : 'Review Database Normalization',
            isSenior ? 'System Design: Scalability & Reliability' : 'OOPS Design Principles (SOLID)',
            'Mock Explain Your Code to an Interviewer'
        ],
        round4: [
            'Prepare 3 Strategic Questions for the Interviewer',
            isIntern ? 'Research Company Freshers Program' : 'Prepare Salary Negotiation Strategy',
            'Practice STAR Method for Behavioral Questions',
            'Review Cultural Fit & Leadership Principles'
        ]
    };
};

const generatePlan = (skills, role) => {
    const plan = [];
    const addDay = (day, topic, focus) => plan.push({ day, topic, focus });

    const isFrontend = role && /frontend|react|angular|vue|ui|ux/i.test(role);
    const isBackend = role && /backend|node|java|python|golang|api/i.test(role);
    const isData = role && /data|sql|analyst|engineer/i.test(role);

    // Day 1: Foundation
    addDay(1, 'Basics & Aptitude', 'Quant, Logical Reasoning, and Resume Polish');

    // Day 2: Core Tech (Dynamic based on role/skills)
    let day2Topic = 'Core CS Fundamentals';
    let day2Focus = 'OS, DBMS, Networks';

    if (skills['coreCS'] && skills['coreCS'].length > 0) {
        day2Focus = `Deep dive: ${skills['coreCS'].slice(0, 3).join(', ')}`;
    } else if (isFrontend) {
        day2Topic = 'Frontend Architecture';
        day2Focus = 'Browsers, DOM, HTTP/HTTPS, Web Performance';
    } else if (isBackend) {
        day2Topic = 'Backend Architecture';
        day2Focus = 'API Design, scalability, load balancing';
    } else if (isData) {
        day2Topic = 'Data Engineering Basics';
        day2Focus = 'ETL pipelines, Warehousing concepts';
    }
    addDay(2, day2Topic, day2Focus);

    // Day 3: Problem Solving
    const lang = (skills['languages'] && skills['languages'].length > 0)
        ? skills['languages'][0]
        : (isFrontend ? 'JavaScript' : (isData ? 'Python' : 'Java'));
    addDay(3, 'DSA & Problem Solving', `Solve 5 medium problems in ${lang} (Arrays/Strings focus)`);

    // Day 4: Specific Stack Deep Dive
    let day4Topic = 'Advanced Topics';
    let day4Focus = 'System Design Basics';
    if (skills['web'] && skills['web'].length > 0) {
        day4Topic = 'Web Technologies';
        day4Focus = `Mastery in: ${skills['web'].slice(0, 4).join(', ')}`;
    } else if (skills['data'] && skills['data'].length > 0) {
        day4Topic = 'Data & Databases';
        day4Focus = `Complex queries in: ${skills['data'].join(', ')}`;
    } else if (skills['cloud'] && skills['cloud'].length > 0) {
        day4Topic = 'Cloud Architecture';
        day4Focus = `Hands-on with: ${skills['cloud'].join(', ')}`;
    }
    addDay(4, day4Topic, day4Focus);

    // Day 5: Project & Design
    let day5Focus = 'HLD/LLD Basics';
    if (skills['testing'] && skills['testing'].length > 0) {
        day5Focus += ` & Testing strategies (${skills['testing'][0]})`;
    }
    if (isFrontend) day5Focus = 'Component Design & State Management Patterns';
    addDay(5, 'Project & System Design', day5Focus);

    // Day 6 & 7
    addDay(6, 'Mock Interviews', 'Peer mock or AI-based mock interview session');
    addDay(7, 'Final Revision', 'Review weak areas, HR questions, and rest');

    return plan;
};

const generateQuestions = (skills, role) => {
    let questions = [];

    // Tech specific (Priority)
    if (skills['coreCS']) {
        if (skills['coreCS'].includes('dbms')) questions.push('Explain ACID properties and Isolation levels.');
        if (skills['coreCS'].includes('os')) questions.push('Explain Virtual Memory and Paging.');
        if (skills['coreCS'].includes('networks')) questions.push('What happens when you type a URL in the browser?');
    }

    if (skills['web']) {
        if (skills['web'].includes('react')) {
            questions.push('What is the difference between useEffect and useLayoutEffect?');
            questions.push('Explain Context API vs Redux.');
        }
        if (skills['web'].includes('node.js')) questions.push('Explain Streams and Buffers in Node.js.');
        if (skills['web'].includes('typescript')) questions.push('Difference between Interface and Type in TS.');
    }

    if (skills['data']) {
        if (skills['data'].includes('sql')) questions.push('Write a query to find the 2nd highest salary.');
        questions.push('Explain Sharding vs Partitioning.');
    }

    if (skills['languages']) {
        const lang = skills['languages'][0] || 'Java';
        questions.push(`What are the memory management techniques in ${lang}?`);
        questions.push(`Explain the concept of closures/decorators in ${lang}.`);
    }

    // Role Based
    if (role && /frontend/i.test(role)) {
        questions.push('Explain the Critical Rendering Path.');
        questions.push('How do you optimize website performance?');
    }

    // Generic Fillers (Shuffle these)
    const genericFillers = [
        'Tell me about a time you had a conflict with a coworker.',
        'Why do you want to join our company?',
        'Describe your most challenging technical problem.',
        'Where do you see yourself in 3 years?',
        'How do you handle tight deadlines?',
        'Explain a complex topic to a 5-year-old.'
    ].sort(() => 0.5 - Math.random()); // Shuffle

    // Merge and Slice
    questions = [...questions, ...genericFillers];
    return questions.slice(0, 10);
};
