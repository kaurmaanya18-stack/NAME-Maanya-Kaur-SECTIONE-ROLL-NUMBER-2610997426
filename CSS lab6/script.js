
function calculateBill() {

    let customerName = prompt("Enter your name:");

    let purchaseAmount = Number(prompt("Enter purchase amount:"));

    let membershipStatus = confirm("Are you a premium member?");

    let discountAmount = 0;

    let finalPayableAmount = 0;

    let storeName = "ABC Shopping Store";

    let isValidCustomer = true;

    let customerAddress = null;

    let customerPhone;

    let customerDetails = {
        name: customerName,
        amount: purchaseAmount,
        premiumMember: membershipStatus
    };

    let purchasedItems = ["Clothes", "Shoes", "Accessories"];

    let isEligible = purchaseAmount >= 2000;

    let discountRate = (membershipStatus && isEligible) ? 0.20 :
                       (isEligible ? 0.10 : 0);

    discountAmount = purchaseAmount * discountRate;

    finalPayableAmount = purchaseAmount;

    finalPayableAmount -= discountAmount;

    let membership = membershipStatus ? "Premium Member" : "Regular Member";

    let summary = "Store Name: " + storeName +
                  "\nCustomer Name: " + customerName +
                  "\nPurchase Amount: Rs. " + purchaseAmount +
                  "\nMembership Status: " + membership +
                  "\nDiscount Received: Rs. " + discountAmount +
                  "\nFinal Payable Amount: Rs. " + finalPayableAmount;

    alert(summary);
}
