const supabase = require("../config/supabase");

exports.getDashboard = async (req, res) => {

    console.log("REQ USER:", req.user);
    try {
        const userId = req.user.id;

        // Get profile
        const { data: profile } = await supabase
            .from("profiles")
            .select("*")
            .eq("user_id", userId)
            .single();

        // Get goals
        const { data: goals } = await supabase
            .from("goals")
            .select("*")
            .eq("user_id", userId);

        if (!profile) {
            return res.status(404).json({
                success: false,
                error: "Profile not found"
            });
        }

        // 🧠 HEALTH SCORE LOGIC
        const savingsRate =
            (profile.current_savings / (profile.monthly_income * 12)) * 100;

        let healthScore = 50;

        if (savingsRate > 50) healthScore += 30;
        else if (savingsRate > 20) healthScore += 20;
        else healthScore += 10;

        if (profile.monthly_expenses < profile.monthly_income * 0.5) {
            healthScore += 10;
        }

        healthScore = Math.min(100, Math.round(healthScore));

        // 🚨 RISK LEVEL
        let riskLevel = "Low";

        if (healthScore < 40) riskLevel = "High";
        else if (healthScore < 70) riskLevel = "Medium";

        res.json({
            success: true,
            data: {
                healthScore,
                currentSavings: profile.current_savings,
                activeGoals: goals?.length || 0,
                riskLevel
            }
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};
