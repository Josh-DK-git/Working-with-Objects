let salaries=
{
    John:100,
    Ann:160,
    Pete:130
}

function getTotal(sal)
{
    let sum=0;
    for(let key in sal)
    {
        sum+=sal[key];
    }
    return sum;
}
console.log(getTotal(salaries));