import { User, UserX } from "lucide-react";

interface ChairNodeProps {
  data: {
    vacant: boolean;
    label: string;
  };
}

const ChairNode = ({ data }: ChairNodeProps) => (
  <div className="relative group">
    <div
      className={`
        w-20 h-20
        rounded-full
        flex flex-col items-center justify-center
        transition-all duration-300
        border-2 shadow-lg
        backdrop-blur-sm
        ${
          data.vacant
            ? "border-emerald-600 bg-emerald-50/80 hover:bg-emerald-100/90"
            : "border-rose-600 bg-rose-50/80 hover:bg-rose-100/90"
        }
      `}
    >
      {data.vacant ? (
        <User className="w-8 h-8 stroke-emerald-700 stroke-[1.5]" />
      ) : (
        <UserX className="w-8 h-8 stroke-rose-700 stroke-[1.5]" />
      )}
      <span
        className={`
        text-xs font-medium mt-1
        ${data.vacant ? "text-emerald-800" : "text-rose-800"}
      `}
      >
        {data.label}
      </span>
    </div>

    {/* Hover Effect */}
    <div
      className={`
      absolute -inset-1
      rounded-full
      transition-opacity duration-300
      opacity-0 group-hover:opacity-100
      ${data.vacant ? "bg-emerald-200/20" : "bg-rose-200/20"}
    `}
    />
  </div>
);

export default ChairNode;
