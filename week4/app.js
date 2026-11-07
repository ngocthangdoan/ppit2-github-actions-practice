
const { getProjectInfo } = require("./project");

const info = getProjectInfo();

console.log("Project:", info.project);
console.log("Student:", info.student);
console.log(info.message);

