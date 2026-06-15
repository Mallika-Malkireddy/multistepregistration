import "./App.css";

function Profile(){

const user =
JSON.parse(localStorage.getItem("user"));

return(

<div className="main-container">

<div className="container">

<h2>Profile</h2>

<h3>👤</h3>

<p>
Name:
{user.firstname}
{" "}
{user.lastname}
</p>

<p>Email: {user.email}</p>

<p>Phone: {user.phone}</p>

<p>Role: {user.role}</p>

</div>

</div>

)

}

export default Profile