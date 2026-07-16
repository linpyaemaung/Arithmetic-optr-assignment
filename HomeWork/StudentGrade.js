let Math=85;
let English=78;
let Science=92;
let History=74;
let Computer=88;

let total_mark=(Math+English+Science+History+Computer).toFixed(2);
console.log("Total Marks is "+ total_mark);

let average_mark=(total_mark/5).toFixed(2);
console.log("Average Marks is "+ average_mark);

let percentage_mark=((total_mark/500*100).toFixed(2));
console.log("Percentage Marks is "+ percentage_mark);