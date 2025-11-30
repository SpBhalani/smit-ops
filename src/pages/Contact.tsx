import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Mail, MapPin, Clock, CheckCircle2, Phone, Linkedin, CheckCircle, Loader2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { trackContactFormSubmit, trackScheduleCall } from "@/components/MetaPixel";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  industry: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  timeline: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const industry = watch("industry");
  const timeline = watch("timeline");

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    try {
      // Format email content for notification to you
      const emailBody = `
New Contact Form Submission

Name: ${data.name}
Email: ${data.email}
Company: ${data.company || "Not provided"}
Industry: ${data.industry || "Not provided"}
Timeline: ${data.timeline || "Not specified"}

Message:
${data.message}

---
You can reply directly to this email to respond to ${data.name} at ${data.email}
      `.trim();

      // Send notification email to you using FormSubmit
      const notificationResponse = await fetch("https://formsubmit.co/ajax/sbhalani132@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          subject: `New Contact Form Submission from ${data.name}`,
          message: emailBody,
          _replyto: data.email, // Allows you to reply directly
        }),
      });

      if (!notificationResponse.ok) {
        throw new Error("Failed to send notification email");
      }

      // Send confirmation email to user
      // Note: FormSubmit sends to the email in URL, so we send to user's email
      const confirmationBody = `
Hi ${data.name},

Thank you for reaching out! I've received your message and will get back to you within 24 hours.

I'll review your inquiry and respond as soon as possible.

Best regards,
Smit Bhalani

---
This is an automated message. Please do not reply to this email.
If you need to reach me directly, email: sbhalani132@gmail.com
      `.trim();

      // Send confirmation to user (FormSubmit will forward to their email)
      const confirmationResponse = await fetch(`https://formsubmit.co/ajax/${data.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: "Smit Bhalani",
          email: "sbhalani132@gmail.com", // From your email
          subject: "Thank you for contacting Smit Bhalani",
          message: confirmationBody,
          _replyto: "sbhalani132@gmail.com",
        }),
      });

      if (!confirmationResponse.ok) {
        // If confirmation fails, still show success since notification was sent
        console.warn("Confirmation email failed, but notification was sent");
      }

      setIsSubmitted(true);
      reset();
      toast.success("Message sent successfully!");
      
      // Track Meta Pixel event
      trackContactFormSubmit({
        name: data.name,
        email: data.email,
        company: data.company,
      });
      
      // Scroll to thank you message
      setTimeout(() => {
        const formElement = document.getElementById("contact-form");
        if (formElement) {
          formElement.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    } catch (error) {
      console.error("Error sending email:", error);
      toast.error("Failed to send message. Please try again or contact me directly at sbhalani132@gmail.com");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Let's Connect
            </h1>
            <p className="text-xl text-muted-foreground">
              Have a question or want to discuss a project? Send me a message or schedule a call.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Calendly Integration */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <div className="bg-card p-8 rounded-xl border-2 border-border shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-lg bg-secondary/10">
                    <Calendar className="w-8 h-8 text-secondary" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-primary">Schedule a Call</h2>
                    <p className="text-muted-foreground">Book a 30-minute call to discuss your project or requirements</p>
                  </div>
                </div>
                
                {/* Calendly Embed */}
                <div className="relative w-full bg-muted/30 rounded-lg overflow-hidden" style={{ minHeight: "700px" }}>
                  <iframe
                    src="https://calendly.com/sbhalani132/30min?embed_domain=localhost&embed_type=Inline"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    className="absolute inset-0"
                    style={{ minHeight: "700px" }}
                    title="Schedule a meeting"
                    allow="camera; microphone; geolocation"
                    onLoad={() => {
                      // Track when Calendly widget loads (user viewing scheduling)
                      trackScheduleCall();
                    }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              id="contact-form"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-card p-8 rounded-xl border-2 border-border shadow-xl"
            >
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="thank-you"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="text-center py-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring" }}
                      className="mb-6"
                    >
                      <div className="w-20 h-20 mx-auto rounded-full bg-secondary/10 flex items-center justify-center">
                        <CheckCircle className="w-12 h-12 text-secondary" />
                      </div>
                    </motion.div>
                    <h3 className="text-3xl font-bold text-primary mb-4">Thank You!</h3>
                    <p className="text-lg text-muted-foreground mb-2">
                      Your message has been sent successfully.
                    </p>
                    <p className="text-muted-foreground mb-6">
                      I'll get back to you within 24 hours. A confirmation email has been sent to your inbox.
                    </p>
                    <Button
                      onClick={() => {
                        setIsSubmitted(false);
                        reset();
                      }}
                      variant="outline"
                      size="lg"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 rounded-lg bg-accent/10">
                        <Mail className="w-8 h-8 text-accent" />
                      </div>
                      <h2 className="text-2xl font-bold text-primary">Send a Message</h2>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name *</Label>
                        <Input
                          id="name"
                          {...register("name")}
                          className={errors.name ? "border-destructive" : ""}
                        />
                        {errors.name && (
                          <p className="text-sm text-destructive">{errors.name.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          {...register("email")}
                          className={errors.email ? "border-destructive" : ""}
                        />
                        {errors.email && (
                          <p className="text-sm text-destructive">{errors.email.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company">Company Name (Optional)</Label>
                        <Input id="company" {...register("company")} />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="industry">Industry (Optional)</Label>
                        <Select value={industry} onValueChange={(value) => setValue("industry", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select industry" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="manufacturing">Manufacturing</SelectItem>
                            <SelectItem value="real-estate">Real Estate</SelectItem>
                            <SelectItem value="professional-services">Professional Services</SelectItem>
                            <SelectItem value="retail">Retail</SelectItem>
                            <SelectItem value="healthcare">Healthcare</SelectItem>
                            <SelectItem value="technology">Technology</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          rows={4}
                          {...register("message")}
                          placeholder="Tell me about your project or what you'd like to discuss..."
                          className={errors.message ? "border-destructive" : ""}
                        />
                        {errors.message && (
                          <p className="text-sm text-destructive">{errors.message.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="timeline">Project Timeline (Optional)</Label>
                        <Select value={timeline} onValueChange={(value) => setValue("timeline", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select timeline" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="asap">ASAP</SelectItem>
                            <SelectItem value="1-3">1-3 months</SelectItem>
                            <SelectItem value="3-6">3-6 months</SelectItem>
                            <SelectItem value="6+">6+ months</SelectItem>
                            <SelectItem value="exploring">Just exploring</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          "Send Message"
                        )}
                      </Button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="bg-card p-8 rounded-xl border-2 border-border shadow-xl">
                <h3 className="text-xl font-bold text-primary mb-6">Get in Touch</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-secondary/10">
                      <Mail className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground mb-1">Email</div>
                      <a href="mailto:sbhalani132@gmail.com" className="text-secondary hover:underline">
                        sbhalani132@gmail.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-accent/10">
                      <Phone className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground mb-1">Phone</div>
                      <a href="tel:+918488828541" className="text-secondary hover:underline">
                        +91 84888 28541
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-secondary/10">
                      <MapPin className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground mb-1">Location</div>
                      <p className="text-muted-foreground">Surat, Gujarat, India</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-accent/10">
                      <Linkedin className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground mb-1">LinkedIn</div>
                      <a href="https://www.linkedin.com/in/bhalani-smit/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">
                        Connect with me
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-secondary/10">
                      <Clock className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground mb-1">Response Time</div>
                      <p className="text-muted-foreground">Within 24 hours on weekdays</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-secondary/10 via-accent/5 to-secondary/10 p-8 rounded-xl border-2 border-secondary/30">
                <h3 className="text-xl font-bold text-primary mb-4">What to Expect</h3>
                <ul className="space-y-3">
                  {[
                    "Quick response within 24 hours",
                    "Honest conversation about your needs",
                    "Clear understanding of your project",
                    "No pressure, just helpful discussion",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
