import { Navbar } from "@/components/Navbar";
import { IssueCard } from "@/components/IssueCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, TrendingUp, CheckCircle, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Mock user data
const userData = {
  name: "Alex Johnson",
  avatar: "👤",
  totalReports: 8,
  totalUpvotes: 145,
  resolvedIssues: 3,
};

const myReports = [
  {
    id: "1",
    title: "Broken Water Fountain in Science Building",
    description: "The water fountain on the 2nd floor has been leaking for days.",
    category: "Plumbing",
    location: "Science Building - Floor 2",
    upvotes: 24,
    status: "open" as const,
    date: "2024-01-15"
  },
  {
    id: "4",
    title: "Broken Projector in Lecture Hall",
    description: "The projector keeps cutting out during classes.",
    category: "Technology",
    location: "Building A - Room 205",
    upvotes: 31,
    status: "resolved" as const,
    date: "2024-01-10"
  },
];

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-mint via-background to-soft-blue">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-4xl shadow-lg">
              {userData.avatar}
            </div>
            <div>
              <h1 className="text-3xl font-bold">Welcome back, {userData.name}!</h1>
              <p className="text-muted-foreground">Track your reports and make a difference</p>
            </div>
          </div>
          
          <Button 
            variant="hero" 
            size="lg"
            onClick={() => navigate("/report")}
            className="gap-2"
          >
            <Plus className="w-5 h-5" />
            Submit New Issue
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-blush to-card hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Reports</p>
                <p className="text-3xl font-bold">{userData.totalReports}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-to-br from-soft-blue to-card hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Upvotes</p>
                <p className="text-3xl font-bold">{userData.totalUpvotes}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-to-br from-mint to-card hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-status-resolved/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-status-resolved" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Resolved Issues</p>
                <p className="text-3xl font-bold">{userData.resolvedIssues}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* My Reports */}
        <div className="animate-fade-in">
          <h2 className="text-2xl font-bold mb-6">My Reports</h2>
          
          {myReports.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myReports.map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <p className="text-lg text-muted-foreground mb-4">
                You haven't submitted any reports yet.
              </p>
              <Button 
                variant="hero"
                onClick={() => navigate("/report")}
              >
                Submit Your First Issue
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
