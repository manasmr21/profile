type ThemeText = { light: string; dark: string };

export type ProfileTab = {
  title: string;
  rows: readonly (readonly [label: string, value: string | ThemeText])[];
};

export type Profile = {
  name: string;
  role: string;
  level: number;
  experience: string;
  sprites: { light: string; dark: string };
  effects: ThemeText;
  links: { portfolio: string; resume: string; email: string };
  tabs: readonly ProfileTab[];
};

const experience = "13 months";
const effects = { light: "Touch Grass Debuff", dark: "Night Owl Buff" };

export const profile: Profile = {
  name: "Manas Manthan Rout",
  role: "Full Stack Developer",
  level: 13,
  experience,
  sprites: {
    light: "/animated-character-light.png",
    dark: "/animated-character-dark.png",
  },
  effects,
  links: {
    portfolio: "https://manasmr.online/",
    resume: "/manasmr_resume.pdf",
    email: "manasmr934@gmail.com",
  },
  tabs: [
    {
      title: "Status",
      rows: [
        ["HP", "Alive & Debugging"],
        ["Guild", "None"],
        ["Recruitment", "Open"],
        ["Effect", effects],
      ],
    },
    {
      title: "Attributes",
      rows: [
        ["Experience", experience],
        ["Class", "Full Stack"],
        ["Skills", "React · Node.js · MongoDB"],
      ],
    },
    {
      title: "Quests",
      rows: [
        ["Main", "Grievance System"],
        ["Side", "Kojjin POS"],
        ["Current", "Sundari Cosmetics"],
      ],
    },
  ],
};
