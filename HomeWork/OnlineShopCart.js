let Tshirt=18;
let shoes=45;
let bag=30;
let watch=60;

let sub_total=(Tshirt+shoes+bag+watch).toFixed(2);
console.log("Sub total is "+sub_total);

let discount=0.2;
let discount_amount=(sub_total*discount).toFixed(2);
console.log("Discount amount is "+discount_amount);

let amountAfterdiscount=sub_total-discount_amount;
console.log("Amount after discount is "+amountAfterdiscount.toFixed(2));
let delivery_charge=5;


let total_payable_amount=amountAfterdiscount+delivery_charge;
console.log("Total payable amount is "+total_payable_amount.toFixed(2));

