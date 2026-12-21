const STORAGE_KEY = "random-arcade-records";

function getRecords() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
        return {};
    }
}

export function saveRecord(game, score) {
    const records = getRecords();

    if (!records[game]) {
        records[game] = {
            plays: 0,
            bestScore: null
        };
    }

    records[game].plays++;

    if (
        records[game].bestScore === null ||
        score < records[game].bestScore
    ) {
        records[game].bestScore = score;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function getRecord(game) {
    return getRecords()[game] || {
        plays: 0,
        bestScore: null
    };
}

export function getAllRecords() {
    return getRecords();
}

export function resetRecords() {
    localStorage.removeItem(STORAGE_KEY);
}
