function calculateDelay(
    goalAmount,
    currentSavings,
    monthlySavings,
    purchaseCost
){

    const withoutPurchase =
        Math.ceil(
            (goalAmount-currentSavings)
            / monthlySavings
        );

    const afterPurchase =
        Math.ceil(
            (goalAmount-(currentSavings-purchaseCost))
            / monthlySavings
        );

    return {
        withoutPurchaseMonths:
            withoutPurchase,

        afterPurchaseMonths:
            afterPurchase,

        delayMonths:
            afterPurchase -
            withoutPurchase
    };
}

module.exports = calculateDelay;