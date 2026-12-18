let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 29 };

let arr = [ john, pete, mary ];
function getAverageAge(input)
{
    let average=0;
    let number=0;
    for(let i in arr)
    {
        average+=arr[i].age;
        number++;
    }
    average=average/number;
    return average;
}
console.log( getAverageAge(arr) ); // (25 + 30 + 29) / 3 = 28
//MiLuttle_Whinky