import {
  BriefcaseBusiness,
  Code2,
  FolderKanban,
  GraduationCap,
  Mail,
  Medal,
  Trophy,
  UserRound,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type PortfolioSection = {
  id: string;
  label: string;
  icon: LucideIcon;
};

export const navigationSections: PortfolioSection[] = [
  { id: "about", label: "About", icon: UserRound },
  { id: "experience", label: "Experience", icon: BriefcaseBusiness },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "coding-profiles", label: "Coding Profiles", icon: Code2 },
  { id: "achievement", label: "Achievement", icon: Trophy },
  { id: "contests", label: "Contests", icon: Medal },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "contact", label: "Contact", icon: Mail },
];
