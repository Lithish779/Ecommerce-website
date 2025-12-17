
import React, { useState } from "react";
import { API } from "./api";

function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    // ------ FRONTEND VALIDATION LAYER ------

    if (!form.email || !form.password || (!isLogin && !form.name)) {
      alert("All fields are required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      alert("Enter a valid email address.");
      return;
    }

    if (form.password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    // ------ API ROUTE SELECTION ------
    const route = isLogin ? "/login" : "/signup";

    try {
      const res = await API.post(route, form);

      alert(res.data.msg);

      // Store user + token (if backend sends token)
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }
      if (res.data.user?.name) {
    localStorage.setItem("username", res.data.user.name);
  } else {
    localStorage.setItem("username", form.name || "User");
  }

  // Redirect to home page
  window.location.href = "/";

      //console.log("User Response:", res.data);

      // Redirect logic (optional)
      // window.location.href = "/home";

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.msg || "Request failed. Try again.");
    }
  };

  return (
    <div
      style={{
        width: 320,
        margin: "80px auto",
        padding: "20px",
        borderRadius: "10px",
        backgroundColor: "gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        boxShadow: "0 10px 10px rgba(0,0,0,0.1)"
      }}
    >
      <h2>{isLogin ? "Login" : "Signup"}</h2>

      {!isLogin && (
        <input
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          style={{
            width: "100%",
            margin: "6px 0",
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />
      )}

      <input
        name="email"
        placeholder="Email"
        onChange={handleChange}
        style={{
          width: "100%",
          margin: "6px 0",
          padding: "8px",
          borderRadius: "5px",
          border: "1px solid #ccc"
        }}
      />

      <input
        name="password"
        placeholder="Password"
        type="password"
        onChange={handleChange}
        style={{
          width: "100%",
          margin: "6px 0",
          padding: "8px",
          borderRadius: "5px",
          border: "1px solid #ccc"
        }}
      />

      <button
        onClick={handleSubmit}
        style={{
          width: "100%",
          padding: "10px",
          marginTop: "12px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        {isLogin ? "Login" : "Signup"}
      </button>

      <p
        onClick={() => setIsLogin(!isLogin)}
        style={{
          color: "green",
          cursor: "pointer",
          marginTop: "10px",
          textAlign: "center"
        }}
      >
        {isLogin
          ? "Don't have an account? Signup"
          : "Already have an account? Login"}
      </p>
    </div>
  );
}

export default AuthPage;
