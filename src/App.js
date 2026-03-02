import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [birthDate, setBirthDate] = useState("");
  const [age, setAge] = useState(null);

  const calculateAge = async () => {
    if (!birthDate) return alert("Please select a date");

    const res = await axios.post(
      "http://localhost:5000/calculate-age",
      { birthDate }
    );

    setAge(res.data.age);
  };

  const getMessage = () => {
    if (age >= 0 && age <= 20) {
      return `You are ${age} years old — Do some hard work 💪`;
    }
    else if (age >= 21 && age <= 40) {
      return `You are ${age} years old — Have fun guys 😎`;
    }
    else if (age >= 41 && age <= 55) {
      return `You are ${age} years old — Have some rest 🛋️`;
    }
    else if (age >= 56) {
      return `You are ${age} years old — Take a chill pill 🍹`;
    }
  };

  return (
    <div className="container">
      <div className="card">

        {age !== null && (
          <div className="result">
            <h2>{getMessage()}</h2>
          </div>
        )}

        <h1>Age Calculator</h1>

        <input
          type="date"
          onChange={(e) => setBirthDate(e.target.value)}
        />

        <button onClick={calculateAge}>
          Calculate Age
        </button>

        {/* {age !== null && (
          <div className="result">
            <h2>{getMessage()}</h2>
          </div>
        )} */}
      </div>
    </div>
  );
}

export default App;