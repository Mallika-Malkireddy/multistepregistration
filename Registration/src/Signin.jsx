import { useState } from "react";
import "./App.css";

function Signin(){

const [username,setUsername] = useState("");
const [password,setPassword] = useState("");

async function signin(){

try{

const response =
await fetch(
"http://localhost:8081/api/signin",
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
username,
password
})

}
);

if(!response.ok)
{
alert("Signin Failed");
return;
}

const data = await response.json();

console.log(data);

/* INVALID LOGIN */

if(data == null)
{
alert("Invalid Username or Password");
return;
}

/* SAVE USER */

localStorage.setItem(
"user",
JSON.stringify(data)
);

/* ADMIN LOGIN */

if(data.role === "ADMIN")
{

alert("Welcome Admin");

window.location.href="/admin";

return;

}

/* USER STATUS CHECK */

if(data.status === "PENDING")
{

alert(
"Your Event Request is Waiting for Admin Approval"
);

window.location.href="/userdashboard";

}
else if(data.status === "ACCEPTED")
{

alert(
"Congratulations! Your Event is Approved"
);

window.location.href="/userdashboard";

}
else if(data.status === "REJECTED")
{

alert(
"Sorry! Your Event Request was Rejected"
);

window.location.href="/userdashboard";

}
else
{

window.location.href="/userdashboard";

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

<h2>Event Management Signin</h2>

<input
type="text"
placeholder="Enter Username"
onChange={(e)=>setUsername(e.target.value)}
/>

<input
type="password"
placeholder="Enter Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button onClick={signin}>
Signin
</button>

<p
style={{
textAlign:"center",
marginTop:"10px"
}}
>

New User?

<a
href="/signup"
style={{
marginLeft:"5px",
textDecoration:"none",
fontWeight:"bold"
}}
>
Signup Here
</a>

</p>

</div>

</div>

)

}

export default Signin