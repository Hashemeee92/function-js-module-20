function evenAverage(numbers){
    const even=[];
    for(const number of numbers){
        if(number%2===0){
            even.push(number);
            
        }
    }
    // here even number of the array is given bellow
    console.log('Even number array:',even);
    // console.log(even);
    // sum the even numbers
    let sum = 0;
    for (const number of even){
        sum=sum+number;
    }
  // count the even number
    console.log('sum of even numbers: ',sum);
    const count=even.length;
    console.log('Total even number: ',count);
    const avg=sum/count;
  
 return avg;
}

const numbers=[23, 78, 45, 22, 56, 89, 34,46];
const avg=evenAverage(numbers);
console.log('Avergae of even numbers: ',avg);