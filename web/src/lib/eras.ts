export type Era = {
  slug: string;
  name: string;
  title: string;
  chapter: string;
  theme: string;
  introduction: string;
  stories: { label: string; title: string; description: string }[];
};

export const eras: Record<string, Era> = {
  aadi: {
    slug: "aadi",
    name: "AADI",
    title: "The Origin",
    chapter: "01",
    theme: "era--aadi",
    introduction:
      "Before stadium lights and scoreboards, there were open grounds, practiced skill, and a love of play. Meet the roots that helped shape India's sporting spirit.",
    stories: [
      {
        label: "PRECISION",
        title: "Archery",
        description: "Focus, patience, and a steady hand—skills carried across generations.",
      },
      {
        label: "DISCIPLINE",
        title: "Kalaripayattu",
        description: "A movement tradition where athleticism and mindful practice meet.",
      },
      {
        label: "STRATEGY",
        title: "Chaturanga",
        description: "An ancient strategy game often described as an ancestor of modern chess.",
      },
    ],
  },
  virasat: {
    slug: "virasat",
    name: "VIRASAT",
    title: "The Legacy",
    chapter: "02",
    theme: "era--virasat",
    introduction:
      "Some games are more than games. They live in neighbourhoods, schoolyards, family stories, and the heroes who made a nation believe.",
    stories: [
      {
        label: "THE COURTYARD",
        title: "Kabaddi, kho-kho & mallakhamb",
        description: "Fast thinking, teamwork, and fearless movement—traditions that thrive together.",
      },
      {
        label: "THE AKHARA",
        title: "Kushti",
        description: "Strength and control, shaped by dedicated practice and generations of craft.",
      },
      {
        label: "THE GOLDEN ERA",
        title: "Indian hockey",
        description: "A legacy of artistry and achievement that inspired fans across the country.",
      },
      {
        label: "THE LEGENDS WALL",
        title: "The people behind the moments",
        description: "A place to celebrate the athletes and community voices who carried the legacy forward.",
      },
      {
        label: "THE URJA ARCHIVE",
        title: "Past editions",
        description: "Revisit the stories, teams, and defining moments of URJA editions gone by.",
      },
    ],
  },
  udaan: {
    slug: "udaan",
    name: "UDAAN",
    title: "The Transformation",
    chapter: "03",
    theme: "era--udaan",
    introduction:
      "The local ground became a global stage. Follow the moments, matches, and new leagues that brought Indian sport to the world.",
    stories: [
      {
        label: "A NATION BELIEVES",
        title: "1983 Cricket World Cup",
        description: "A landmark victory that changed how a generation imagined the game.",
      },
      {
        label: "A NEW FRONTIER",
        title: "Olympic gold",
        description: "Abhinav Bindra's historic Beijing 2008 win opened a new chapter in Indian shooting.",
      },
      {
        label: "A BIGGER STAGE",
        title: "IPL & Pro Kabaddi",
        description: "New leagues brought familiar sports to fresh audiences and louder arenas.",
      },
    ],
  },
  vijay: {
    slug: "vijay",
    name: "VIJAY",
    title: "The Future",
    chapter: "04",
    theme: "era--vijay",
    introduction:
      "The future of Indian sport is already in motion—in every new record, every bold prediction, and every student who steps onto the URJA field.",
    stories: [
      {
        label: "NEW RECORDS",
        title: "A new generation",
        description: "Neeraj Chopra, Gukesh, and rising athletes keep expanding what is possible.",
      },
      {
        label: "TEAM INDIA",
        title: "A collective win",
        description: "India's Chess Olympiad victories show what focused teams can achieve together.",
      },
      {
        label: "YOUR TURN",
        title: "URJA champions",
        description: "The next name on the scoreboard could belong to someone in your college.",
      },
    ],
  },
};
