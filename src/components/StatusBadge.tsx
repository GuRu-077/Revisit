import { Badge } from "@/components/ui/badge";

type Status = "open" | "in-progress" | "resolved";

interface StatusBadgeProps {
  status: Status;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const statusLabels = {
    open: "Open",
    "in-progress": "In Progress",
    resolved: "Resolved",
  };

  return (
    <Badge variant={status} className="capitalize">
      {statusLabels[status]}
    </Badge>
  );
};
