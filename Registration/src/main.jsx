import React from "react";
import ReactDOM from "react-dom/client";

import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";

import "./App.css";

import Dashboard from "./Dashboard";
import App from "./App";
import Signin from "./Signin";
import Profile from "./Profile";
import Admin from "./Admin";
import UserDashboard from "./UserDashboard";

ReactDOM.createRoot(
document.getElementById("root")
).render(

<BrowserRouter>

<Routes>

<Route
path="/"
element={<Dashboard />}
/>

<Route
path="/signup"
element={<App />}
/>

<Route
path="/signin"
element={<Signin />}
/>

<Route
path="/profile"
element={<Profile />}
/>

<Route
path="/admin"
element={<Admin />}
/>

<Route
path="/userdashboard"
element={<UserDashboard />}
/>

</Routes>

</BrowserRouter>

);