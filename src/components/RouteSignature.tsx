import { Compass, School, BadgeCheck } from "lucide-react";

const STOPS = [
  { icon: Compass, label: "You, right now" },
  { icon: School, label: "Pick a course and school" },
  { icon: BadgeCheck, label: "Become a scholar" },
];

export default function RouteSignature() {
  return (
    <div className="mx-auto mt-10 max-w-2xl px-2">
      <div className="route-track flex items-start justify-between">
        {STOPS.map(({ icon: Icon, label }) => (
          <div key={label} className="relative z-10 flex-1 px-1 text-center">
            <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-route bg-paper text-route">
              <Icon size={15} />
            </div>
            <p className="text-[12px] font-bold leading-tight text-ink">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
