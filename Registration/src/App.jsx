import { useState } from "react";
import "./App.css";

function App(){

const [step,setStep] = useState(1);

const [formData,setFormData] = useState({

firstname:"",
lastname:"",
email:"",
phone:"",
dob:"",
username:"",
password:"",
role:"USER",

eventname:"",
eventdate:"",
eventtime:""

});

/* HANDLE INPUT */

function handleChange(e){

setFormData({

...formData,
[e.target.id]:e.target.value

});

}

/* SIGNUP */

async function signup(){

try{

const response =
await fetch(
"http://localhost:8081/api/signup",
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(formData)

}
);

if(response.ok){

alert("Registration Successful");

window.location.href="/signin";

}
else{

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

<h2>
Multi Step Registration
</h2>

<div className="steps">

Step {step} of 3

</div>

{/* STEP 1 */}

{step===1 && (

<>

<input
id="firstname"
placeholder="First Name"
onChange={handleChange}
/>

<input
id="lastname"
placeholder="Last Name"
onChange={handleChange}
/>

<input
id="email"
placeholder="Email"
onChange={handleChange}
/>

<input
id="phone"
placeholder="Phone Number"
onChange={handleChange}
/>

<input
id="dob"
type="date"
onChange={handleChange}
/>

<button
onClick={()=>setStep(2)}
>
Next
</button>

</>

)}

{/* STEP 2 */}

{step===2 && (

<>

<input
id="username"
placeholder="Username"
onChange={handleChange}
/>

<input
id="password"
type="password"
placeholder="Password"
onChange={handleChange}
/>

<select
id="role"
onChange={handleChange}
>

<option value="USER">
USER
</option>

<option value="ADMIN">
ADMIN
</option>

</select>

<select
id="eventname"
onChange={handleChange}
>

<option value="">
Select Event
</option>

<option value="Music Concert">
Music Concert
</option>

<option value="Tech Fest">
Tech Fest
</option>

<option value="Food Festival">
Food Festival
</option>

<option value="Dance Show">
Dance Show
</option>

</select>

<input
id="eventdate"
type="date"
onChange={handleChange}
/>

<input
id="eventtime"
type="time"
onChange={handleChange}
/>

<div className="btn-group">

<button
onClick={()=>setStep(1)}
>
Back
</button>

<button
onClick={()=>setStep(3)}
>
Next
</button>

</div>

</>

)}

{/* STEP 3 */}

{step===3 && (

<>

<h3>Review Details</h3>

<p>
Name:
{formData.firstname}
{" "}
{formData.lastname}
</p>

<p>
Email:
{formData.email}
</p>

<p>
Phone:
{formData.phone}
</p>

<p>
Event:
{formData.eventname}
</p>

<p>
Date:
{formData.eventdate}
</p>

<p>
Time:
{formData.eventtime}
</p>

<div className="btn-group">

<button
onClick={()=>setStep(2)}
>
Back
</button>

<button
onClick={signup}
>
Submit
</button>

</div>

</>

)}

</div>

</div>

);

}

export default App;