const { calculateAIScore, getDecision } = require("../services/aiService");

exports.getRecommendation = async (req, res) => {
    try {
        const {
            itemName,
            cost,
            currentSavings,
            goalDelayMonths,
            riskLevel,
            healthScore
        } = req.body;

        const score = calculateAIScore({
            cost,
            currentSavings,
            goalDelayMonths,
            riskLevel,
            healthScore
        });

        const decision = getDecision(score);

        let recommendations = [];

        if (score < 40) {
            recommendations.push("Avoid this purchase for now");
            recommendations.push("Increase savings before buying");
        } else if (score < 70) {
            recommendations.push("Wait for better financial stability");
            recommendations.push("Consider cheaper alternatives");
        } else {
            recommendations.push("Your finances can handle this purchase");
        }

        res.json({
            success: true,
            data: {
                itemName,
                score,
                decision,
                recommendations
            }
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};