const API_KEY = process.env.PERSPECTIVE_API_KEY;

async function analyzeMessage(text) {

    const response = await fetch(
        `https://commentanalyzer.googleapis.com/v1alpha1/comments:analyze?key=${API_KEY}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                comment: { text },
                languages: ["pt"],
                requestedAttributes: {
                    TOXICITY: {},
                    INSULT: {},
                    PROFANITY: {},
                    THREAT: {},
                    IDENTITY_ATTACK: {}
                },
                doNotStore: true
            })
        }
    );

    if (!response.ok) {
        throw new Error("Erro ao consultar a Perspective API");
    }

    const data = await response.json();

    return {
        toxicity: data.attributeScores.TOXICITY.summaryScore.value,
        insult: data.attributeScores.INSULT.summaryScore.value,
        profanity: data.attributeScores.PROFANITY.summaryScore.value,
        threat: data.attributeScores.THREAT.summaryScore.value,
        identityAttack: data.attributeScores.IDENTITY_ATTACK.summaryScore.value
    };
}

module.exports = {
    analyzeMessage
};