exports.simulatePurchase = async (req, res) => {
    try {
        const { itemName, cost, category, goalId, currentSavings, monthlyAllowance } = req.body;
        
        const monthly_expenses = monthlyAllowance * 0.6; // Assumption
        const emergency_fund = 30000;
        const goal_amount = 150000;
        
        // 1. Get Purchase Risk
        const riskReq = await fetch('http://localhost:8000/api/v1/purchase-risk', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                purchase_cost: cost,
                monthly_income: monthlyAllowance,
                current_savings: currentSavings,
                goal_amount: goal_amount,
                emergency_fund: emergency_fund,
                monthly_expenses: monthly_expenses
            })
        });
        const riskData = await riskReq.json();

        // 2. Get Health Score (Assuming cost lowers current savings)
        const healthReq = await fetch('http://localhost:8000/api/v1/health-score', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                monthly_income: monthlyAllowance,
                monthly_expenses: monthly_expenses,
                current_savings: Math.max(0, currentSavings - cost),
                emergency_fund: emergency_fund,
                goal_amount: goal_amount,
                subscription_cost: 0,
                monthly_savings_rate: 0.4,
                risk_tolerance: 3
            })
        });
        const healthData = await healthReq.json();

        // 3. Get Goal Delay
        const delayReq = await fetch('http://localhost:8000/api/v1/goal-delay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                goal_amount: goal_amount,
                current_savings: currentSavings,
                monthly_income: monthlyAllowance,
                monthly_expenses: monthly_expenses,
                purchase_cost: cost,
                goal_priority: 3
            })
        });
        const delayData = await delayReq.json();

        const afterSavings = currentSavings - cost;
        const savingsReductionPercent = currentSavings > 0 ? ((cost / currentSavings) * 100).toFixed(1) : 0;
        const efBefore = 6;
        const efAfter = Math.max(0, 6 - (cost / emergency_fund)).toFixed(1);

        res.json({
            healthScoreBefore: 78,
            healthScoreAfter: healthData.health_score || 60,
            beforeSavings: currentSavings,
            afterSavings: afterSavings,
            savingsReductionPercent: savingsReductionPercent,
            emergencyFundBefore: efBefore,
            emergencyFundAfter: efAfter,
            goalDelayMonths: delayData.predicted_delay_months || 0,
            riskLevel: riskData.risk || "Unknown"
        });

    } catch (err) {
        console.error("Simulation Error:", err);
        res.status(500).json({ success: false, message: "Error running simulation.", error: err.message });
    }
};
