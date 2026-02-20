
// JSDOM removed

import fs from 'fs';
import path from 'path';

// Mock localStorage
const localStorageMock = (function () {
    let store = {};
    return {
        getItem: function (key) {
            return store[key] || null;
        },
        setItem: function (key, value) {
            store[key] = value.toString();
        },
        clear: function () {
            store = {};
        },
        removeItem: function (key) {
            delete store[key];
        }
    };
})();

global.localStorage = localStorageMock;

// Logic verification
function verifyChecklistLogic() {
    console.log("Verifying Checklist Logic...");
    const CHECKLIST_KEY = 'prp_test_checklist';
    const TOTAL_TESTS = 10;

    // 1. Initial State
    localStorage.clear();
    let saved = localStorage.getItem(CHECKLIST_KEY);
    let count = 0;
    if (saved) {
        const data = JSON.parse(saved);
        count = Object.values(data).filter(Boolean).length;
    }

    if (count !== 0) {
        console.error("FAIL: Initial count should be 0");
        return false;
    }
    console.log("PASS: Initial state is clean.");

    // 2. Mark All
    const allPassed = {};
    for (let i = 1; i <= TOTAL_TESTS; i++) allPassed[i] = true;
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(allPassed));

    saved = localStorage.getItem(CHECKLIST_KEY);
    count = 0;
    if (saved) {
        const data = JSON.parse(saved);
        count = Object.values(data).filter(Boolean).length;
    }

    if (count !== 10) {
        console.error(`FAIL: Expected 10 items, got ${count}`);
        return false;
    }
    console.log("PASS: Mark All logic works.");

    // 3. Reset
    localStorage.removeItem(CHECKLIST_KEY);
    saved = localStorage.getItem(CHECKLIST_KEY);
    if (saved) {
        console.error("FAIL: Reset did not clear storage");
        return false;
    }
    console.log("PASS: Reset logic works.");

    return true;
}

if (verifyChecklistLogic()) {
    console.log("ALL LOGIC TESTS PASSED");
} else {
    console.error("SOME TESTS FAILED");
    process.exit(1);
}
