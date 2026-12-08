import {
  BookOpen,
  CalendarDays,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  MessageSquareText,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Visually emphasized (Project Studio, per the PRD). */
  primary?: boolean;
  /** Not built yet — shown as "Soon" and not clickable. */
  soon?: boolean;
};

export const APP_NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Project Studio", icon: FolderKanban, primary: true },
  { href: "/assistant", label: "AI Assistant", icon: MessageSquareText },
  { href: "/courses", label: "AP Course Hub", icon: BookOpen, soon: true },
  { href: "/exam-prep", label: "Exam Prep", icon: GraduationCap, soon: true },
  { href: "/planner", label: "Planner", icon: CalendarDays, soon: true },
];
