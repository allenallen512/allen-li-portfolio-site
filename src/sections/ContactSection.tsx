import { useState } from "react";
import SectionHeader from "../components/SectionHeader";
import { Instagram, Linkedin, Send, Github } from "lucide-react";
import emailjs from "@emailjs/browser";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSuccess(false);

    try {
      await emailjs.send(
        "service_y0jlh8g",
        "template_uyg8sld",
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        "Q5-f7X-gkCI9EBo82"
      );
      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      alert("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };


  return (
    <section id="contact" className="min-h-screen text-white flex flex-col justify-center">
      <div className="container mx-auto px-4 sm:px-8 py-20 sm:py-24">
        <div className="max-w-4xl mx-auto">
          <SectionHeader title="Contact" />

          <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Info Section */}
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h2 className="font-hanson text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-white">
                  Let's Work Together
                </h2>
                <p className="text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 text-white/70">
                  I'm always excited to collaborate on new projects and explore creative opportunities. Whether you have a
                  specific vision in mind or want to discuss possibilities, I'd love to hear from you.
                </p>
              </div>

              <div className="space-y-4 sm:space-y-6">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-2 text-white/60">Location</h3>
                  <p className="text-white/80">New York, NY</p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-2 text-white/60">Email</h3>
                  <a
                    href="mailto:allenli512@gmail.com"
                    className="text-white/80 transition-colors hover:text-white"
                  >
                    allenli512@gmail.com
                  </a>
                </div>

                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-2 text-white/60">Social</h3>
                  <div className="flex items-center gap-3">
                    {[
                      { href: "https://instagram.com/allenli512", label: "Instagram", icon: <Instagram size={22} /> },
                      { href: "https://www.linkedin.com/in/allenli512", label: "LinkedIn", icon: <Linkedin size={22} /> },
                      { href: "https://github.com/allenallen512", label: "GitHub", icon: <Github size={22} /> },
                    ].map(({ href, label, icon }) => (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="glass-control rounded-full p-3"
                      >
                        {icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div
              className="glass p-6 sm:p-8"
            >
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2 text-white/80">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="glass-control w-full px-4 py-3 text-base placeholder:text-white/40"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2 text-white/80">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="glass-control w-full px-4 py-3 text-base placeholder:text-white/40"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2 text-white/80">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="glass-control w-full px-4 py-3 text-base placeholder:text-white/40"
                    placeholder="Project inquiry"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2 text-white/80">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    required
                    className="glass-control w-full px-4 py-3 resize-none text-base placeholder:text-white/40"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="glass-control w-full font-semibold py-3 px-6 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={18} />
                  {sending ? "Sending..." : "Send Message"}
                </button>

                {success && (
                  <div
                    className="font-bold p-4 rounded-xl text-center"
                    style={{
                      background: "rgba(134,239,172,0.1)",
                      border: "1px solid rgba(134,239,172,0.2)",
                      color: "rgba(134,239,172,0.9)",
                    }}
                  >
                    Message sent successfully!
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
