import {
  Briefcase,
  Building2,
  FileText,
  MapPin,
  MessagesSquare,
  ScanSearch,
  type LucideIcon,
} from "lucide-react";

/* One line icon for each category, in the site's own set. These were emoji
   until 2026-12-24: every device drew them differently, and Windows shows the
   UAE flag as the two letters "AE". */
const ICONS: Record<string, LucideIcon> = {
  "CV Tips": FileText,
  "UAE Job Market": MapPin,
  "ATS Guide": ScanSearch,
  "Career Advice": Briefcase,
  "Interview Tips": MessagesSquare,
  "Industry Guide": Building2,
};

export function CategoryIcon({ category }: { category: string }) {
  const Icon = ICONS[category] ?? FileText;
  return <Icon size={20} aria-hidden="true" />;
}
