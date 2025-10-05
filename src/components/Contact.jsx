import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Github, Linkedin, Mail, MapPin, Phone, Instagram } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const socialLinks = [
    { 
      icon: Github, 
      label: "GitHub", 
      href: "https://github.com/avi-i05", 
      username: "@avi-i05" 
    },
    { 
      icon: Linkedin, 
      label: "LinkedIn", 
      href: "https://linkedin.com/in/avi-sharma-4189b1278", 
      username: "Avi Sharma" 
    },
    { 
      icon: Instagram, 
      label: "Instagram", 
      href: "https://instagram.com/__avisharma_18", 
      username: "@__avisharma_18" 
    }
  ];

  const contactInfo = [
    { icon: Mail, label: "Email", value: "avisharmaaa373@gmail.com" },
    { icon: Phone, label: "Phone", value: "+91 9258247887" },
    { icon: MapPin, label: "Location", value: "Bareilly, Uttar Pradesh" }
  ];

  return (
    <section id="contact" className="section-padding bg-surface">
      <div className="container-wide mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up-minimal">
          <h2 className="heading-lg mb-6">Get In Touch</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Ready to start your project? Let's discuss how we can work together 
            to bring your ideas to life.
          </p>
        </div>

        <div className="split-container">
          {/* Left side - Contact form */}
          <div className="animate-slide-in-left">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="heading-md">Send a Message</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-text-primary font-medium">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      className="bg-background border-border focus:border-primary rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-text-primary font-medium">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      required
                      className="bg-background border-border focus:border-primary rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-text-primary font-medium">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project..."
                      rows={6}
                      required
                      className="bg-background border-border focus:border-primary rounded-xl resize-none"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full btn-minimal"
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right side - Contact info and social */}
          <div className="space-y-8 animate-slide-in-right">
            {/* Contact Details */}
            <Card className="card-minimal">
              <CardHeader>
                <CardTitle className="heading-md">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl">
                      <info.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-text-secondary text-sm">{info.label}</p>
                      <p className="text-text-primary font-medium">{info.value}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card className="card-minimal">
              <CardHeader>
                <CardTitle className="heading-md">Connect With Me</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-text-secondary mb-6">
                  Follow me on social media for updates and insights into my work.
                </p>
                
                <div className="space-y-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 bg-surface rounded-xl hover-lift-minimal group"
                    >
                      <div className="p-2 bg-primary/10 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <social.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-text-primary font-medium">{social.label}</p>
                        <p className="text-text-secondary text-sm">{social.username}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
