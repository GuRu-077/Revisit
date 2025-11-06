import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MapPin, Wrench, MessageCircle, Clock } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-mint via-background to-soft-blue">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="animate-fade-in space-y-8">
          {/* Header */}
          <Card className="p-8 bg-gradient-to-br from-blush to-card shadow-xl">
            <h1 className="text-4xl font-bold mb-4">About Fix It Campus!</h1>
            <p className="text-lg text-muted-foreground">
              Your voice matters. Help us create a safer, more functional campus for everyone.
            </p>
          </Card>

          {/* Mission Section */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              Fix It Campus! empowers students, faculty, and staff to identify and report campus maintenance 
              issues quickly and easily. By bringing issues to light and tracking their resolution, we work 
              together to maintain a campus that's safe, comfortable, and functional for everyone.
            </p>
          </Card>

          {/* How It Works */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">How It Works</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">1. Spot an Issue</h3>
                  <p className="text-sm text-muted-foreground">
                    Notice a problem on campus? Take a photo and note the location.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">2. Submit a Report</h3>
                  <p className="text-sm text-muted-foreground">
                    Fill out our simple form with details about the issue.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wrench className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">3. Facilities Team Acts</h3>
                  <p className="text-sm text-muted-foreground">
                    Our staff reviews and addresses the issue based on priority.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-status-resolved/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-status-resolved" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">4. Track Progress</h3>
                  <p className="text-sm text-muted-foreground">
                    Monitor the status of your report from open to resolved.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* FAQs */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">
                  What types of issues can I report?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  You can report any campus maintenance or safety issue, including: broken equipment, 
                  plumbing problems, HVAC issues, lighting problems, damaged infrastructure, technology 
                  malfunctions, and general safety hazards. If you're unsure, submit it anyway – 
                  our team will route it to the right department.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">
                  Who fixes the reported issues?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Our dedicated facilities management team reviews all submitted reports and assigns 
                  them to the appropriate staff or contractors. Issues are prioritized based on safety 
                  concerns and urgency.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left">
                  How long does it typically take to resolve an issue?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Resolution times vary depending on the complexity and severity of the issue. Safety 
                  concerns are addressed immediately, while routine maintenance may take several days 
                  to weeks. You can track the status of your report on your dashboard.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left">
                  Can I submit anonymous reports?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Yes! While providing an email helps us send you updates, it's completely optional. 
                  You can submit reports without any contact information.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left">
                  What does upvoting an issue do?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Upvoting helps us understand which issues affect the most people. Issues with more 
                  upvotes may be prioritized higher, showing the community's collective concern about 
                  a particular problem.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>

          {/* Contact */}
          <Card className="p-8 bg-gradient-to-br from-soft-blue to-card">
            <h2 className="text-2xl font-bold mb-4">Need More Help?</h2>
            <p className="text-muted-foreground mb-4">
              For urgent safety issues, please contact Campus Safety directly at (555) 123-4567.
              For questions about Fix It Campus!, email us at help@fixitcampus.edu
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;
