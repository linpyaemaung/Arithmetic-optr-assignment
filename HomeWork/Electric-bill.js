let units_consumed=350;
let cost_per_unit=0.20;
let service_charge=12;
let taxed_rate=0.08;

let electricity_cost=units_consumed*cost_per_unit;
console.log("Electicity cost ise" +electricity_cost.toFixed(2));

let sub_total=electricity_cost + service_charge;
console.log("Sub total is " +sub_total.toFixed(2));


let taxed_amount=sub_total*taxed_rate;
console.log("Tax is " +taxed_amount.toFixed(2));

let final_bill=sub_total+taxed_amount;
console.log("Final bill is " +final_bill.toFixed(2));