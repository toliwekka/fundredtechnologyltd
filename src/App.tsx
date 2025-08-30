import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, MessageCircle, Phone, Mail, MapPin, Code2, Palette, Sun, Cpu, BarChart3, Shield, ChevronDown, ExternalLink, Play, Sparkles, Zap, Target, TrendingUp, Users, Globe, Smartphone, Monitor, Database, Cloud, Lock, Award, CheckCircle, Star, Heart, Lightbulb, Rocket, Building, Camera, Megaphone, PenTool, BarChart, Search, Share2, Eye, MousePointer, Layers, Brush, Palette as PaletteIcon, Video, Image as ImageIcon, Type, Layout, Wifi, Battery, Thermometer, Activity, Settings, Gauge, Radio, Bluetooth, Cpu as CpuIcon, HardDrive, Network, Server, FileText, PieChart, LineChart, BarChart2, TrendingDown, DollarSign, Calendar, Clock, Bell, Filter, Download, Upload, RefreshCw as Refresh, Power, Zap as ZapIcon, Sun as SunIcon, Leaf, Recycle, Home, Factory, Store, Car, Truck } from 'lucide-react';
import Chatbot from './components/Chatbot';
import SecurityBadge from './components/SecurityBadge';
import GoogleMap from './components/GoogleMap';

