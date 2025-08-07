document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("course-list");

  fetch("courses.json")
    .then(res => res.json())
    .then(data => {
      data.forEach(course => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
          <h3>${course.title}</h3>
          <p><strong>Instructor:</strong> ${course.instructor}</p>
          <a class="watch-btn" href="course.html?id=${course.id}">Watch</a>
        `;
        container.appendChild(div);
      });
    });
});
