import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Upload, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const ReportIssue = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    campus: "",
    category: "",
    title: "",
    description: "",
    location: "",
    priority: "",
    affectedCount: "",
    email: "",
  });
  
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateField = (field: string, value: string) => {
    if (field === "email" && value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
    return value.trim().length > 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: Record<string, boolean> = {};
    const requiredFields = ["campus", "category", "title", "description", "location"];
    
    requiredFields.forEach(field => {
      if (!formData[field as keyof typeof formData].trim()) {
        newErrors[field] = true;
      }
    });

    if (formData.email && !validateField("email", formData.email)) {
      newErrors.email = true;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast({
        title: "Please fix the errors",
        description: "Some required fields are missing or invalid.",
        variant: "destructive",
      });
      return;
    }

    // Save to localStorage
    const existingReports = JSON.parse(localStorage.getItem("campusReports") || "[]");
    const newReport = {
      id: Date.now().toString(),
      ...formData,
      image: imagePreview,
      status: "open",
      upvotes: 0,
      createdAt: new Date().toISOString(),
      updates: [{
        message: "Issue reported",
        timestamp: new Date().toISOString()
      }]
    };
    existingReports.push(newReport);
    localStorage.setItem("campusReports", JSON.stringify(existingReports));

    toast({
      title: "Issue submitted!",
      description: "Thank you for helping improve our campus.",
    });
    
    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: false }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-mint via-background to-soft-blue">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card className="p-8 shadow-xl animate-fade-in">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Report a Campus Issue</h1>
            <p className="text-muted-foreground">
              Help us make campus better by reporting issues you've noticed.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Campus Selection */}
            <div>
              <Label htmlFor="campus" className="text-base font-semibold">
                Campus <span className="text-coral">*</span>
              </Label>
              <Select 
                value={formData.campus} 
                onValueChange={(value) => handleChange("campus", value)}
              >
                <SelectTrigger 
                  id="campus"
                  className={errors.campus ? "border-destructive animate-shake" : ""}
                  aria-label="Select campus"
                  aria-required="true"
                >
                  <SelectValue placeholder="Select campus location" />
                </SelectTrigger>
                <SelectContent className="bg-popover z-50">
                  <SelectItem value="Sector-62">Campus 1 - Sector 62</SelectItem>
                  <SelectItem value="Sector-128">Campus 2 - Sector 128</SelectItem>
                </SelectContent>
              </Select>
              {errors.campus && (
                <p className="text-sm text-destructive mt-1">Please select a campus</p>
              )}
            </div>

            {/* Category */}
            <div>
              <Label htmlFor="category" className="text-base font-semibold">
                Category <span className="text-coral">*</span>
              </Label>
              <Select 
                value={formData.category} 
                onValueChange={(value) => handleChange("category", value)}
              >
                <SelectTrigger 
                  id="category"
                  className={errors.category ? "border-destructive animate-shake" : ""}
                  aria-label="Select issue category"
                  aria-required="true"
                >
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent className="bg-popover z-50">
                  <SelectItem value="Plumbing">Plumbing</SelectItem>
                  <SelectItem value="Electrical">Electrical</SelectItem>
                  <SelectItem value="HVAC">HVAC (Heating/Cooling)</SelectItem>
                  <SelectItem value="Safety">Safety & Security</SelectItem>
                  <SelectItem value="Technology">Technology & IT</SelectItem>
                  <SelectItem value="Furniture">Furniture & Equipment</SelectItem>
                  <SelectItem value="Cleanliness">Cleanliness & Hygiene</SelectItem>
                  <SelectItem value="Infrastructure">Infrastructure & Building</SelectItem>
                  <SelectItem value="Landscaping">Landscaping & Grounds</SelectItem>
                  <SelectItem value="Accessibility">Accessibility</SelectItem>
                  <SelectItem value="Library">Library Facilities</SelectItem>
                  <SelectItem value="Sports">Sports & Recreation</SelectItem>
                  <SelectItem value="Cafeteria">Cafeteria & Food Services</SelectItem>
                  <SelectItem value="Parking">Parking</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
              {errors.category && (
                <p className="text-sm text-destructive mt-1">Please select a category</p>
              )}
            </div>

            {/* Conditional Fields Based on Category */}
            {formData.category === "Plumbing" && (
              <div>
                <Label htmlFor="priority" className="text-base font-semibold">
                  Issue Type
                </Label>
                <Select value={formData.priority} onValueChange={(value) => handleChange("priority", value)}>
                  <SelectTrigger id="priority">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover z-50">
                    <SelectItem value="leak">Water Leak</SelectItem>
                    <SelectItem value="clog">Clogged Drain</SelectItem>
                    <SelectItem value="pressure">Low Water Pressure</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {formData.category === "Electrical" && (
              <div>
                <Label htmlFor="priority" className="text-base font-semibold">
                  Issue Type
                </Label>
                <Select value={formData.priority} onValueChange={(value) => handleChange("priority", value)}>
                  <SelectTrigger id="priority">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover z-50">
                    <SelectItem value="outage">Power Outage</SelectItem>
                    <SelectItem value="faulty">Faulty Outlets/Switches</SelectItem>
                    <SelectItem value="lighting">Lighting Issues</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {(formData.category === "Safety" || formData.category === "HVAC") && (
              <div>
                <Label htmlFor="affectedCount" className="text-base font-semibold">
                  People Affected (Estimate)
                </Label>
                <Input
                  id="affectedCount"
                  type="number"
                  placeholder="Approximate number of people"
                  value={formData.affectedCount}
                  onChange={(e) => handleChange("affectedCount", e.target.value)}
                  min="1"
                />
              </div>
            )}

            {/* Title */}
            <div>
              <Label htmlFor="title" className="text-base font-semibold">
                Issue Title <span className="text-coral">*</span>
              </Label>
              <Input
                id="title"
                type="text"
                placeholder="Brief description of the issue"
                value={formData.title}
                onChange={(e) => handleChange("title", e.target.value)}
                className={errors.title ? "border-destructive animate-shake" : ""}
                maxLength={100}
                aria-required="true"
              />
              {errors.title && (
                <p className="text-sm text-destructive mt-1">Title is required</p>
              )}
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description" className="text-base font-semibold">
                Description <span className="text-coral">*</span>
              </Label>
              <Textarea
                id="description"
                placeholder="Provide detailed information about the issue..."
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                className={`min-h-32 ${errors.description ? "border-destructive animate-shake" : ""}`}
                maxLength={1000}
                aria-required="true"
              />
              {errors.description && (
                <p className="text-sm text-destructive mt-1">Description is required</p>
              )}
            </div>

            {/* Location */}
            <div>
              <Label htmlFor="location" className="text-base font-semibold">
                Location <span className="text-coral">*</span>
              </Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="location"
                  type="text"
                  placeholder="Building name, room number, or area"
                  value={formData.location}
                  onChange={(e) => handleChange("location", e.target.value)}
                  className={`pl-10 ${errors.location ? "border-destructive animate-shake" : ""}`}
                  aria-label="Issue location"
                  aria-required="true"
                />
              </div>
              {errors.location && (
                <p className="text-sm text-destructive mt-1">Location is required</p>
              )}
            </div>

            {/* Image Upload */}
            <div>
              <Label htmlFor="image" className="text-base font-semibold">
                Upload Image (Optional)
              </Label>
              <div className="mt-2">
                <label 
                  htmlFor="image" 
                  className="flex items-center justify-center w-full h-32 border-2 border-dashed border-input rounded-lg cursor-pointer hover:border-primary transition-colors"
                >
                  <div className="text-center">
                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload or drag and drop
                    </p>
                  </div>
                  <input
                    id="image"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                    aria-label="Upload issue photo"
                  />
                </label>
                {imagePreview && (
                  <div className="mt-4">
                    <img 
                      src={imagePreview} 
                      alt="Issue preview" 
                      className="w-full max-h-64 object-cover rounded-lg"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email" className="text-base font-semibold">
                Email (Optional)
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@university.edu"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className={errors.email ? "border-destructive animate-shake" : ""}
                aria-label="Email for status updates"
              />
              {errors.email && (
                <p className="text-sm text-destructive mt-1">Please enter a valid email</p>
              )}
              <p className="text-sm text-muted-foreground mt-1">
                Receive updates about your report
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <Button 
                type="submit" 
                variant="hero" 
                size="lg"
                className="flex-1"
              >
                Submit Issue
              </Button>
              <Button 
                type="button"
                variant="outline" 
                size="lg"
                onClick={() => navigate("/")}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default ReportIssue;
