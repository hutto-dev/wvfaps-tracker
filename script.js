const button = document.getElementById("submit-btn");
const natList = document.getElementById("natList");
const presList = document.getElementById("presList");

const maleList11 = document.getElementById("maleList11");
const maleList12 = document.getElementById("maleList12");
const maleList13 = document.getElementById("maleList13");
const femaleList11 = document.getElementById("femaleList11");
const femaleList12 = document.getElementById("femaleList12");
const femaleList13 = document.getElementById("femaleList13");

const standards = {
  Male: {
    11: {
      bmi: { min: 14.9, max: 20.5 },
      sitReachL: { hfz: 8 },
      sitReachR: { hfz: 8 },
      pacer: { hfz: 20, nat: 31, pres: 60 },
      plank: { hfz: 40, nat: 71, pres: 119 },
      pushup: { hfz: 8, nat: 15, pres: 27 },
      trunk: { hfz: 9 },
    },
    12: {
      bmi: { min: 15.3, max: 21.3 },
      sitReachL: { hfz: 8 },
      sitReachR: { hfz: 8 },
      pacer: { hfz: 23, nat: 37, pres: 65 },
      plank: { hfz: 45, nat: 71, pres: 127 },
      pushup: { hfz: 10, nat: 18, pres: 32 },
      trunk: { hfz: 9 },
    },
    13: {
      bmi: { min: 15.8, max: 22.2 },
      sitReachL: { hfz: 8 },
      sitReachR: { hfz: 8 },
      pacer: { hfz: 29, nat: 42, pres: 70 },
      plank: { hfz: 50, nat: 83, pres: 134 },
      pushup: { hfz: 12, nat: 24, pres: 39 },
      trunk: { hfz: 9 },
    },
    14: {
      bmi: { min: 16.4, max: 23.0 },
      sitReachL: { hfz: 8 },
      sitReachR: { hfz: 8 },
      pacer: { hfz: 36, nat: 44, pres: 75 },
      plank: { hfz: 55, nat: 90, pres: 134 },
      pushup: { hfz: 14, nat: 24, pres: 40 },
      trunk: { hfz: 9 },
    },
  },

  Female: {
    11: {
      bmi: { min: 14.7, max: 21.2 },
      sitReachL: { hfz: 10 },
      sitReachR: { hfz: 10 },
      pacer: { hfz: 20, nat: 24, pres: 46 },
      plank: { hfz: 40, nat: 67, pres: 105 },
      pushup: { hfz: 7, nat: 13, pres: 20 },
      trunk: { hfz: 9 },
    },
    12: {
      bmi: { min: 15.2, max: 22.1 },
      sitReachL: { hfz: 10 },
      sitReachR: { hfz: 10 },
      pacer: { hfz: 23, nat: 26, pres: 49 },
      plank: { hfz: 45, nat: 69, pres: 127 },
      pushup: { hfz: 7, nat: 13, pres: 20 },
      trunk: { hfz: 9 },
    },
    13: {
      bmi: { min: 15.7, max: 22.9 },
      sitReachL: { hfz: 10 },
      sitReachR: { hfz: 10 },
      pacer: { hfz: 25, nat: 26, pres: 50 },
      plank: { hfz: 45, nat: 69, pres: 127 },
      pushup: { hfz: 7, nat: 13, pres: 21 },
      trunk: { hfz: 9 },
    },
    14: {
      bmi: { min: 16.2, max: 23.6 },
      sitReachL: { hfz: 10 },
      sitReachR: { hfz: 10 },
      pacer: { hfz: 27, nat: 27, pres: 50 },
      plank: { hfz: 45, nat: 79, pres: 134 },
      pushup: { hfz: 7, nat: 13, pres: 21 },
      trunk: { hfz: 9 },
    },
  },
};

function calculateBMI(weight, feet, inches) {
  let height = feet * 12 + inches;
  let weightKG = weight * 703;

  const bmi = weightKG / (height * height);

  return bmi;
}

button.addEventListener("click", function () {
  const row = document.querySelectorAll("#rows tr");

  const students = [];

  row.forEach((row) => {
    const student = {
      name: row.querySelector(".student-name").value,
      gender: row.querySelector(".gender").value,
      age: Number(row.querySelector(".student-age").value),
      weight: Number(row.querySelector(".weight").value),
      heightFt: Number(row.querySelector(".height-ft").value),
      heightIn: Number(row.querySelector(".height-in").value),
      sitReachL: Number(row.querySelector(".sitReachL").value),
      sitReachR: Number(row.querySelector(".sitReachR").value),
      pacer: Number(row.querySelector(".pacer").value),
      plank: Number(row.querySelector(".plank").value),
      pushup: Number(row.querySelector(".pushup").value),
      trunk: Number(row.querySelector(".trunk").value),
    };
    students.push(student);
  });

  /////// HEALTHY FITNESS ZONES

  function percentageHFZ(gender, age, exercise) {
    const matchingStudents = [];
    const hfzStudents = [];

    students.forEach((item) => {
      const studentCategory = standards[item.gender][item.age];
      const bmi = calculateBMI(item.weight, item.heightFt, item.heightIn);

      if (item.gender === gender && item.age === age) {
        matchingStudents.push(item);

        if (exercise === "sitReach") {
          if (
            item.sitReachL >= studentCategory.sitReachL.hfz &&
            item.sitReachR >= studentCategory.sitReachR.hfz
          ) {
            hfzStudents.push(item);
          }
        } else if (exercise === "bmi") {
          if (
            bmi >= studentCategory.bmi.min &&
            bmi <= studentCategory.bmi.max
          ) {
            hfzStudents.push(item);
          }
        } else if (item[exercise] >= studentCategory[exercise].hfz) {
          hfzStudents.push(item);
        }
      }
    });

    const hfzPercent =
      matchingStudents.length === 0
        ? 0
        : (hfzStudents.length / matchingStudents.length) * 100;
    console.log(
      `${gender} | age ${age} | ${exercise} | ${hfzPercent.toFixed(1)}%`,
    );
  }

  const genders = ["Male", "Female"];
  const ages = [11, 12, 13, 14];
  const exercises = ["bmi", "sitReach", "pacer", "plank", "pushup", "trunk"];

  genders.forEach((gender) => {
    ages.forEach((age) => {
      exercises.forEach((exercise) => {
        percentageHFZ(gender, age, exercise);
      });
    });
  });

  console.log();

  /////// PRESIDENTIAL FITNESS STANDARDS

  function sortZones() {
    natList.innerHTML = "";
    presList.innerHTML = "";

    students.forEach((item) => {
      const li = document.createElement("li");
      const studentCategory = standards[item.gender][item.age];

      if (
        item.pushup >= studentCategory.pushup.pres &&
        item.pacer >= studentCategory.pacer.pres &&
        item.plank >= studentCategory.plank.pres
      ) {
        li.textContent = item.name;
        presList.appendChild(li);
      } else if (
        item.pushup >= studentCategory.pushup.nat &&
        item.pacer >= studentCategory.pacer.nat &&
        item.plank >= studentCategory.plank.nat
      ) {
        li.textContent = item.name;
        natList.appendChild(li);
      } else if (
        item.pushup >= studentCategory.pushup.hfz &&
        item.pacer >= studentCategory.pacer.hfz &&
        item.plank >= studentCategory.plank.hfz
      ) {
        li.textContent = item.name;
        console.log(li);
      }
    });
  }

  sortZones();
});
