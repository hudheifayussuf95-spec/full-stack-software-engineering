interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Hudheifa Yussuf",
  location: "Garissa, Kenya",
  goals: ["Learn full-stack development", "Build real projects", "Get a software job"],
  githubUrl: "https://github.com/hudheifayussuf95-spec",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my main goal is to ${member.goals[0].toLowerCase()}.`;
}

console.log(introduce(me));
