const courses = [
  { name: "Math", grade: "10", details: "Algebra and Geometry" },
  { name: "Biology", grade: "11", details: "Cell structure and genetics" }
];

function renderCourses(filterGrade = null) {
  const list = document.getElementById("course-list");
  list.innerHTML = "";

  const filteredCourses = filterGrade? courses.filter(course => course.grade === filterGrade)
    : courses;

  for (const course of filteredCourses) {
    const card = document.createElement("div");
    card.className = "course-card";

    const title = document.createElement("h3");
    title.textContent = course.name;

    const grade = document.createElement("p");
    grade.textContent = `Grade: ${course.grade}`;

    const details = document.createElement("p");
    details.textContent = `Details: ${course.details}`;

    card.appendChild(title);
    card.appendChild(grade);
    card.appendChild(details);
    list.appendChild(card);
  }
}

renderCourses();

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    const grade = button.dataset.grade;
    renderCourses(grade);
  });
});

document.getElementById("show-all").addEventListener("click", () => {
  renderCourses();
});
