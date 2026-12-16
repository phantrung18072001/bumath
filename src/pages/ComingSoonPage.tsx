import { useNavigate } from "react-router-dom";
import { BmEmptyState } from "@/components/shared/BmEmptyState";

export interface ComingSoonPageProps {
  title: string;
  description: string;
  backTo?: string;
  backLabel?: string;
}

export default function ComingSoonPage({
  title,
  description,
  backTo,
  backLabel,
}: ComingSoonPageProps) {
  const navigate = useNavigate();

  return (
    <div className="py-8">
      <BmEmptyState
        expression="focus"
        title={title}
        description={description}
        actionLabel={backTo ? backLabel : undefined}
        onAction={backTo ? () => navigate(backTo) : undefined}
      />
    </div>
  );
}

