let user={
    name:"John",
    surname:"Smith",
}
console.log(`This is the orginal object name ${user.name}`);

user.name="Pete";
console.log("The name has been changed to "+user.name);

delete user.name;
console.log("User.name has been deleted "+user.name);