
import {
  Activity,
  BookOpen,
  Boxes,
  BriefcaseBusiness,
  CircleHelp,
  Code2,
  Compass,
  FileText,
  FolderKanban,
  Gauge,
  Home,
  Layers3,
  Mail,
  Package,
  Settings2,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

export const navigationGroups = [
  {
    title: "Workspace",
    items: [
      { label: "Overview", path: "/", icon: Gauge },
      { label: "Shop", path: "/shop", icon: Package },
      { label: "Collections", path: "/collections", icon: Layers3 },
      { label: "Projects", path: "/projects", icon: FolderKanban },
    ],
  },
  {
    title: "Discover",
    items: [
      { label: "Journal", path: "/journal", icon: BookOpen },
      { label: "Tools & Stack", path: "/tools", icon: Code2 },
      { label: "About Studio", path: "/about", icon: Compass },
    ],
  },
  {
    title: "Connect",
    items: [
      { label: "Contact", path: "/contact", icon: Mail },
      { label: "FAQs", path: "/faq", icon: CircleHelp },
    ],
  },
];

export const sidebarBottomLinks = [
  { label: "Licensing", path: "/licensing", icon: ShieldCheck },
  { label: "Settings", path: "/settings", icon: Settings2 },
];

export const sidebarRailItems = [
  { label: "Overview", path: "/", icon: Home },
  { label: "Shop", path: "/shop", icon: Package },
  { label: "Projects", path: "/projects", icon: BriefcaseBusiness },
  { label: "Journal", path: "/journal", icon: BookOpen },
  { label: "Tools", path: "/tools", icon: Wrench },
];

export const workspaceInfo = {
  name: "Veyora Studio",
  description: "Creative workspace",
  initials: "V",
};

export const navigationMeta = {
  version: "01.0",
  status: "All systems operational",
};
