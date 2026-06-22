function calculateAIScore(data) {
    const {
        cost,
        currentSavings,
        goalDelayMonths,
        riskLevel,
        healthScore
    } = data;

    let score = 100;

    // 1. Savings impact
    const savingsAfter = currentSavings - cost;
    const savingsImpact = (cost / currentSavings) * 100;

    if (savingsImpact > 80) score -= 40;
    else if (savingsImpact > 50) score -= 25;
    else score -= 10;

    // 2. Goal delay penalty
    if (goalDelayMonths > 12) score -= 30;
    else if (goalDelayMonths > 6) score -= 15;

    // 3. Risk level
    if (riskLevel === "High") score -= 30;
    else if (riskLevel === "Medium") score -= 15;

    // 4. Health score influence
    if (healthScore < 50) score -= 20;
    else if (healthScore < 70) score -= 10;

    // Clamp score
    score = Math.max(0, Math.min(100, score));

    return score;
}

function getDecision(score) {
    if (score >= 70) return "YOU CAN BUY";
    if (score >= 40) return "WAIT";
    return "DO NOT BUY";
}



module.exports = { calculateAIScore, getDecision };