import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { IssueCard } from "@/components/IssueCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/campus-hero.jpg";

// Mock data
const mockIssues = [
  {
    id: "1",
    title: "Broken Water Fountain in Science Building",
    description: "The water fountain on the 2nd floor has been leaking for days. It's creating a puddle that could be a safety hazard.",
    category: "Plumbing",
    location: "Science Building - Floor 2",
    upvotes: 24,
    status: "open" as const,
    date: "2024-01-15"
  },
  {
    id: "2",
    title: "Library AC Not Working",
    description: "The air conditioning in the main library study area has been broken for over a week. It's too hot to study comfortably.",
    category: "HVAC",
    location: "Main Library - Study Hall",
    upvotes: 42,
    status: "in-progress" as const,
    date: "2024-01-14"
  },
  {
    id: "3",
    title: "Cracked Sidewalk Near Gym",
    description: "Large crack in the sidewalk that's a tripping hazard, especially at night when visibility is low.",
    category: "Safety",
    location: "Fitness Center - Main Entrance",
    upvotes: 18,
    status: "open" as const,
    date: "2024-01-13"
  },
  {
    id: "4",
    title: "Broken Projector in Lecture Hall",
    description: "The projector keeps cutting out during classes. Already reported to IT but needs urgent attention.",
    category: "Technology",
    location: "Building A - Room 205",
    upvotes: 31,
    status: "resolved" as const,
    date: "2024-01-10"
  },
  {
    id: "5",
    title: "Lighting Issue in Parking Lot C",
    description: "Several lights are out in the north section, making it dark and unsafe at night.",
    category: "Safety",
    location: "Parking Lot C - North Section",
    upvotes: 56,
    status: "in-progress" as const,
    date: "2024-01-12"
  },
  {
    id: "6",
    title: "Damaged Door in Residence Hall",
    description: "The main entrance door doesn't close properly, compromising building security.",
    category: "Maintenance",
    location: "West Residence Hall",
    upvotes: 12,
    status: "open" as const,
    date: "2024-01-16"
  }
];

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const navigate = useNavigate();

  const filteredIssues = mockIssues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         issue.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         issue.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || issue.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || issue.status === statusFilter;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-mint via-background to-soft-blue">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blush to-soft-blue py-16 px-4 overflow-hidden">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Make Your Campus Better, <span className="text-coral">Together</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Report issues, track progress, and help create a safer, better campus for everyone.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  variant="hero" 
                  size="lg"
                  onClick={() => navigate("/report")}
                  className="gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Report a Campus Issue
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => navigate("/dashboard")}
                >
                  View My Dashboard
                </Button>
              </div>
            </div>
            
            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden shadow-2xl animate-scale-in">
              <img 
                src={heroImage} 
                alt="Diverse group of students on campus with buildings and trees in background" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="bg-card rounded-xl shadow-md p-6 space-y-4">
          <h2 className="text-2xl font-bold mb-4">Browse Campus Issues</h2>
          
          <div className="grid md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <label htmlFor="search" className="block text-sm font-medium mb-2">
                Search Issues
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="search"
                  type="text"
                  placeholder="Search by title, description, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  aria-label="Search issues"
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="category-filter" className="block text-sm font-medium mb-2">
                Category
              </label>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger id="category-filter" aria-label="Filter by category">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent className="bg-popover z-50">
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Plumbing">Plumbing</SelectItem>
                  <SelectItem value="HVAC">HVAC</SelectItem>
                  <SelectItem value="Safety">Safety</SelectItem>
                  <SelectItem value="Technology">Technology</SelectItem>
                  <SelectItem value="Maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label htmlFor="status-filter" className="block text-sm font-medium mb-2">
                Status
              </label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger id="status-filter" aria-label="Filter by status">
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent className="bg-popover z-50">
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Issues Grid */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIssues.map((issue) => (
            <IssueCard 
              key={issue.id} 
              issue={issue}
              onUpvote={(id) => console.log(`Upvoted issue ${id}`)}
            />
          ))}
        </div>
        
        {filteredIssues.length === 0 && (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">No issues found matching your filters.</p>
            <Button 
              variant="hero" 
              className="mt-4"
              onClick={() => {
                setSearchQuery("");
                setCategoryFilter("all");
                setStatusFilter("all");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Index;
