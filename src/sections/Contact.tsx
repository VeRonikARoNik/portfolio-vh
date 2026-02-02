import React, { useState } from 'react';
import { AtSign, MapPin, Send, Linkedin, Github } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/meokaeko", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#FDFAF6] dark:bg-[#0e0e12] transition-colors duration-500">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-[#1a1a2e] dark:text-cream">
            Let's Connect
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-[#1a1a2e]/60 dark:text-cream/60 max-w-2xl mx-auto">
            Looking for a full-stack developer? I'm open to new opportunities and collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-white/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-2xl p-6">
              <h3 className="text-xl font-serif font-bold text-[#1a1a2e] dark:text-cream mb-6">Contact Information</h3>
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gold/10 rounded-xl">
                    <MapPin size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-[#1a1a2e]/50 dark:text-cream/50 text-sm">Location</p>
                    <p className="text-[#1a1a2e] dark:text-cream">Poland</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gold/10 rounded-xl">
                    <AtSign size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-[#1a1a2e]/50 dark:text-cream/50 text-sm">Email</p>
                    <a href="mailto:vhordieieva@gmail.com" className="text-[#1a1a2e] dark:text-cream hover:text-gold transition-colors">
                      vhordieieva@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white dark:bg-white/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-2xl p-6">
              <h3 className="text-xl font-serif font-bold text-[#1a1a2e] dark:text-cream mb-4">Connect</h3>
              <div className="flex gap-3">
                <a 
                  href="https://www.linkedin.com/in/veronika-hordieieva-a514b6296/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3 bg-gold/10 border border-gold/20 rounded-xl text-gold hover:bg-gold/20 transition-all"
                >
                  <Linkedin size={20} />
                  LinkedIn
                </a>
                <a 
                  href="https://github.com/VeRonikARoNik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3 bg-[#1a1a2e]/5 dark:bg-cream/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-xl text-[#1a1a2e]/70 dark:text-cream/70 hover:border-gold/30 hover:text-gold transition-all"
                >
                  <Github size={20} />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 bg-white dark:bg-white/5 border border-[#1a1a2e]/10 dark:border-cream/10 rounded-2xl p-6">
            <h3 className="text-xl font-serif font-bold text-[#1a1a2e] dark:text-cream mb-6">Send a Message</h3>
            {submitted ? (
              <div className="bg-gold/10 border border-gold/20 rounded-xl p-6 text-center">
                <p className="text-gold font-medium">
                  Thank you for your message! I'll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#1a1a2e]/5 dark:bg-cream/5 border border-[#1a1a2e]/10 dark:border-cream/10 text-[#1a1a2e] dark:text-cream placeholder-[#1a1a2e]/40 dark:placeholder-cream/30 outline-none focus:border-gold/50 transition-colors"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#1a1a2e]/5 dark:bg-cream/5 border border-[#1a1a2e]/10 dark:border-cream/10 text-[#1a1a2e] dark:text-cream placeholder-[#1a1a2e]/40 dark:placeholder-cream/30 outline-none focus:border-gold/50 transition-colors"
                  />
                </div>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#1a1a2e]/5 dark:bg-cream/5 border border-[#1a1a2e]/10 dark:border-cream/10 text-[#1a1a2e] dark:text-cream placeholder-[#1a1a2e]/40 dark:placeholder-cream/30 outline-none focus:border-gold/50 transition-colors"
                />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#1a1a2e]/5 dark:bg-cream/5 border border-[#1a1a2e]/10 dark:border-cream/10 text-[#1a1a2e] dark:text-cream placeholder-[#1a1a2e]/40 dark:placeholder-cream/30 outline-none focus:border-gold/50 transition-colors resize-none"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full px-6 py-4 flex items-center justify-center gap-2 rounded-xl font-semibold text-white transition-all ${
                    isSubmitting 
                      ? 'bg-gold/50 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-gold to-[#b8962d] shadow-lg shadow-gold/20 hover:shadow-gold/40'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
