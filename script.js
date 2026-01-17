fetch("data/skills.json")
  .then(res => res.json())
  .then(data => {
    const skillsDiv = document.getElementById("skills");
    data.skills.forEach(skill => {
      const span = document.createElement("span");
      span.innerText = skill;
      skillsDiv.appendChild(span);
    });
  });

fetch("data/projects.json")
  .then(res => res.json())
  .then(data => {
    const projectsDiv = document.getElementById("projects");
    data.projects.forEach(project => {
      const card = document.createElement("div");
      card.className = "project-card";
      card.innerHTML = `
        <img src="${project.image}">
        <div class="project-content">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </div>
      `;
      projectsDiv.appendChild(card);
    });
  });
