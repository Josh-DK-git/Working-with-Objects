let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 28 };

let users = [ john, pete, mary ];

let names=()=>
{
    let array=new Array();
    let len=users.length;
    for(let i=0;i<len;i++)
    {
        array[i]=users[i].name;
    }
    return array;
}/* ... your code */
console.log(users);
console.log(names()); // John, Pete, Mary