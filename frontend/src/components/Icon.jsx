import {
  LayoutDashboard,
  Users,
  Building2,
  BarChart3,
  Settings,
  Plus,
  LogOut,
  Search,
  Bell,
  HelpCircle,
  TrendingUp,
  UserPlus,
  CheckCircle2,
  MoreVertical,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  ListFilter,
  UserCheck,
  CalendarX2,
  History,
  Copy,
  MapPin,
  Map,
  IdCard,
  FileText,
  Info,
  Save,
  Loader2,
  User,
  Briefcase,
  X,
  Construction,
  Activity,
} from "lucide-react";

const ICONS = {
  dashboard: LayoutDashboard,
  groups: Users,
  domain: Building2,
  assessment: BarChart3,
  settings: Settings,
  add: Plus,
  logout: LogOut,
  search: Search,
  notifications: Bell,
  help: HelpCircle,
  trending_up: TrendingUp,
  person_add: UserPlus,
  check_circle: CheckCircle2,
  more_vert: MoreVertical,
  edit: Pencil,
  delete: Trash2,
  visibility: Eye,
  visibility_off: EyeOff,
  mail: Mail,
  lock: Lock,
  arrow_forward: ArrowRight,
  arrow_back: ArrowLeft,
  chevron_left: ChevronLeft,
  chevron_right: ChevronRight,
  refresh: RefreshCw,
  filter_list: ListFilter,
  person_check: UserCheck,
  event_busy: CalendarX2,
  work_history: History,
  content_copy: Copy,
  location_on: MapPin,
  map: Map,
  contact_page: IdCard,
  description: FileText,
  info: Info,
  save: Save,
  sync: Loader2,
  person: User,
  work: Briefcase,
  close: X,
  construction: Construction,
  monitor_heart: Activity,
};

/**
 * Icône basée sur lucide-react (bundlée à la compilation, aucune requête réseau
 * vers une CDN de polices). `name` reprend les noms Material Symbols du design
 * original pour rester lisible et facile à faire correspondre aux maquettes Stitch.
 */
export default function Icon({ name, size = 20, className = "", spin = false, ...props }) {
  const Cmp = ICONS[name] || Info;
  return (
    <Cmp
      size={size}
      className={`inline-block ${spin ? "animate-spin" : ""} ${className}`}
      strokeWidth={2}
      {...props}
    />
  );
}
