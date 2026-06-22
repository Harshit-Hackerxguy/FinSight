const supabase = require("../config/supabase");

exports.createProfile = async (req, res) => {
    try {
        const {
            collegeYear,
            monthlyIncome,
            currentSavings,
            monthlyExpenses,
            financialGoals
        } = req.body;

        const userId = req.user.id;

        // Save profile
        const { data: profileData, error: profileError } = await supabase
            .from("profiles")
            .insert([
                {
                    user_id: userId,
                    college_year: collegeYear,
                    monthly_income: monthlyIncome,
                    current_savings: currentSavings,
                    monthly_expenses: monthlyExpenses
                }
            ])
            .select();

        if (profileError) {
            return res.status(400).json({
                success: false,
                error: profileError.message
            });
        }

        // Save goals
        if (financialGoals && financialGoals.length > 0) {
            const goals = financialGoals.map(goal => ({
                user_id: userId,
                name: goal.name,
                target_amount: goal.targetAmount,
                current_amount: goal.currentAmount,
                monthly_saving: goal.monthlySaving
            }));

            const { error: goalError } = await supabase
                .from("goals")
                .insert(goals);

            if (goalError) {
                return res.status(400).json({
                    success: false,
                    error: goalError.message
                });
            }
        }

        res.status(201).json({
            success: true,
            message: "Profile created successfully",
            profile: profileData
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};