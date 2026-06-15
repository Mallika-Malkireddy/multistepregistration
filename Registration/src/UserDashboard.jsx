import { useEffect, useState } from "react";
import "./App.css";

function UserDashboard(){

const [events,setEvents] = useState([]);

/* GET LOGGED USER */

const user =
JSON.parse(localStorage.getItem("user"));

/* LOAD EVENTS */

useEffect(()=>{

loadEvents();

},[]);

/* FETCH EVENTS */

async function loadEvents(){

try{

const response =
await fetch(
"http://localhost:8081/api/events"
);

const data =
await response.json();

setEvents(data);

}
catch(error){

console.log(error);

}

}

/* REGISTER EVENT */

async function registerEvent(event){

try{

/* UPDATE USER WITH EVENT */

const updatedUser = {

...user,

eventname:event.eventname,
eventdate:event.eventdate

};

/* SAVE UPDATED USER */

const response =
await fetch(
"http://localhost:8081/api/signup",
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(updatedUser)

}
);

if(response.ok)
{

alert(
"Event Registered Successfully"
);

/* UPDATE LOCAL STORAGE */

localStorage.setItem(
"user",
JSON.stringify(updatedUser)
);

}
else
{

alert("Registration Failed");

}

}
catch(error){

console.log(error);

alert("Server Error");

}

}

return(

<div className="main-container">

<div className="container">

<h2>Available Events</h2>

<table>

<thead>

<tr>

<th>Event</th>
<th>Date</th>
<th>Location</th>
<th>Description</th>
<th>Action</th>

</tr>

</thead>

<tbody>

{events.map((event)=>(

<tr key={event.id}>

<td>{event.eventname}</td>

<td>{event.eventdate}</td>

<td>{event.location}</td>

<td>{event.description}</td>

<td>

<button
onClick={()=>
registerEvent(event)
}
>

Register

</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

)

}

export default UserDashboard