interface Division {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ComponentType<any>;
  gradient: string;
  features: string[];
  showcase: {
    title: string;
    items: Array<{
      title: string;
      description: string;
      icon: React.ComponentType<any>;
      metrics?: string;
    }>;
  };
}

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedDivision, setSelectedDivision] = useState<Division | null>(null);
  const [activeSection, setActiveSection] = useState('home');

  const divisions: Division[] = [
    {
      id: 'development',
      title: 'FundRed Development',
      subtitle: 'Digital Architecture Excellence',
      description: 'Crafting next-generation digital experiences that define Uganda\'s technological landscape.',
      icon: Code2,
      gradient: 'from-blue-600 via-purple-600 to-indigo-700',
      features: ['Custom Web Applications', 'Mobile App Development', 'E-commerce Platforms', 'Progressive Web Apps'],
      showcase: {
        title: 'Development Mastery',
        items: [
          {
            title: 'Full-Stack Solutions',
            description: 'End-to-end development using cutting-edge frameworks and technologies',
            icon: Layers,
            metrics: '50+ Projects'
          },
          {
            title: 'Mobile Excellence',
            description: 'Native and cross-platform mobile applications for iOS and Android',
            icon: Smartphone,
            metrics: '25+ Apps'
          },
          {
            title: 'Cloud Architecture',
            description: 'Scalable cloud solutions with enterprise-grade security',
            icon: Cloud,
            metrics: '99.9% Uptime'
          },
          {
            title: 'API Development',
            description: 'Robust APIs and microservices architecture',
            icon: Database,
            metrics: '100+ APIs'
          }
        ]
      }
    },
    {
      id: 'marketing',
      title: 'FundRed Marketing',
      subtitle: 'Digital Growth Acceleration',
      description: 'Transforming brands into market leaders through strategic digital marketing excellence.',
      icon: Megaphone,
      gradient: 'from-pink-500 via-rose-500 to-red-600',
      features: ['Brand Strategy', 'Digital Campaigns', 'Content Creation', 'Performance Analytics'],
      showcase: {
        title: 'Marketing Excellence',
        items: [
          {
            title: 'Brand Identity Design',
            description: 'Creating memorable brand experiences that resonate with your audience',
            icon: PaletteIcon,
            metrics: '200+ Brands'
          },
          {
            title: 'Digital Campaigns',
            description: 'Data-driven marketing campaigns across all digital channels',
            icon: Target,
            metrics: '300% ROI Avg'
          },
          {
            title: 'Content Strategy',
            description: 'Compelling content that drives engagement and conversions',
            icon: PenTool,
            metrics: '1M+ Reach'
          },
          {
            title: 'Performance Analytics',
            description: 'Advanced analytics and insights to optimize marketing performance',
            icon: BarChart,
            metrics: '24/7 Tracking'
          },
          {
            title: 'Social Media Management',
            description: 'Complete social media strategy and community management',
            icon: Share2,
            metrics: '500K+ Followers'
          },
          {
            title: 'SEO Optimization',
            description: 'Search engine optimization for maximum online visibility',
            icon: Search,
            metrics: 'Top 3 Rankings'
          }
        ]
      }
    },
    {
      id: 'solar',
      title: 'FundRed Solar',
      subtitle: 'Sustainable Energy Solutions',
      description: 'Powering Uganda\'s future with innovative solar technology and sustainable energy systems.',
      icon: Sun,
      gradient: 'from-yellow-400 via-orange-500 to-red-500',
      features: ['Solar Installations', 'Energy Storage', 'Grid Integration', 'Maintenance Services'],
      showcase: {
        title: 'Solar Innovation',
        items: [
          {
            title: 'Residential Solar',
            description: 'Complete home solar solutions with smart energy management',
            icon: Home,
            metrics: '500+ Homes'
          },
          {
            title: 'Commercial Systems',
            description: 'Large-scale solar installations for businesses and industries',
            icon: Building,
            metrics: '50+ Businesses'
          },
          {
            title: 'Energy Storage',
            description: 'Advanced battery systems for reliable power backup',
            icon: Battery,
            metrics: '24/7 Power'
          },
          {
            title: 'Smart Monitoring',
            description: 'Real-time energy monitoring and optimization systems',
            icon: Gauge,
            metrics: 'Live Tracking'
          }
        ]
      }
    },
    {
      id: 'iot',
      title: 'FundRed IoT',
      subtitle: 'Connected Intelligence',
      description: 'Building Uganda\'s smart infrastructure through innovative IoT solutions and connected systems.',
      icon: Cpu,
      gradient: 'from-green-500 via-teal-500 to-cyan-600',
      features: ['Smart Sensors', 'Automation Systems', 'Data Analytics', 'Remote Monitoring'],
      showcase: {
        title: 'IoT Excellence',
        items: [
          {
            title: 'Smart Buildings',
            description: 'Intelligent building management with automated controls',
            icon: Building,
            metrics: '25+ Buildings'
          },
          {
            title: 'Industrial IoT',
            description: 'Manufacturing automation and process optimization',
            icon: Factory,
            metrics: '15+ Factories'
          },
          {
            title: 'Environmental Monitoring',
            description: 'Real-time environmental data collection and analysis',
            icon: Thermometer,
            metrics: '100+ Sensors'
          },
          {
            title: 'Fleet Management',
            description: 'Vehicle tracking and fleet optimization solutions',
            icon: Truck,
            metrics: '200+ Vehicles'
          }
        ]
      }
    },
    {
      id: 'analytics',
      title: 'FundRed Analytics',
      subtitle: 'Data-Driven Intelligence',
      description: 'Transforming raw data into actionable insights that drive strategic business decisions.',
      icon: BarChart3,
      gradient: 'from-violet-500 via-purple-600 to-indigo-700',
      features: ['Business Intelligence', 'Predictive Analytics', 'Data Visualization', 'Custom Dashboards'],
      showcase: {
        title: 'Analytics Mastery',
        items: [
          {
            title: 'Business Intelligence',
            description: 'Comprehensive BI solutions for strategic decision making',
            icon: PieChart,
            metrics: '10TB+ Data'
          },
          {
            title: 'Predictive Models',
            description: 'Machine learning models for forecasting and optimization',
            icon: TrendingUp,
            metrics: '95% Accuracy'
          },
          {
            title: 'Real-time Dashboards',
            description: 'Interactive dashboards with live data visualization',
            icon: Monitor,
            metrics: 'Live Updates'
          },
          {
            title: 'Custom Reports',
            description: 'Automated reporting systems tailored to your business needs',
            icon: FileText,
            metrics: '1000+ Reports'
          }
        ]
      }
    },
    {
      id: 'security',
      title: 'FundRed Security',
      subtitle: 'Digital Fortress Protection',
      description: 'Safeguarding Uganda\'s digital assets with enterprise-grade cybersecurity solutions.',
      icon: Shield,
      gradient: 'from-red-600 via-orange-600 to-yellow-500',
      features: ['Cybersecurity Audits', 'Threat Detection', 'Data Protection', 'Compliance Management'],
      showcase: {
        title: 'Security Excellence',
        items: [
          {
            title: 'Threat Detection',
            description: 'Advanced threat monitoring and real-time security alerts',
            icon: Eye,
            metrics: '24/7 Monitoring'
          },
          {
            title: 'Data Encryption',
            description: 'Military-grade encryption for sensitive business data',
            icon: Lock,
            metrics: '256-bit AES'
          },
          {
            title: 'Security Audits',
            description: 'Comprehensive security assessments and vulnerability testing',
            icon: Search,
            metrics: '100+ Audits'
          },
          {
            title: 'Compliance Solutions',
            description: 'Ensuring regulatory compliance and industry standards',
            icon: CheckCircle,
            metrics: 'ISO Certified'
          }
        ]
      }
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'divisions', 'about', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const DivisionModal: React.FC<{ division: Division; onClose: () => void }> = ({ division, onClose }) => {
    const [activeTab, setActiveTab] = useState('overview');

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <div className="relative w-full max-w-6xl h-[90vh] glass-morphism-modal rounded-3xl overflow-hidden shadow-2xl animate-slide-up">
          {/* Modal Header */}
          <div className={`relative bg-gradient-to-r ${division.gradient} p-8 text-white overflow-hidden`}>
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 glass-morphism rounded-2xl flex items-center justify-center border border-white/30">
                  <division.icon size={32} className="text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-2">{division.title}</h2>
                  <p className="text-xl opacity-90">{division.subtitle}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-3 hover:bg-white/20 rounded-xl transition-all duration-300 hover:scale-110"
              >
                <X size={24} />
              </button>
            </div>
            
            {/* Floating Elements */}
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
                style={{
                  left: `${10 + Math.random() * 80}%`,
                  top: `${10 + Math.random() * 80}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-gray-200/30 bg-white/50 backdrop-blur-sm">
            {['overview', 'showcase', 'process', 'contact'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 px-6 font-semibold transition-all duration-300 ${
                  activeTab === tab
                    ? `text-white bg-gradient-to-r ${division.gradient} shadow-lg`
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white/60'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Modal Content */}
          <div className="flex-1 overflow-y-auto p-8 bg-gradient-to-br from-white/80 to-gray-50/60">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="text-center max-w-3xl mx-auto">
                  <h3 className="text-4xl font-bold text-gray-900 mb-4">{division.description}</h3>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    Leading Uganda's digital transformation with innovative solutions that set new industry standards.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {division.features.map((feature, index) => (
                    <div key={index} className="glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-500">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-12 h-12 bg-gradient-to-r ${division.gradient} rounded-xl flex items-center justify-center`}>
                          <CheckCircle size={20} className="text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900">{feature}</h4>
                      </div>
                      <p className="text-gray-600">
                        Professional implementation with attention to every detail and user experience.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'showcase' && (
              <div className="space-y-8">
                <div className="text-center">
                  <h3 className="text-4xl font-bold text-gray-900 mb-4">{division.showcase.title}</h3>
                  <p className="text-xl text-gray-600">
                    Discover our portfolio of exceptional work and innovative solutions.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {division.showcase.items.map((item, index) => (
                    <div key={index} className="group glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-500 cursor-pointer">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 bg-gradient-to-r ${division.gradient} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                          <item.icon size={20} className="text-white" />
                        </div>
                        {item.metrics && (
                          <span className="text-sm font-bold text-orange-600 bg-orange-100 px-3 py-1 rounded-full">
                            {item.metrics}
                          </span>
                        )}
                      </div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">
                        {item.title}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'process' && (
              <div className="space-y-8">
                <div className="text-center">
                  <h3 className="text-4xl font-bold text-gray-900 mb-4">Our Process</h3>
                  <p className="text-xl text-gray-600">
                    A proven methodology that delivers exceptional results every time.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { title: 'Discovery', icon: Search, description: 'Understanding your vision and requirements' },
                    { title: 'Strategy', icon: Target, description: 'Crafting the perfect solution approach' },
                    { title: 'Development', icon: Code2, description: 'Building with precision and excellence' },
                    { title: 'Launch', icon: Rocket, description: 'Deploying and optimizing for success' }
                  ].map((step, index) => (
                    <div key={index} className="text-center group">
                      <div className="relative mb-6">
                        <div className={`w-20 h-20 mx-auto bg-gradient-to-r ${division.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-lg`}>
                          <step.icon size={32} className="text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                          <span className="text-sm font-bold text-gray-700">{index + 1}</span>
                        </div>
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h4>
                      <p className="text-gray-600 text-sm">{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="space-y-8">
                <div className="text-center">
                  <h3 className="text-4xl font-bold text-gray-900 mb-4">Let's Work Together</h3>
                  <p className="text-xl text-gray-600">
                    Ready to transform your business? Get in touch with our {division.title} team.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="glass-card p-8 rounded-2xl">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6">Start Your Project</h4>
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full px-4 py-3 glass-morphism border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full px-4 py-3 glass-morphism border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                      <textarea
                        placeholder="Tell us about your project..."
                        rows={4}
                        className="w-full px-4 py-3 glass-morphism border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                      />
                      <button className="w-full btn-primary py-4 text-lg font-bold">
                        Start Your Project
                        <ArrowRight size={20} className="ml-2" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="glass-card p-6 rounded-2xl">
                      <h5 className="text-lg font-bold text-gray-900 mb-4">Direct Contact</h5>
                      <div className="space-y-3">
                        <a href="tel:+256700123456" className="flex items-center gap-3 text-gray-700 hover:text-orange-600 transition-colors duration-300">
                          <Phone size={18} className="text-orange-500" />
                          <span>+256 787 312701</span>
                        </a>
                        <a href="mailto:info@fundredtechnologyltd.com" className="flex items-center gap-3 text-gray-700 hover:text-orange-600 transition-colors duration-300">
                          <Mail size={18} className="text-orange-500" />
                          <span>info@fundredtechnologyltd.com</span>
                        </a>
                        <div className="flex items-center gap-3 text-gray-700">
                          <MapPin size={18} className="text-orange-500" />
                          <span>Ntinda, Kampala, Uganda</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => window.open('https://wa.me/256700123456', '_blank')}
                      className="w-full bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
                    >
                      <MessageCircle size={20} />
                      <span className="font-bold">WhatsApp Us</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-30 glass-nav transition-all duration-300">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">FR</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">FundRed Technology</h1>
                <p className="text-sm text-gray-600">Building Uganda's Digital Future</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {[
                { name: 'Home', href: '#home' },
                { name: 'Divisions', href: '#divisions' },
                { name: 'About', href: '#about' },
                { name: 'Contact', href: '#contact' }
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`font-semibold transition-all duration-300 hover:text-orange-600 ${
                    activeSection === item.href.slice(1) ? 'text-orange-600' : 'text-gray-700'
                  }`}
                >
                  {item.name}
                </a>
              ))}
              <button className="btn-primary">
                Get Started
                <ArrowRight size={16} className="ml-2" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors duration-300"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass-morphism-modal border-t border-white/30">
            <div className="container mx-auto px-6 py-6 space-y-4">
              {[
                { name: 'Home', href: '#home' },
                { name: 'Divisions', href: '#divisions' },
                { name: 'About', href: '#about' },
                { name: 'Contact', href: '#contact' }
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-3 px-4 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all duration-300"
                >
                  {item.name}
                </a>
              ))}
              <button className="w-full btn-primary mt-4">
                Get Started
                <ArrowRight size={16} className="ml-2" />
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute floating-element opacity-20"
              style={{
                width: `${20 + Math.random() * 40}px`,
                height: `${20 + Math.random() * 40}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${8 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-5xl mx-auto">
            {/* Main Headline */}
            <div className="mb-8 animate-fade-in">
              <h1 className="text-hero font-bold text-gray-900 mb-6 text-shadow-lg">
                Building Uganda's
                <span className="block gradient-text-orange">Digital Future</span>
              </h1>
              <p className="text-body-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                We're not just a technology company – we're Uganda's digital transformation catalyst. 
                From cutting-edge software to sustainable energy solutions, we're building the infrastructure 
                that will power Uganda's next chapter of growth.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12 animate-slide-up">
              <button className="btn-primary text-lg px-8 py-4 group">
                <span>Explore Our Divisions</span>
                <ArrowRight size={20} className="ml-3 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button className="btn-glass text-lg px-8 py-4 group">
                <Play size={18} className="mr-3 group-hover:scale-110 transition-transform duration-300" />
                <span>Watch Our Story</span>
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto animate-fade-in">
              {[
                { icon: Award, label: 'Industry Leader', value: '5+ Years' },
                { icon: Users, label: 'Happy Clients', value: '200+' },
                { icon: Rocket, label: 'Projects Delivered', value: '500+' },
                { icon: Star, label: 'Client Satisfaction', value: '98%' }
              ].map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300">
                    <stat.icon size={24} className="text-white" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Divisions */}
      <section id="divisions" className="section-padding bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-display font-bold text-gray-900 mb-6">
              Six Specialized Divisions
            </h2>
            <p className="text-body-lg text-gray-600 max-w-3xl mx-auto">
              Each division represents a pillar of excellence, designed to address specific aspects 
              of Uganda's digital transformation journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {divisions.map((division, index) => (
              <div
                key={division.id}
                className="group division-card cursor-pointer"
                onClick={() => setSelectedDivision(division)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Card Header */}
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <div className={`h-32 bg-gradient-to-r ${division.gradient} flex items-center justify-center relative`}>
                    <division.icon size={48} className="text-white z-10 group-hover:scale-110 transition-transform duration-500" />
                    
                    {/* Animated Background Pattern */}
                    <div className="absolute inset-0 opacity-20">
                      {Array.from({ length: 12 }).map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-2 h-2 bg-white rounded-full animate-float"
                          style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                            animationDuration: `${3 + Math.random() * 2}s`
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">
                      {division.title}
                    </h3>
                    <p className="text-sm font-semibold text-orange-600 mb-3">
                      {division.subtitle}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                      {division.description}
                    </p>
                  </div>

                  {/* Features Preview */}
                  <div className="space-y-2">
                    {division.features.slice(0, 2).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-gray-500">
                        <CheckCircle size={12} className="text-green-500" />
                        <span>{feature}</span>
                      </div>
                    ))}
                    {division.features.length > 2 && (
                      <div className="text-xs text-orange-600 font-semibold">
                        +{division.features.length - 2} more features
                      </div>
                    )}
                  </div>

                  {/* Explore Button */}
                  <div className="pt-4 border-t border-gray-200/30">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-700 group-hover:text-orange-600 transition-colors duration-300">
                        Explore Division
                      </span>
                      <ArrowRight size={16} className="text-orange-500 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-white relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-display font-bold text-gray-900 mb-6">
                  Pioneering Uganda's
                  <span className="gradient-text-orange block">Tech Revolution</span>
                </h2>
                <p className="text-body-lg text-gray-600 leading-relaxed mb-8">
                  Since our founding, we've been at the forefront of Uganda's digital transformation. 
                  Our mission is simple yet ambitious: to build the technological infrastructure 
                  that will propel Uganda into the digital age.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Lightbulb, title: 'Innovation First', description: 'Cutting-edge solutions for tomorrow\'s challenges' },
                  { icon: Heart, title: 'Uganda Focused', description: 'Deeply rooted in local market understanding' },
                  { icon: Shield, title: 'Quality Assured', description: 'Enterprise-grade standards in every project' },
                  { icon: Rocket, title: 'Future Ready', description: 'Building scalable solutions for growth' }
                ].map((value, index) => (
                  <div key={index} className="glass-card p-6 rounded-xl hover:scale-105 transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center mb-4">
                      <value.icon size={20} className="text-white" />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">{value.title}</h4>
                    <p className="text-sm text-gray-600">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="glass-card p-8 rounded-3xl">
                <GoogleMap />
                <div className="mt-6 text-center">
                  <h4 className="font-bold text-gray-900 mb-2">Visit Our Innovation Hub</h4>
                  <p className="text-sm text-gray-600 mb-4">Ntinda, Kampala - Where Ideas Become Reality</p>
                  <button className="btn-outline">
                    <MapPin size={16} className="mr-2" />
                    Get Directions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-gradient-to-br from-orange-50 to-red-50 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-display font-bold text-gray-900 mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-body-lg text-gray-600 max-w-3xl mx-auto">
              Join the digital revolution. Let's discuss how FundRed Technology can accelerate your growth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="glass-card p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Start Your Journey</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="px-4 py-3 glass-morphism border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-300"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="px-4 py-3 glass-morphism border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-300"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 glass-morphism border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-300"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 glass-morphism border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-300"
                />
                <select className="w-full px-4 py-3 glass-morphism border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-300">
                  <option>Select a Division</option>
                  {divisions.map((division) => (
                    <option key={division.id} value={division.id}>{division.title}</option>
                  ))}
                </select>
                <textarea
                  placeholder="Tell us about your project or requirements..."
                  rows={4}
                  className="w-full px-4 py-3 glass-morphism border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none transition-all duration-300"
                />
                <button type="submit" className="w-full btn-primary text-lg py-4">
                  <span>Send Message</span>
                  <ArrowRight size={20} className="ml-3" />
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="glass-card p-8 rounded-3xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h3>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                      <Phone size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Call Us</p>
                      <a href="tel:+256787312701" className="text-orange-600 hover:text-orange-700 transition-colors duration-300">
                        +256 787 312701
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <Mail size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Email Us</p>
                      <a href="mailto:info@fundredtechnologyltd.com" className="text-orange-600 hover:text-orange-700 transition-colors duration-300">
                        info@fundredtechnologyltd.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-xl flex items-center justify-center">
                      <MapPin size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Visit Us</p>
                      <p className="text-gray-600">Ntinda, Kampala, Uganda</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => window.open('https://wa.me/256700123456', '_blank')}
                  className="bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
                >
                  <MessageCircle size={20} />
                  <span className="font-semibold">WhatsApp</span>
                </button>
                <button className="bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl">
                  <Calendar size={20} />
                  <span className="font-semibold">Schedule Call</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className={`w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group ${
            isChatOpen ? 'rotate-180' : ''
          }`}
        >
          {isChatOpen ? (
            <X size={24} className="group-hover:scale-110 transition-transform duration-300" />
          ) : (
            <MessageCircle size={24} className="group-hover:scale-110 transition-transform duration-300" />
          )}
        </button>
      </div>

      {/* Components */}
      <Chatbot isOpen={isChatOpen} onToggle={() => setIsChatOpen(!isChatOpen)} />
      <SecurityBadge />

      {/* Division Modal */}
      {selectedDivision && (
        <DivisionModal
          division={selectedDivision}
          onClose={() => setSelectedDivision(null)}
        />
      )}
    </div>
  );
};

export default App;