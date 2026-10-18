export type Project = {
  name: string;
  url: string;
  initials: string;
  summary: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    name: "Woody Ford",
    url: "https://woodyford.me",
    initials: "WF",
    summary: "A custom personal website — designed, built, and launched by 3BI.",
    tags: ["Website", "Design", "Mobile-first"],
  },
];
