const STORAGE_KEY = 'placement_history';

export const saveAssessment = (data) => {
    try {
        const existing = getHistory();
        const updated = [data, ...existing];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return true;
    } catch (e) {
        console.error('Error saving assessment', e);
        return false;
    }
};

export const updateAssessment = (updatedData) => {
    try {
        const existing = getHistory();
        const index = existing.findIndex(item => item.id === updatedData.id);

        if (index !== -1) {
            existing[index] = updatedData;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
            return true;
        }
        return false;
    } catch (e) {
        console.error('Error updating assessment', e);
        return false;
    }
};

export const getHistory = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) return [];

        const parsed = JSON.parse(data);
        if (!Array.isArray(parsed)) return [];

        // Simple validation to exclude corrupted entries
        return parsed.filter(item => item && item.id && item.createdAt);
    } catch (e) {
        console.error('Error getting history... Clearing corrupted data.', e);
        // Optional: clearHistory() if completely corrupt, but safer to just return []
        return [];
    }
};

export const getAssessment = (id) => {
    const history = getHistory();
    return history.find(item => item.id === id);
};

export const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
};
