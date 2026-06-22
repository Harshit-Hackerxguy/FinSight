function calculateHealthScore(
    savings,
    income,
    expenses
){

    let score = 100;

    const emergencyMonths =
        savings / expenses;

    if(emergencyMonths < 3)
        score -= 30;

    else if(emergencyMonths < 6)
        score -= 15;

    if(expenses > income)
        score -= 20;

    return Math.max(score,0);
}

module.exports = calculateHealthScore;