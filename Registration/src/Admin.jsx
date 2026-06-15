import { useEffect, useState } from "react";
import "./App.css";

function Admin(){

const [users,setUsers] = useState([]);

const [eventData,setEventData] = useState({

eventname:"",
eventdate:"",
location:"",
description:""

});

useEffect(()=>{

loadUsers();

},[]);

/* LOAD USERS */

async function loadUsers(){

const response =
await fetch("http://localhost:8081/api/users");

const data = await response.json();

setUsers(data);

}

/* DELETE USER */

async function deleteUser(id){

await fetch(
`http://localhost:8081/api/delete/${id}`,
{
method:"DELETE"
}
);

alert("User Deleted");

loadUsers();

}

/* ACCEPT USER */

async function acceptUser(id){

await fetch(
`http://localhost:8081/api/accept/${id}`,
{
method:"PUT"
}
);

alert("User Accepted");

loadUsers();

}

/* REJECT USER */

async function rejectUser(id){

await fetch(
`http://localhost:8081/api/reject/${id}`,
{
method:"PUT"
}
);

alert("User Rejected");

loadUsers();

}

/* HANDLE EVENT INPUT */

function handleChange(e){

setEventData({

...eventData,
[e.target.name]:e.target.value

})

}

/* ADD EVENT */

async function addEvent(){

const response =
await fetch(
"http://localhost:8081/api/addevent",
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(eventData)

}
);

if(response.ok)
{
alert("Event Added");
}
else
{
alert("Failed");
}

}

return(

<div className="main-container">

<div className="container">

<h2>Admin Dashboard</h2>

{/* ADD EVENT */}

<div className="event-box">

<h3>Add Event</h3>

<input
type="text"
name="eventname"
placeholder="Event Name"
onChange={handleChange}
/>

<input
type="date"
name="eventdate"
onChange={handleChange}
/>

<input
type="text"
name="location"
placeholder="Location"
onChange={handleChange}
/>

<input
type="text"
name="description"
placeholder="Description"
onChange={handleChange}
/>

<button onClick={addEvent}>
Add Event
</button>

</div>

{/* USERS TABLE */}

<h3>Registered Users</h3>

<table>

<thead>

<tr>

<th>ID</th>

<th>Name</th>

<th>Email</th>

<th>Phone</th>

<th>Selected Event</th>

<th>Event Date</th>

<th>Event Time</th>

<th>Role</th>

<th>Status</th>

<th>Actions</th>

</tr>

</thead>

<tbody>

{users.map((user)=>(

<tr key={user.id}>

<td>{user.id}</td>

<td>
{user.firstname}
{" "}
{user.lastname}
</td>

<td>{user.email}</td>

<td>{user.phone}</td>

<td>{user.eventname}</td>

<td>{user.eventdate}</td>

<td>{user.eventtime}</td>

<td>{user.role}</td>

<td>{user.status}</td>

<td>

<button
onClick={()=>acceptUser(user.id)}
>
Accept
</button>

<button
onClick={()=>rejectUser(user.id)}
style={{
marginLeft:"10px",
background:"orange"
}}
>
Reject
</button>

<button
onClick={()=>deleteUser(user.id)}
style={{
marginLeft:"10px",
background:"red"
}}
>
Delete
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

export default Admin
