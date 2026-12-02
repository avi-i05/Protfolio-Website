import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Instagram, Loader2, BriefcaseBusiness, Lightbulb, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser';

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIntent, setSelectedIntent] = useState("");
  const { toast } = useToast();

  const messageIntents = [
    { label: "Project idea", icon: Lightbulb, message: "Hi Avi, I have a project idea I'd like to discuss." },
    { label: "Job opportunity", icon: BriefcaseBusiness, message: "Hi Avi, I'd like to talk with you about a job opportunity." },
    { label: "Just saying hi", icon: MessageCircle, message: "Hi Avi, I wanted to get in touch and say hello." },
  ];

  const chooseIntent = (intent) => {
    setSelectedIntent(intent.label);
    setFormData((current) => ({ ...current, message: intent.message }));
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    if (!validateEmail(formData.email)) {
      toast({
        title: "Error",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const serviceId = 'service_femveqd';
      const templateId = 'template_wcto6xe';
      const publicKey = 'ni3mV2ERqHuWG-WMm';

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          to_name: "Avi Sharma",
          message: formData.message,
          reply_to: formData.email
        },
        publicKey
      );

      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error('Error sending email:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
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
    <section id="contact" className="section-padding contact-workspace" aria-labelledby="contact-heading">
      <div className="container-wide mx-auto px-4">
        <header className="contact-studio-header">
          <div className="contact-studio-header__main">
            <p className="contact-eyebrow"><span aria-hidden="true" /> Get in touch</p>
            <h2 id="contact-heading" className="heading-lg contact-heading">Let&apos;s talk<span>.</span></h2>
            <p className="contact-intro__copy">
              Have a project idea, a job opportunity, or just want to say hi? Start wherever feels natural.
            </p>
          </div>

          <div className="contact-direct-email">
            <p className="contact-label">Prefer a direct note?</p>
            <a className="contact-direct-email__link" href={`mailto:${contactInfo[0].value}`}>
              <Mail size={18} aria-hidden="true" />
              <span>{contactInfo[0].value}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </header>

        <div className="contact-workspace__layout">
          <div className="contact-form-panel">
            <div className="contact-form-panel__heading">
              <div>
                <p className="contact-label">A note, your way</p>
                <h3 className="font-jakarta contact-form-panel__title">Tell me what you&apos;re thinking</h3>
              </div>
            </div>
            <p className="contact-form-panel__copy">Pick a starting point, then make it your own.</p>

            <form onSubmit={handleSubmit} className="contact-form">
              <fieldset className="contact-intents">
                <legend>Choose a message starter <span>Optional</span></legend>
                <div className="contact-intents__options">
                  {messageIntents.map((intent) => {
                    const IntentIcon = intent.icon;
                    const isSelected = selectedIntent === intent.label;
                    return (
                      <button
                        key={intent.label}
                        type="button"
                        aria-pressed={isSelected}
                        className={`contact-intent-key${isSelected ? " is-selected" : ""}`}
                        onClick={() => chooseIntent(intent)}
                      >
                        <IntentIcon size={16} aria-hidden="true" />
                        <span>{intent.label}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="contact-form__row">
                <div className="contact-field">
                  <Label htmlFor="name" className="contact-field__label">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className="contact-input"
                  />
                </div>

                <div className="contact-field">
                  <Label htmlFor="email" className="contact-field__label">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                    className="contact-input"
                  />
                </div>
              </div>

              <div className="contact-field">
                <Label htmlFor="message" className="contact-field__label">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                  className="contact-input contact-message"
                />
              </div>

              <div className="contact-form__footer">
                <p className="contact-form__note">Your message stays editable before you send.</p>
                <Button
                  type="submit"
                  className="contact-submit"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>

          <aside className="contact-intro contact-channels" aria-labelledby="contact-channels-heading">
            <p className="contact-label">Direct lines</p>
            <h3 id="contact-channels-heading" className="font-jakarta contact-channels__title">Other ways to reach me</h3>

            <div className="contact-detail-list">
              {contactInfo.filter((info) => info.label !== "Email").map((info) => (
                <div key={info.label} className="contact-detail">
                  <info.icon className="contact-detail__icon" size={18} aria-hidden="true" />
                  <div className="contact-detail__content">
                    <p className="contact-label">{info.label}</p>
                    <p className="contact-detail__value">
                      {info.label === "Phone" ? (
                        <a className="contact-direct-link" href={`tel:${info.value.replace(/\s/g, "")}`}>{info.value}</a>
                      ) : info.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-socials">
              <div className="contact-socials__intro">
                <p className="contact-label">Elsewhere</p>
                <p>Follow me on social media for updates and insights into my work.</p>
              </div>
              <div className="contact-social-links">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label}: ${social.username}`}
                    className="contact-social-link"
                  >
                    <social.icon size={18} aria-hidden="true" />
                    <span className="contact-social-link__copy">
                      <span>{social.label}</span>
                      <span>{social.username}</span>
                    </span>
                    <ArrowUpRight className="contact-social-link__arrow" size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
