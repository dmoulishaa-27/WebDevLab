const projects = [
  { id: 1, title: "Landing Page", tech: "HTML",       likes: 10 },
  { id: 2, title: "To-Do App",    tech: "JavaScript", likes: 25 },
  { id: 3, title: "Weather App",  tech: "JavaScript", likes: 40 },
  { id: 4, title: "Blog Design",  tech: "CSS",        likes: 15 }
];

console.log("--- For loop ---");
for (let i = 0; i < projects.length; i++) {
  console.log(`${projects[i].id}. ${projects[i].title}`);
}


const titles = projects.map(project => project.title);
console.log("Titles:", titles);


const jsProjects = projects.filter(project => project.tech === "JavaScript");
console.log("JS Projects:", jsProjects);


const totalLikes = projects.reduce((sum, project) => sum + project.likes, 0);
console.log("Total Likes:", totalLikes);


const newProject = { id: 5, title: "Quiz App", tech: "JavaScript", likes: 30 };
const updatedProjects = [...projects, newProject];
console.log("Updated length:", updatedProjects.length);

console.log("Original length:", projects.length);
