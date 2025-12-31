import React, { useState } from "react";
import { Send, Check, X } from "lucide-react";

const App = () => {
  const [userInput, setUserInput] = useState("");
  const [age, setAge] = useState(null);

  const [alert, setAlert] = useState({
    show: false,
    type: "", // "success" | "error"
    text: "",
  });

  const showAlert = (type, text) => {
    setAlert({ show: true, type, text });

    setTimeout(() => {
      setAlert((prev) => ({ ...prev, show: false }));
    }, 2000);
  };

  function calculateAge() {
    if (!userInput) {
      showAlert("error", "Please select your date of birth");
      return;
    }

    const today = new Date();
    const birthDate = new Date(userInput);

    let year = today.getFullYear() - birthDate.getFullYear();
    let month = today.getMonth() - birthDate.getMonth();
    let date = today.getDate() - birthDate.getDate();

    if (date < 0) {
      month--;
      const prevMonthDays = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
      ).getDate();
      date += prevMonthDays;
    }

    if (month < 0) {
      year--;
      month += 12;
    }

    const calculatedAge = { year, month, date };
    setAge(calculatedAge);

    showAlert(
      "success",
      `Age Successfully calculated`
    );
  }

  return (
    <div className="w-full h-screen bg-[linear-gradient(90deg,rgba(102,126,234,0.8)_0%,rgba(118,75,162,0.85)_100%)] flex items-center justify-center px-5 relative">
      <div className="bg-white text-black rounded-sm p-4 w-sm sm:w-md">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
          <span className="text-transparent bg-[linear-gradient(90deg,rgba(132,13,212,1)_0%,rgba(227,18,49,1)_100%)] bg-clip-text">
            React Js
          </span>{" "}
          Age Calculator
        </h1>
        <label htmlFor="dob">Date of Birth: </label>
        <input
          type="date"
          value={userInput}
          max={new Date().toISOString().split("T")[0]}
          onChange={(e) => setUserInput(e.target.value)}
          className="border border-black p-2 w-full rounded-sm focus:outline-none mb-4"
        />

        <button
          onClick={calculateAge}
          className='bg-[#771bf0] hover:bg-[linear-gradient(90deg,rgba(132,13,212,1)_0%,rgba(227,18,49,1)_100%)] text-white px-4 py-2 cursor-pointer rounded-sm w-max mx-auto flex items-center gap-2 relative transition-all duration-300 hover:transform hover:-translate-y-1.5 hover:shadow-sm hover:shadow-red-800 active:scale-95 active:bg-[linear-gradient(90deg,rgba(132,13,212,1)_0%,rgba(227,18,49,1)_100%)] '
        >
          Calculate Age
          <span><Send size={20} /></span>
        </button>

        <p className="mt-4 text-center">
          {age
            ? `You are ${age.year} years, ${age.month} months and ${age.date} days old`
            : "Please enter your date of birth"}
        </p>
      </div>

      {/* ALERT BOX */}
      <div
        className={`absolute bottom-10 left-5 flex items-center gap-4 p-5 text-white rounded-md transition-all duration-500
          ${alert.show
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10 pointer-events-none"
          }
          ${alert.type === "success" ? "bg-green-700" : "bg-red-600"}
        `}
      >
        <div>
          {alert.type === "success" ? (
            <Check size={32} strokeWidth={3} />
          ) : (
            <X size={32} strokeWidth={3} />
          )}
        </div>
        <div className="font-medium">{alert.text}</div>
      </div>
    </div>
  );
};

export default App;
