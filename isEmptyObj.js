let schedule={}
function isEmpty(name)
{
    return (()=>{
        let c=0;
        for(let data in schedule)
        {
            c++;
        }
        if(c==0)
        {
            return false
        }
        else
        {
            return true;
        }
    }) 
}
console.log(isEmpty(schedule)());
schedule["8:30"]="Time to wake up";
console.log(isEmpty(schedule)());