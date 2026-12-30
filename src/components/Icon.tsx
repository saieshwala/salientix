import {
  BellRing,
  Building2,
  ChartNoAxesCombined,
  CircleCheck,
  ClipboardList,
  Compass,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  LayoutDashboard,
  MessageCircle,
  MessagesSquare,
  MousePointerClick,
  QrCode,
  ShoppingBag,
  Stethoscope,
  User,
  UtensilsCrossed,
  Workflow,
  type LucideProps,
} from "lucide-react";

/** Icons that data files can refer to by name. Add new Lucide icons here. */
const icons = {
  bag: ShoppingBag,
  bell: BellRing,
  building: Building2,
  chart: ChartNoAxesCombined,
  circleCheck: CircleCheck,
  clipboard: ClipboardList,
  compass: Compass,
  dashboard: LayoutDashboard,
  flask: FlaskConical,
  graduation: GraduationCap,
  heartPulse: HeartPulse,
  message: MessageCircle,
  messages: MessagesSquare,
  pointer: MousePointerClick,
  qr: QrCode,
  stethoscope: Stethoscope,
  user: User,
  utensils: UtensilsCrossed,
  workflow: Workflow,
};

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Glyph = icons[name];
  return <Glyph aria-hidden strokeWidth={1.75} {...props} />;
}

/** Lucide no longer ships brand icons, so Instagram and LinkedIn are drawn here. */
export function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.3 6.7h.01" strokeWidth={2.4} />
    </svg>
  );
}

export function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.75 11v5.5M11.5 16.5V11M11.5 13.5a2.5 2.5 0 0 1 5 0v3" />
      <path d="M7.75 7.6h.01" strokeWidth={2.4} />
    </svg>
  );
}
