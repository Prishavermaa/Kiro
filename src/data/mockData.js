export const MOCK_ANALYSIS = {
    'react-vs-vue': {
        verdict: "It depends on your team's background.",
        summary: "React is ideal if you want flexibility and a massive hiring pool. Vue is perfect if you want a batteries-included framework that is easy to pick up.",
        winner_name: 'Tie',
        tradeoffs: [
            { aspect: 'Learning Curve', winner: 'Vue', comment: 'Separation of concerns (HTML/CSS/JS) makes Vue easier for beginners.' },
            { aspect: 'Ecosystem & Jobs', winner: 'React', comment: 'React has significantly more libraries and job openings globally.' },
            { aspect: 'Flexibility', winner: 'React', comment: 'React is unopinionated; you choose your router, state management, etc.' },
            { aspect: 'Performance', winner: 'Vue', comment: 'Vue 3s reactivity system is slightly more optimized out of the box.' }
        ]
    },
    'postgres-vs-mongodb': {
        verdict: "Structure vs. Flexibility.",
        summary: "Choose PostgreSQL for relational data and transactions. Choose MongoDB for rapid prototyping with unstructured data.",
        winner_name: 'Postgres',
        tradeoffs: [
            { aspect: 'Data Integrity', winner: 'Postgres', comment: 'ACID compliance is first-class in Postgres.' },
            { aspect: 'Schema Flexibility', winner: 'MongoDB', comment: 'Schemaless documents allow for rapid iteration without migrations.' },
            { aspect: 'Complex Queries', winner: 'Postgres', comment: 'SQL Joins and aggregations are powerful for complex reporting.' }
        ]
    }
};

// Helper to normalize strings for key matching
const normalize = (str) => (str || '').toLowerCase().replace(/[^a-z0-9]/g, '');

export const getAnalysis = (opt1Raw, opt2Raw, contextRaw) => {
    const op1 = normalize(opt1Raw);
    const op2 = normalize(opt2Raw);

    // Try to find exact matches in our curated list
    const key1 = `${op1}-vs-${op2}`;
    const key2 = `${op2}-vs-${op1}`;

    const exactMatch = MOCK_ANALYSIS[key1] || MOCK_ANALYSIS[key2];

    if (exactMatch) {
        // Simulate context awareness for specific hardcoded scenarios
        if (contextRaw && contextRaw.toLowerCase().includes('startup') && (op1.includes('mongo') || op2.includes('mongo'))) {
            return {
                ...exactMatch,
                verdict: "MongoDB might be faster to start with.",
                summary: "For a startup, skipping schema migrations with MongoDB can speed up initial dev, though Postgres is safer long-term."
            };
        }
        return exactMatch;
    }

    // DYNAMIC FALLBACK:
    // If no exact match, generate a plausible template response.
    // This maintains the illusion of intelligence for the demo.

    const contextLower = contextRaw ? contextRaw.toLowerCase() : "";
    const isSpeed = contextLower.includes('fast') || contextLower.includes('speed') || contextLower.includes('startup');
    const isScale = contextLower.includes('scale') || contextLower.includes('enterprise') || contextLower.includes('large');

    // Randomly assign roles for the template to feel dynamic
    const winner = Math.random() > 0.5 ? opt1Raw : opt2Raw;
    const loser = winner === opt1Raw ? opt2Raw : opt1Raw;

    let verdict = "A close call, but nuances matter.";
    let summary = `Both ${opt1Raw} and ${opt2Raw} are strong contenders. ${opt1Raw} tends to excel in specific implementations, whereas ${opt2Raw} offers different architectural benefits.`;

    if (isSpeed) {
        verdict = `${winner} often favors rapid iteration.`;
        summary = `Given your focus on speed/startups, ${winner} typically allows for faster boilerplate setup compared to ${loser}.`;
    } else if (isScale) {
        verdict = `${loser} might scale more traditionally.`; // Just mixing it up
        summary = `For enterprise scale, reliability is key. ${opt1Raw} and ${opt2Raw} both have enterprise support, but check their LTS policies.`;
    }

    return {
        verdict: verdict,
        summary: summary,
        winner_name: winner,
        tradeoffs: [
            {
                aspect: 'Community Support',
                winner: opt1Raw,
                comment: `${opt1Raw} has a very active community which is crucial for resolving edge cases.`
            },
            {
                aspect: 'Integration Ease',
                winner: opt2Raw,
                comment: `${opt2Raw} often integrates more smoothly into existing bespoke workflows.`
            },
            {
                aspect: 'Long-term Maintenance',
                winner: isSpeed ? loser : winner,
                comment: isSpeed ? `${loser} might be stricter, preventing technical debt later.` : `${winner} has proven stability over time.`
            }
        ]
    };
};
