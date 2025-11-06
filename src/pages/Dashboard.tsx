import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, FileText, Heart, Plus, Search, Calendar, MapPin, Image as ImageIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { StatusBadge } from "@/components/StatusBadge";

interface Report {
  id: string;
  campus: string;
  category: string;
  title: string;
  description: string;
  location: string;
  priority?: string;
  affectedCount?: string;
  email?: string;
  image?: string | null;
  status: "open" | "in-progress" | "resolved";
  upvotes: number;
  createdAt: string;
  updates: Array<{
    message: string;
    timestamp: string;
  }>;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState<Report[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  useEffect(() => {
    const savedReports = JSON.parse(localStorage.getItem("campusReports") || "[]");
    setReports(savedReports);
  }, []);

  const filteredReports = reports.filter(report =>
    report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalReports = reports.length;
  const totalUpvotes = reports.reduce((sum, report) => sum + report.upvotes, 0);
  const resolvedIssues = reports.filter(r => r.status === "resolved").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-mint via-background to-soft-blue">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-4xl shadow-lg">
              👤
            </div>
            <div>
              <h1 className="text-3xl font-bold">Welcome back, Student!</h1>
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

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-blush to-card hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Reports</p>
                <p className="text-3xl font-bold">{totalReports}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-to-br from-soft-blue to-card hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Upvotes</p>
                <p className="text-3xl font-bold">{totalUpvotes}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-to-br from-mint to-card hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-status-resolved/10 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-status-resolved" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Resolved Issues</p>
                <p className="text-3xl font-bold">{resolvedIssues}</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search reports by title, location, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-4">My Reports ({filteredReports.length})</h2>
          {filteredReports.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No reports found. Start by reporting your first issue!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <Card 
                  key={report.id} 
                  className="p-4 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedReport(report)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg">{report.title}</h3>
                        {report.image && <ImageIcon className="w-4 h-4 text-muted-foreground" />}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{report.description}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2 flex-wrap">
                        <Badge variant="secondary">{report.category}</Badge>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {report.campus}
                        </span>
                        <span>•</span>
                        <span>{report.location}</span>
                      </div>
                    </div>
                    <StatusBadge status={report.status} />
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Heart className="w-4 h-4 fill-coral text-coral" />
                        {report.upvotes}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(report.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={(e) => {
                      e.stopPropagation();
                      setSelectedReport(report);
                    }}>
                      View Details
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </Card>

        {selectedReport && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedReport(null)}>
            <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">{selectedReport.title}</h2>
                    <div className="flex items-center gap-2 mb-2">
                      <StatusBadge status={selectedReport.status} />
                      <Badge variant="secondary">{selectedReport.category}</Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedReport(null)}>✕</Button>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-1">Description</h3>
                    <p className="text-muted-foreground">{selectedReport.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-semibold mb-1">Campus</h3>
                      <p className="text-muted-foreground">{selectedReport.campus}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Location</h3>
                      <p className="text-muted-foreground">{selectedReport.location}</p>
                    </div>
                  </div>

                  {selectedReport.priority && (
                    <div>
                      <h3 className="font-semibold mb-1">Issue Type</h3>
                      <p className="text-muted-foreground capitalize">{selectedReport.priority}</p>
                    </div>
                  )}

                  {selectedReport.affectedCount && (
                    <div>
                      <h3 className="font-semibold mb-1">People Affected</h3>
                      <p className="text-muted-foreground">{selectedReport.affectedCount}</p>
                    </div>
                  )}

                  {selectedReport.image && (
                    <div>
                      <h3 className="font-semibold mb-2">Attached Image</h3>
                      <img src={selectedReport.image} alt="Issue" className="w-full rounded-lg" />
                    </div>
                  )}

                  <div>
                    <h3 className="font-semibold mb-2">Timeline</h3>
                    <div className="space-y-2">
                      {selectedReport.updates.map((update, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm">
                          <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                          <div>
                            <p className="text-muted-foreground">{update.message}</p>
                            <p className="text-xs text-muted-foreground">{new Date(update.timestamp).toLocaleString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center gap-1">
                      <Heart className="w-5 h-5 fill-coral text-coral" />
                      <span className="font-semibold">{selectedReport.upvotes} upvotes</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      Reported on {new Date(selectedReport.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
