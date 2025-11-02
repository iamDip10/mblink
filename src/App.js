import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Globe, Users, Code, Building, ShoppingBag, Briefcase, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

export default function MBLinkWebsite() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Software & IT Solutions",
      desc: "Custom software, web & mobile apps, cloud solutions, cybersecurity, AI & automation"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Manpower Supply",
      desc: "Skilled workforce solutions with recruitment, training, and global reach"
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: "Real Estate",
      desc: "Modern, sustainable residential and commercial development projects"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Export-Import & Oil Trade",
      desc: "Global trade solutions with logistics, compliance, and competitive pricing"
    },
    {
      icon: <ShoppingBag className="w-8 h-8" />,
      title: "Buying House Services",
      desc: "Quality control, vendor sourcing, and efficient supply chain management"
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Travel & Tourism",
      desc: "Seamless travel experiences and tourism solutions worldwide"
    }
  ];

  const partners = [
    { name: "Anramin Malaysia", desc: "Premium goat milk and herbal coffee products" },
    { name: "AJO Best", desc: "Sole distributor and joint venture partner in Bangladesh" },
    { name: "Sucaless", desc: "Exclusive distributor of world-class products" }
  ];

  const team = [
    { name: "Md. Amiruzzaman", role: "Chairman & Founder" },
    { name: "MD. Asaduzzaman", role: "Vice Chairman" },
    { name: "MD. Kamruzzaman", role: "Managing Director" },
    { name: "S.H. Shisher", role: "Director (I.T.)" },
    { name: "Nasreen Akter", role: "General Secretary" }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center font-bold text-xl">
                MB
              </div>
              <div>
                <div className="font-bold text-lg">MB Link</div>
                <div className="text-xs text-blue-300">World Trade Ltd.</div>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'services', 'partners', 'team', 'contact'].map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="capitalize hover:text-blue-400 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-slate-700">
            <div className="px-4 py-4 space-y-3">
              {['home', 'about', 'services', 'partners', 'team', 'contact'].map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left capitalize hover:text-blue-400 py-2"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent animate-pulse">
            Connecting Bangladesh
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            To The Global Market
          </h2>
          <p className="text-xl text-blue-200 mb-12 max-w-3xl mx-auto">
            A multinational company delivering excellence across diverse industries with innovation, trust, and sustainable growth
          </p>
          <button
            onClick={() => scrollToSection('services')}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center mx-auto space-x-2"
          >
            <span>Explore Our Services</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">About Us</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-lg text-blue-100 leading-relaxed">
                We are a multinational company dedicated to delivering excellence across diverse industries. Our expertise spans manpower solutions, software development, travel & tourism, construction, and garments.
              </p>
              <p className="text-lg text-blue-100 leading-relaxed">
                With a global network, skilled professionals, and innovative technology, we create sustainable solutions that connect people, build opportunities, and drive growth.
              </p>
            </div>
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-500 p-6 rounded-xl">
                <h3 className="text-2xl font-bold mb-3">Vision</h3>
                <p className="text-blue-50">
                  To be a globally recognized leader delivering innovation, sustainable growth, and trusted partnerships that positively impact businesses and communities worldwide.
                </p>
              </div>
              <div className="bg-gradient-to-br from-cyan-600 to-blue-500 p-6 rounded-xl">
                <h3 className="text-2xl font-bold mb-3">Mission</h3>
                <p className="text-blue-50">
                  To provide skilled manpower, innovative software, seamless travel, sustainable infrastructure, and quality garments that meet global standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Our Services</h2>
          <p className="text-center text-blue-200 mb-12">Comprehensive solutions across multiple industries</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="bg-slate-800/70 backdrop-blur p-6 rounded-xl hover:bg-slate-700/70 transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20 border border-slate-700"
              >
                <div className="text-blue-400 mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-blue-200">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners" className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Our Partners</h2>
          <p className="text-center text-blue-200 mb-12">Strategic partnerships for global excellence</p>
          <div className="grid md:grid-cols-3 gap-8">
            {partners.map((partner, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-slate-700 to-slate-800 p-8 rounded-xl border border-blue-500/30 hover:border-blue-500 transition-all"
              >
                <h3 className="text-2xl font-bold mb-3 text-blue-300">{partner.name}</h3>
                <p className="text-blue-100">{partner.desc}</p>
              </div>
            ))}
          </div>

          {/* NGO Partners */}
          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-6 rounded-xl border border-purple-500/30">
              <h3 className="text-xl font-bold mb-2">BWRDS Partnership</h3>
              <p className="text-blue-100">Supporting women's education, skill development, and social welfare through the Bangladesh Women's Right Development Society.</p>
            </div>
            <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 p-6 rounded-xl border border-green-500/30">
              <h3 className="text-xl font-bold mb-2">TMSS Partnership</h3>
              <p className="text-blue-100">Collaborating with Thengamara Mohila Sabuj Sangha for women's empowerment, poverty alleviation, and social development.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Leadership Team</h2>
          <p className="text-center text-blue-200 mb-12">Experienced leaders driving our vision forward</p>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-slate-800/70 backdrop-blur p-6 rounded-xl text-center hover:bg-slate-700/70 transition-all hover:scale-105 border border-slate-700"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="font-bold mb-1">{member.name}</h3>
                <p className="text-sm text-blue-300">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Get In Touch</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center space-y-3">
              <Phone className="w-12 h-12 text-blue-400" />
              <h3 className="font-bold">Phone</h3>
              <p className="text-blue-200">+880 1886 066 877</p>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <Mail className="w-12 h-12 text-blue-400" />
              <h3 className="font-bold">Email</h3>
              <p className="text-blue-200">amirul.mblink@gmail.com</p>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <MapPin className="w-12 h-12 text-blue-400" />
              <h3 className="font-bold">Address</h3>
              <p className="text-blue-200">50 Ruhama Mansion, Purana Paltan, Dhaka</p>
            </div>
          </div>
          <div className="mt-12">
            <a
              href="http://www.mblinkworld.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline text-lg"
            >
              www.mblinkworld.com
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-8 px-4 text-center border-t border-slate-700">
        <p className="text-blue-300">
          © 2025 MB Link World Trade Ltd. All rights reserved.
        </p>
      </footer>
    </div>
  );
}