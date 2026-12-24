import { SquareTerminal } from "lucide-react";
import GithubIcon from "@/assets/github.svg";

export type ProfileId = "github" | "hackTheBox" | "linkedIn" | "rootMe" | "tryHackMe";

interface Profile {
  name: string;
  username: string;
  url: string;
  icon: typeof GithubIcon | typeof SquareTerminal;
}

export const profiles = {
  github: {
    name: "GitHub",
    username: "506f6c6c7578",
    url: "https://github.com/506f6c6c7578",
    icon: GithubIcon,
  },
  tryHackMe: {
    name: "TryHackMe",
    username: "506f6c6c7578",
    url: "https://tryhackme.com/p/506f6c6c7578",
    icon: SquareTerminal,
  },
} satisfies Partial<Record<ProfileId, Profile>>;

export const profileList = Object.entries(profiles).map(([id, profile]) => ({
  id: id as keyof typeof profiles,
  ...profile,
}));
