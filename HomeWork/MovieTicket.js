let adultPrice = 12.00;
let childPrice = 8.00;
let snackPrice = 5.50;
let adultBooking = 3;
let childBooking = 2;
let snackComboBooking = 3;


let adultTotal = adultPrice * adultBooking;
let childTotal = childPrice * childBooking;
let snackTotal = snackPrice * snackComboBooking;

let ticketTotal = adultTotal + childTotal + snackTotal;
console.log("Ticket Total is " + ticketTotal.toFixed(2));


let discountRate = 0.15;
let discountAmount = ticketTotal * discountRate;
console.log("Discount Amount is " + discountAmount.toFixed(2));


let priceAfterDiscount = ticketTotal - discountAmount;
let taxRate = 0.05;
let taxAmount = priceAfterDiscount * taxRate;
console.log("Tax Amount is" + taxAmount.toFixed(2));


let finalPayableCost = priceAfterDiscount + taxAmount;
console.log("Final Cost is" + finalPayableCost.toFixed(2));