let menu = {
  width: 200,
  height: 300,
  title: "My menu"
};

function multiplyNumeric(data)
{
    for(key in data)
    {
        if(typeof data[key]==="number")
        {
            data[key]=data[key]*2;
        }
    }
}

console.log(menu);
multiplyNumeric(menu);
console.log(menu);


