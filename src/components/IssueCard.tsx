import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { Heart, MapPin } from "lucide-react";
import { useState } from "react";

interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  upvotes: number;
  status: "open" | "in-progress" | "resolved";
  date: string;
}

interface IssueCardProps {
  issue: Issue;
  onUpvote?: (id: string) => void;
}

export const IssueCard = ({ issue, onUpvote }: IssueCardProps) => {
  const [isUpvoted, setIsUpvoted] = useState(false);
  const [upvoteCount, setUpvoteCount] = useState(issue.upvotes);

  const handleUpvote = () => {
    if (!isUpvoted) {
      setUpvoteCount(upvoteCount + 1);
      setIsUpvoted(true);
      onUpvote?.(issue.id);
    }
  };

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-card animate-fade-in">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-1">{issue.title}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <MapPin className="w-4 h-4" />
            <span>{issue.location}</span>
          </div>
        </div>
        <StatusBadge status={issue.status} />
      </div>
      
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {issue.description}
      </p>
      
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground bg-accent px-3 py-1 rounded-full">
          {issue.category}
        </span>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={handleUpvote}
          className={`gap-2 ${isUpvoted ? 'text-coral' : ''}`}
          aria-label={`Upvote issue: ${issue.title}`}
        >
          <Heart className={`w-4 h-4 ${isUpvoted ? 'fill-coral' : ''}`} />
          <span className="font-semibold">{upvoteCount}</span>
        </Button>
      </div>
    </Card>
  );
};
