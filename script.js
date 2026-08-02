const getUserInput = () => {
  const dob = document.getElementById("dob")?.value || "";
  const gender = document.getElementById("gender")?.value.trim() || "";

  return {
    dob,
    gender,
  };
};

const getDateParts = (dob) => {
  if (!dob) return null;

  const [year, month, day] = dob.split("-").map(Number);

  return {
    day,
    month,
    year,
  };
};

const normalizeGender = (gender) => gender.toLowerCase().trim();

const calculateWeekday = (dob) => {
  const dateParts = getDateParts(dob);
  if (!dateParts) return null;

  const { year, month, day } = dateParts;
  const CC = Math.floor(year / 100);
  const YY = year % 100;
  const MM = month;
  const DD = day;

  const formula = ((4 * CC - 2 * CC - 1) + (45 * YY) + (1026 * (MM + 1)) + DD) % 7;

  const weekdays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  return weekdays[formula];
};

const validateDateAndGender = (userInput) => {
  const { dob, gender } = userInput;

  if (!dob || !gender) {
    return "Please fill in all required fields.";
  }

  const dateParts = getDateParts(dob);

  if (!dateParts) {
    return "Please enter a valid date of birth.";
  }

  const { day, month } = dateParts;

  if (day < 1 || day > 31) {
    return "Day must be between 1 and 31.";
  }

  if (month < 1 || month > 12) {
    return "Month must be between 1 and 12.";
  }

  const normalizedGender = normalizeGender(gender);
  if (normalizedGender !== "male" && normalizedGender !== "female") {
    return "Please select a valid gender: male or female.";
  }

  return null;
};

const getAkanName = (dayName, gender) => {
  const normalizedGender = normalizeGender(gender);

  const names = {
    male: {
      Sunday: "Kwasi",
      Monday: "Kwadwo",
      Tuesday: "Kwabena",
      Wednesday: "Kwaku",
      Thursday: "Yaw",
      Friday: "Kofi",
      Saturday: "Kwame",
    },
    female: {
      Sunday: "Akosua",
      Monday: "Adwoa",
      Tuesday: "Abena",
      Wednesday: "Akua",
      Thursday: "Yaa",
      Friday: "Afua",
      Saturday: "Ama",
    },
  };

  const genderNames = names[normalizedGender] || {};
  return genderNames[dayName] || "Unknown";
};

const resultBox = document.getElementById("result");
const dobInput = document.getElementById("dob");
const genderInput = document.getElementById("gender");
const submitButton = document.querySelector("button");
const clearButton = document.querySelectorAll("button")[1];

if (submitButton) {
  submitButton.addEventListener("click", (event) => {
    event.preventDefault();

    const userInput = getUserInput();
    const validationError = validateDateAndGender(userInput);

    if (validationError) {
      alert(validationError);
      return;
    }

    const dateParts = getDateParts(userInput.dob);
    const gender = normalizeGender(userInput.gender);
    const dayName = calculateWeekday(userInput.dob);
    const akanName = getAkanName(dayName, gender);

    if (resultBox) {
      resultBox.textContent = `Your Akan name is: ${akanName}`;
    }

    console.log("User input:", userInput);
    console.log("Date details:", dateParts);
    console.log("Calculated weekday:", dayName);
    console.log("Normalized gender:", gender);
    console.log("Akan name:", akanName);

    return userInput;
  });
}

if (clearButton) {
  clearButton.addEventListener("click", () => {
    if (dobInput) dobInput.value = "";
    if (genderInput) genderInput.value = "";
    if (resultBox) resultBox.textContent = "";
  });
}
