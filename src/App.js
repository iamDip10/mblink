import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Globe, Users, Code, Building, ShoppingBag, Briefcase, Phone, Mail, MapPin, ArrowRight, ExternalLink, Award, Target, TrendingUp, CheckCircle, XCircle } from 'lucide-react';

export default function MBLinkWebsite() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedPartner, setSelectedPartner] = useState(null);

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
    { 
      id: 1,
      name: "Anramin Malaysia", 
      shortDesc: "Premium goat milk and herbal coffee products",
      logo: "AM",
      color: "from-emerald-500 to-teal-600",
      country: "Malaysia",
      established: "2015",
      fullDescription: "Anramin Malaysia is a leading producer of premium goat milk products and specialty herbal coffee. With a commitment to natural, health-focused products, Anramin has become a trusted name in the wellness industry across Southeast Asia.",
      products: [
        "Premium Goat Milk Powder",
        "Organic Herbal Coffee Blends",
        "Nutritional Supplements",
        "Wellness Beverages"
      ],
      achievements: [
        "ISO 22000 Certified",
        "Halal Certified Products",
        "Export to 15+ Countries",
        "Award-winning Product Line"
      ],
      partnership: "Exclusive distribution partnership for Bangladesh market with focus on health and wellness product distribution.",
      website: "www.anramin.com.my"
    },
    { 
      id: 2,
      name: "AJO Best", 
      shortDesc: "Sole distributor and joint venture partner in Bangladesh",
      logo: "AJO",
      color: "from-blue-500 to-indigo-600",
      country: "Bangladesh",
      established: "2018",
      fullDescription: "AJO Best is our strategic joint venture partner specializing in comprehensive distribution solutions across Bangladesh. They excel in supply chain management and have an extensive network covering major cities and rural areas.",
      products: [
        "Distribution Network Services",
        "Logistics Solutions",
        "Warehouse Management",
        "Retail Partnership Programs"
      ],
      achievements: [
        "1000+ Retail Partnerships",
        "24/7 Distribution Network",
        "Award for Excellence in Logistics",
        "100% On-time Delivery Record"
      ],
      partnership: "Strategic joint venture partnership focusing on nationwide distribution and market expansion initiatives.",
      website: "www.ajobest.com.bd"
    },
    { 
      id: 3,
      name: "Sucaless", 
      shortDesc: "Exclusive distributor of world-class products",
      logo: "SC",
      color: "from-purple-500 to-pink-600",
      country: "International",
      established: "2012",
      fullDescription: "Sucaless is an internationally recognized distributor of premium consumer products. With a focus on quality and innovation, Sucaless brings world-class products to emerging markets with exceptional service standards.",
      products: [
        "Premium Consumer Goods",
        "Health & Wellness Products",
        "Lifestyle Products",
        "Import-Export Services"
      ],
      achievements: [
        "Global Distribution Network",
        "Quality Assurance Certified",
        "Customer Satisfaction: 98%",
        "Sustainable Business Practices"
      ],
      partnership: "Exclusive distribution rights with comprehensive market development and brand building support.",
      website: "www.sucaless.com"
    }
  ];

  const ngoPartners = [
    {
      id: 4,
      name: "BWRDS",
      fullName: "Bangladesh Women's Right Development Society",
      shortDesc: "Supporting women's education, skill development, and social welfare",
      logo: "BW",
      color: "from-purple-600 to-pink-600",
      cardColor: "from-purple-600/20 to-pink-600/20",
      borderColor: "border-purple-500/30",
      icon: "👥",
      country: "Bangladesh",
      established: "2010",
      fullDescription: "Bangladesh Women's Right Development Society (BWRDS) is a non-profit organization dedicated to empowering women and promoting gender equality across Bangladesh. Through education, skill development, and advocacy, BWRDS works to create sustainable opportunities for women in rural and urban communities.",
      programs: [
        "Women's Education Programs",
        "Vocational Skills Training",
        "Microfinance Initiatives",
        "Legal Aid & Support Services",
        "Healthcare Awareness Campaigns",
        "Community Development Projects"
      ],
      achievements: [
        "Trained 10,000+ Women",
        "50+ Community Centers",
        "National Award for Social Service",
        "Partnership with UN Women"
      ],
      partnership: "MB Link partners with BWRDS to support women's empowerment through skill development programs, employment opportunities in our manpower division, and funding for educational initiatives.",
      website: "www.bwrds.org.bd"
    },
    {
      id: 5,
      name: "TMSS",
      fullName: "Thengamara Mohila Sabuj Sangha",
      shortDesc: "Women's empowerment, poverty alleviation, and social development",
      logo: "TM",
      color: "from-green-600 to-emerald-600",
      cardColor: "from-green-600/20 to-emerald-600/20",
      borderColor: "border-green-500/30",
      icon: "🌱",
      country: "Bangladesh",
      established: "1980",
      fullDescription: "Thengamara Mohila Sabuj Sangha (TMSS) is one of Bangladesh's largest NGOs, focusing on women's empowerment, poverty reduction, and sustainable development. With decades of experience, TMSS has transformed millions of lives through innovative programs in health, education, and economic empowerment.",
      programs: [
        "Microfinance & Credit Programs",
        "Primary Healthcare Services",
        "Education & Literacy Programs",
        "Agricultural Development",
        "Women's Entrepreneurship Training",
        "Environmental Conservation"
      ],
      achievements: [
        "Serving 2+ Million Families",
        "500+ Branch Offices Nationwide",
        "Award-winning Microfinance Model",
        "International Recognition for Social Impact"
      ],
      partnership: "MB Link collaborates with TMSS on sustainable development projects, providing technology solutions for program management, employment opportunities for trained individuals, and support for women entrepreneurs through our business networks.",
      website: "www.tmss-bd.org"
    }
  ];

  const team = [
    { 
      name: "Md. Amiruzzaman", 
      role: "Chairman & Founder",
      description: "Visionary leader with 15+ years of experience in global trade and business development",
      color: "from-amber-500 to-orange-600",
      image: "/images/width_827.jpeg"
    },
    { 
      name: "MD. Asaduzzaman", 
      role: "Vice Chairman",
      description: "Strategic advisor driving organizational growth and international partnerships",
      color: "from-blue-500 to-cyan-600",
      image: "/images/width_472.jpeg"
    },
    { 
      name: "MD. Kamruzzaman", 
      role: "Managing Director",
      description: "Operational excellence expert ensuring seamless execution across all divisions",
      color: "from-purple-500 to-pink-600",
      image: "/images/width_4721.jpeg"
    },
    { 
      name: "S.H. Shisher", 
      role: "Director (I.T.)",
      description: "Technology innovator leading digital transformation and software solutions",
      color: "from-green-500 to-emerald-600",
      image: "/images/width_559.jpeg"
    },
    { 
      name: "Nasreen Akter", 
      role: "General Secretary",
      description: "Administrative leader managing governance and organizational coordination",
      color: "from-rose-500 to-red-600",
      image: "/images/width_666.png"
    }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  const PartnerModal = ({ partner, onClose }) => {
    if (!partner) return null;

    const isNGO = partner.programs !== undefined;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-700 shadow-2xl animate-slideUp">
          {/* Header */}
          <div className={`bg-gradient-to-r ${partner.color} p-8 relative`}>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-all"
            >
              <XCircle className="w-6 h-6" />
            </button>
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center text-3xl font-bold border-2 border-white/30">
                {partner.logo}
              </div>
              <div className="flex-1">
                <h2 className="text-4xl font-bold mb-2">{partner.name}</h2>
                {partner.fullName && isNGO && (
                  <p className="text-lg opacity-90 mb-2">{partner.fullName}</p>
                )}
                <div className="flex items-center space-x-4 text-sm opacity-90">
                  <span className="flex items-center space-x-1">
                    <Globe className="w-4 h-4" />
                    <span>{partner.country}</span>
                  </span>
                  <span>•</span>
                  <span>Est. {partner.established}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 space-y-8">
            {/* Description */}
            <div>
              <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                <Building className="w-6 h-6 text-blue-400" />
                <span>About</span>
              </h3>
              <p className="text-blue-100 leading-relaxed text-lg">
                {partner.fullDescription}
              </p>
            </div>

            {/* Products & Services */}
            <div>
              <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                {isNGO ? (
                  <>
                    <Users className="w-6 h-6 text-cyan-400" />
                    <span>Programs & Initiatives</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-6 h-6 text-cyan-400" />
                    <span>Products & Services</span>
                  </>
                )}
              </h3>
              <div className="grid md:grid-cols-2 gap-3">
                {(isNGO ? partner.programs : partner.products).map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-700/50 backdrop-blur p-4 rounded-lg flex items-start space-x-3 hover:bg-slate-700 transition-all"
                  >
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-blue-100">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                <Award className="w-6 h-6 text-yellow-400" />
                <span>Key Achievements</span>
              </h3>
              <div className="grid md:grid-cols-2 gap-3">
                {partner.achievements.map((achievement, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur p-4 rounded-lg flex items-start space-x-3 border border-blue-500/30"
                  >
                    <TrendingUp className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <span className="text-blue-100">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Partnership Details */}
            <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 p-6 rounded-xl border border-purple-500/30">
              <h3 className="text-xl font-bold mb-3 flex items-center space-x-2">
                <Target className="w-5 h-5 text-purple-400" />
                <span>Partnership with MB Link</span>
              </h3>
              <p className="text-blue-100 leading-relaxed">
                {partner.partnership}
              </p>
            </div>

            {/* Website Link */}
            <div className="pt-4 border-t border-slate-700">
              <a
                href={`http://${partner.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors"
              >
                <Globe className="w-5 h-5" />
                <span className="font-semibold">{partner.website}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl">
              <img
                src="/images/width_1563.png" 
                alt="MB"
                className="w-full h-full object-cover"
              />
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
          
          {/* Commercial Partners */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {partners.map((partner) => (
              <div
                key={partner.id}
                onClick={() => setSelectedPartner(partner)}
                className="group bg-gradient-to-br from-slate-700 to-slate-800 p-8 rounded-xl border border-blue-500/30 hover:border-blue-500 transition-all cursor-pointer hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30 relative overflow-hidden"
              >
                {/* Gradient Overlay on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${partner.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                
                <div className="relative z-10">
                  {/* Logo */}
                  <div className={`w-20 h-20 bg-gradient-to-br ${partner.color} rounded-xl flex items-center justify-center text-2xl font-bold mb-4 mx-auto border-2 border-white/20 group-hover:scale-110 transition-transform`}>
                    {partner.logo}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 text-blue-300 text-center group-hover:text-blue-200 transition-colors">
                    {partner.name}
                  </h3>
                  <p className="text-blue-100 text-center mb-4">{partner.shortDesc}</p>
                  
                  {/* View Details Button */}
                  <div className="flex items-center justify-center space-x-2 text-blue-400 group-hover:text-blue-300 transition-colors">
                    <span className="text-sm font-semibold">View Details</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* NGO Partners */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-center text-blue-300">NGO & Social Partners</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {ngoPartners.map((partner) => (
                <div
                  key={partner.id}
                  onClick={() => setSelectedPartner(partner)}
                  className={`group bg-gradient-to-br ${partner.cardColor} p-8 rounded-xl border ${partner.borderColor} hover:border-opacity-70 hover:scale-105 transition-all cursor-pointer hover:shadow-2xl relative overflow-hidden`}
                >
                  {/* Gradient Overlay on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${partner.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                  
                  <div className="relative z-10">
                    {/* Logo */}
                    <div className="flex items-center space-x-4 mb-4">
                      <div className={`w-16 h-16 bg-gradient-to-br ${partner.color} rounded-xl flex items-center justify-center text-xl font-bold border-2 border-white/20 group-hover:scale-110 transition-transform`}>
                        {partner.logo}
                      </div>
                      <div className="text-4xl">{partner.icon}</div>
                    </div>
                    
                    <h4 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">{partner.name}</h4>
                    <p className="text-sm text-blue-300 mb-3">{partner.fullName}</p>
                    <p className="text-blue-100 mb-4">{partner.shortDesc}</p>
                    
                    {/* View Details Button */}
                    <div className="flex items-center space-x-2 text-blue-400 group-hover:text-blue-300 transition-colors">
                      <span className="text-sm font-semibold">View Details</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Leadership Team</h2>
            <p className="text-blue-300">Expert leaders driving innovation and excellence</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-slate-800 rounded-xl p-8 hover:bg-slate-700 transition-all duration-300"
              >
                <div className="flex flex-col items-center text-center">
                  {/* Avatar */}
                  <div className="w-32 h-32 rounded-full overflow-hidden mb-6 shadow-lg">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  
                  {/* Name */}
                  <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                  
                  {/* Role */}
                  <p className="text-blue-400 text-sm font-semibold mb-4">{member.role}</p>
                  
                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">15+</div>
              <div className="text-slate-400 text-sm">Years Experience</div>
            </div>
            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">50+</div>
              <div className="text-slate-400 text-sm">Team Members</div>
            </div>
            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">6</div>
              <div className="text-slate-400 text-sm">Industry Sectors</div>
            </div>
            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">100%</div>
              <div className="text-slate-400 text-sm">Client Satisfaction</div>
            </div>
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

      {/* Partner Modal */}
      {selectedPartner && (
        <PartnerModal
          partner={selectedPartner}
          onClose={() => setSelectedPartner(null)}
        />
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}