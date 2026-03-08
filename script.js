function sendSOS(){

let name=document.getElementById("name").value;
let location=document.getElementById("location").value;
let help=document.getElementById("help").value;

let sos={
name:name,
location:location,
help:help
};

localStorage.setItem("SOS", JSON.stringify(sos));

alert("SOS Saved");

}
function registerVolunteer(){

let name=document.getElementById("vname").value;
let skill=document.getElementById("skill").value;

alert("Volunteer Registered!\nName:"+name+"\nSkill:"+skill);

}