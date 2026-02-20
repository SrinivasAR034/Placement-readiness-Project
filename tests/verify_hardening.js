
import { analyzeJobDescription } from '../src/utils/jobAnalysis.js';

console.log("Starting Hardening Verification...");

// Test 1: Schema Structure using a minimal valid JD
const shortJD = "This is a role for a software engineer. We need someone who can code and think.";
const result1 = analyzeJobDescription(shortJD, "TestCo", "Dev");

const requiredKeys = [
    'id', 'createdAt', 'updatedAt', 'company', 'role', 'jdText',
    'extractedSkills', 'skillConfidenceMap', 'baseScore', 'finalScore',
    'companyProfile', 'roundMapping', 'checklist', 'plan7Days', 'questions'
];

const missingKeys = requiredKeys.filter(key => !(key in result1));

if (missingKeys.length > 0) {
    console.error("FAILED Test 1: Missing keys in result:", missingKeys);
    process.exit(1);
} else {
    console.log("PASSED Test 1: Schema keys present.");
}

// Test 2: Fallback Skills
// The JD above has no specific tech keywords, so it should trigger 'other' fallback
if (result1.extractedSkills.other && result1.extractedSkills.other.length > 0) {
    console.log("PASSED Test 2: Fallback skills populated:", result1.extractedSkills.other);
} else {
    console.error("FAILED Test 2: Fallback skills missing.");
    process.exit(1);
}

// Test 3: Standard Skill Extraction
const techJD = "We need a React and Node.js developer with SQL knowledge.";
const result2 = analyzeJobDescription(techJD, "TechCo", "Full Stack");

if (result2.extractedSkills.web.includes('react') && result2.extractedSkills.web.includes('node.js')) {
    console.log("PASSED Test 3: Tech skills extracted:", result2.extractedSkills.web);
} else {
    console.error("FAILED Test 3: Tech skills not extracted correctly.");
    process.exit(1);
}

// Test 4: Check New Field Names
if (Array.isArray(result2.plan7Days)) {
    console.log("PASSED Test 4: plan7Days is array.");
} else {
    console.error("FAILED Test 4: plan7Days is NOT array.");
    process.exit(1);
}

if (Array.isArray(result2.roundMapping)) {
    console.log("PASSED Test 5: roundMapping is array.");
} else {
    console.error("FAILED Test 5: roundMapping is NOT array.");
    process.exit(1);
}

console.log("ALL HARDENING TESTS PASSED.");
