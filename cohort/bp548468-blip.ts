interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Beatrice Peter",
  location: "Garissa, Kenya",
  goals: [
    "Learn full-stack software engineering",
    "Improve my programming skills",
    "Build real-world applications"
  ],
  githubUrl: "https://github.com/bp548468-blip"
};

function introduce(member: CohortMember): string {
  return `My name is ${member.name}, I am from ${member.location}, and my goals are: ${member.goals.join(", ")}.`;
}

console.log(introduce(member));