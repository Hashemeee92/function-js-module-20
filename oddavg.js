/**
 * gives the average of the odd number
 */
function oddAverage(numbers){
    const odds =[];
        for(const number of numbers){
        if(number%2===1){
            // console.log(number);
            odds.push(number); 
        }
  }
// console.log(odds);
let sum=0;
for(const number of odds){
    sum=sum+number;
}
const count =odds.length;
console.log('Sum of odds: ', sum,  'No of odds: ', count);
const avg=sum/count;
return avg;
}

const numbers=[43,23,45,67, 7, 81];
const avg = oddAverage(numbers);
console.log('Avergae of the odd numbers is: ', avg.toFixed(2));

