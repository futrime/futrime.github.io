export interface Project {
  name: string;
  repo: string;
  stars: string;
  summary: string;
  role: string;
}

export const humanize: Project = {
  name: "Humanize",
  repo: "humanfia/humanize",
  stars: "566",
  summary: "The agent flow system that runs Claude Code, Codex and other coding agents in loops until the task is done.",
  role: "Project lead",
};

/** The parts of the LeviLamina ecosystem I build. */
export const ecosystem: Project[] = [
  {
    name: "lip",
    repo: "LiteLDev/lip",
    stars: "74",
    summary: "Sets up and runs a LeviLamina server, and installs and updates its mods.",
    role: "Creator and lead developer",
  },
  {
    name: "LeviLauncher",
    repo: "LiteLDev/LeviLauncher",
    stars: "573",
    summary: "The launcher for Minecraft: Bedrock Edition on Windows and macOS.",
    role: "Core developer",
  },
  {
    name: "Be.D.D.",
    repo: "LiteLDev/BeDD",
    stars: "5",
    summary: "End-to-end tests for client mods: scripts and agents drive several games at once, in the background.",
    role: "Lead developer",
  },
  {
    name: "bedboo",
    repo: "LiteLDev/bedboo",
    stars: "7",
    summary: "A Bedrock Edition bot library with a mineflayer-compatible API.",
    role: "Lead developer",
  },
];
