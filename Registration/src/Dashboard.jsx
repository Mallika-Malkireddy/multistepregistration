import "./App.css";

import { useNavigate } from "react-router-dom";

function Home() {

const navigate = useNavigate();

return (

<div className="home-main">

{/* LEFT SIDE */}

<div className="left-panel">

<img
src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
alt="dashboard"
className="registration-image"
/>

<h2 className="left-title">
Welcome To Registration Portal
</h2>

<p className="left-text">
Register for events, manage registrations,
track users and access your dashboard easily.
</p>

</div>

{/* RIGHT SIDE */}

<div className="right-panel">

<div className="home-card">

<h1>
Multi Step Registration System
</h1>


<div className="feature-box">

<div className="feature-card">
👤 User Management
</div>

<div className="feature-card">
📋 Registration Tracking
</div>

<div className="feature-card">
🔒 Secure Access
</div>

</div>

<div className="btn-group">

<button
onClick={() => navigate("/signup")}
>
Signup
</button>

<button
onClick={() => navigate("/signin")}
>
Signin
</button>

</div>

</div>

</div>

</div>

);

}

export default Home;