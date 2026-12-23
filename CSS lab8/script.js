function placeOrder() {

    let menu = [
        { id: 1, name: "Pizza", price: 250, available: true },
        { id: 2, name: "Burger", price: 150, available: true },
        { id: 3, name: "Pasta", price: 180, available: true },
        { id: 4, name: "Sandwich", price: 120, available: false },
        { id: 5, name: "Momos", price: 100, available: true }
    ];

    let customerName = prompt("Enter your name:");
    let itemId = Number(prompt("Enter food item ID (1-5):"));
    let quantity = Number(prompt("Enter quantity:"));

    let isMember = confirm("Are you a registered member?");

    let emptyValue = null;
    let undefinedValue;
    let customerDetails = { name: customerName, member: isMember };

    let selectedItem = menu.find(item => item.id === itemId);

    console.log("Selected Food Item:");
    console.log(selectedItem);

    let availableItems = menu.filter(item => item.available === true);

    let availableNames = availableItems.map(item => item.name);

    console.log("Available Food Item Names:");
    console.log(availableNames);

    let affordableItems = menu.filter(item => item.price < 200);

    console.log("Food Items Below ₹200:");
    console.log(affordableItems);

    console.log("Available Food Items and Prices:");

    availableItems.forEach(item => {
        console.log(item.name, item.price);
    });

    let menuValue = menu.reduce((total, item) => total + item.price, 0);

    console.log("Total Value of Menu:", menuValue);

    let totalAmount = selectedItem && selectedItem.available && quantity > 0
        ? selectedItem.price * quantity
        : 0;

    let isEligible = totalAmount >= 500;

    let discountEligible = isMember && isEligible;

    let discount = isEligible
        ? (isMember ? totalAmount * 0.15 : totalAmount * 0.05)
        : 0;

    let finalAmount = totalAmount;
    finalAmount -= discount;

    let membershipStatus = isMember ? "Registered Member" : "Non-Registered Member";

    if (totalAmount === 0) {
        alert("Invalid item, unavailable food item or quantity.");
        return;
    }

    alert(
        "RESTAURANT BILL SUMMARY\n\n" +
        "Customer Name: " + customerName +
        "\nSelected Food Item: " + selectedItem.name +
        "\nQuantity: " + quantity +
        "\nMembership: " + membershipStatus +
        "\nTotal Amount: ₹" + totalAmount +
        "\nDiscount Received: ₹" + discount +
        "\nFinal Payable Amount: ₹" + finalAmount
    );
}
