let john = { name: "John", surname: "Smith", id: 1 };
let pete = { name: "Pete", surname: "Hunt", id: 2 };
let mary = { name: "Mary", surname: "Key", id: 3 };

let users = [ john, pete, mary ];

let usersMapped = users.map(user =>({fullName: `${user.name} ${user.surname}`,id: user.id}));
   // ()=>
    //{
        
          /*  let names=users.map(item => item.name);
            let surnames=users.map(item => item.surname);
            //console.log(names);
            let fullN=new Array();
            let id=new Array();
            let collect=new Array();
            for(let i=0;i<names.length;i++)
            {
                collect[i]={fullName : names[i].concat(" "+surnames[i]) , id : i+1};
                //console.log(collect);
            }
            return collect;*/


   // }
//console.log(usersMapped());
/*
usersMapped = [
  { fullName: "John Smith", id: 1 },
  { fullName: "Pete Hunt", id: 2 },
  { fullName: "Mary Key", id: 3 }
]
*/

console.log( usersMapped[0].id ) // 1
console.log( usersMapped[0].fullName ) // John Smith