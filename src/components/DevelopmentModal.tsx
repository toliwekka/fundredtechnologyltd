import React, { useState } from 'react';
import { 
  X, 
  Code2, 
  Smartphone, 
  Monitor, 
  Database, 
  Cloud, 
  Layers, 
  Globe, 
  Zap, 
  Shield, 
  Rocket, 
  Settings, 
  ArrowRight, 
  CheckCircle,
  Star,
  Award,
  Users,
  Clock,
  Target,
  Lightbulb,
  Cpu,
  Server,
  Network,
  Lock,
  Eye,
  Gauge,
  Activity,
  BarChart,
  TrendingUp,
  Play,
  Download,
  Upload,
  Refresh,
  Bell,
  Search,
  Filter,
  Calendar,
  Mail,
  MessageCircle,
  Phone,
  MapPin
} from 'lucide-react';

interface DevelopmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DevelopmentModal: React.FC<DevelopmentModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('web');

  if (!isOpen) return null;

  const developmentServices = {
    web: {
      title: 'Web Development',
      subtitle: 'Next-Generation Web Experiences',
      icon: Globe,
      gradient: 'from-blue-600 via-indigo-600 to-purple-700',
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
      services: [
        {
          title: 'Custom Web Applications',
          description: 'Bespoke web applications tailored to your business needs',
          icon: Code2,
          metrics: '100+ Web Apps Built',
          features: ['Custom Development', 'Responsive Design', 'Performance Optimization', 'SEO Ready']
        },
        {
          title: 'E-commerce Platforms',
          description: 'Powerful online stores that drive sales and growth',
          icon: Monitor,
          metrics: '50+ Stores Launched',
          features: ['Payment Integration', 'Inventory Management', 'Order Processing', 'Analytics Dashboard']
        },
        {
          title: 'Progressive Web Apps',
          description: 'App-like experiences that work seamlessly across all devices',
          icon: Smartphone,
          metrics: '99.9% Uptime',
          features: ['Offline Functionality', 'Push Notifications', 'App Store Ready', 'Fast Loading']
        }
      ]
    },
    mobile: {
      title: 'Mobile Development',
      subtitle: 'Native & Cross-Platform Excellence',
      icon: Smartphone,
      gradient: 'from-green-500 via-teal-500 to-cyan-600',
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'AWS'],
      services: [
        {
          title: 'iOS Development',
          description: 'Native iOS applications with stunning user experiences',
          icon: Smartphone,
          metrics: '25+ iOS Apps',
          features: ['Native Performance', 'App Store Optimization', 'Push Notifications', 'In-App Purchases']
        },
        {
          title: 'Android Development',
          description: 'Powerful Android applications for the global market',
          icon: Smartphone,
          metrics: '30+ Android Apps',
          features: ['Material Design', 'Google Play Store', 'Background Services', 'Device Integration']
        },
        {
          title: 'Cross-Platform Solutions',
          description: 'One codebase, multiple platforms with native performance',
          icon: Layers,
          metrics: '40+ Cross-Platform Apps',
          features: ['Code Reusability', 'Native Performance', 'Platform Specific UI', 'Shared Business Logic']
        }
      ]
    },
    backend: {
      title: 'Backend Systems',
      subtitle: 'Scalable Infrastructure Solutions',
      icon: Server,
      gradient: 'from-purple-600 via-violet-600 to-indigo-700',
      technologies: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker'],
      services: [
        {
          title: 'API Development',
          description: 'Robust APIs that power modern applications',
          icon: Network,
          metrics: '200+ APIs Built',
          features: ['RESTful APIs', 'GraphQL', 'Real-time Updates', 'API Documentation']
        },
        {
          title: 'Database Design',
          description: 'Optimized database architectures for performance and scale',
          icon: Database,
          metrics: '10TB+ Data Managed',
          features: ['Database Optimization', 'Data Migration', 'Backup Strategies', 'Performance Tuning']
        },
        {
          title: 'Cloud Infrastructure',
          description: 'Scalable cloud solutions with enterprise-grade security',
          icon: Cloud,
          metrics: '99.99% Availability',
          features: ['Auto Scaling', 'Load Balancing', 'Disaster Recovery', 'Monitoring & Alerts']
        }
      ]
    },
    security: {
      title: 'Security & Performance',
      subtitle: 'Enterprise-Grade Protection',
      icon: Shield,
      gradient: 'from-red-600 via-orange-600 to-yellow-500',
      technologies: ['SSL/TLS', 'OAuth 2.0', 'JWT', 'Encryption', 'Firewall', 'Monitoring'],
      services: [
        {
          title: 'Security Implementation',
          description: 'Comprehensive security measures for your applications',
          icon: Lock,
          metrics: 'Zero Security Breaches',
          features: ['Data Encryption', 'Secure Authentication', 'Access Control', 'Security Audits']
        },
        {
          title: 'Performance Optimization',
          description: 'Lightning-fast applications that users love',
          icon: Zap,
          metrics: '< 2s Load Time',
          features: ['Code Optimization', 'Caching Strategies', 'CDN Integration', 'Performance Monitoring']
        },
        {
          title: 'Monitoring & Analytics',
          description: 'Real-time insights into application performance',
          icon: Activity,
          metrics: '24/7 Monitoring',
          features: ['Error Tracking', 'Performance Metrics', 'User Analytics', 'Automated Alerts']
        }
      ]
    }
  };

  const currentService = developmentServices[activeTab as keyof typeof developmentServices];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-7xl h-[95vh] glass-morphism-modal rounded-3xl overflow-hidden shadow-2xl animate-slide-up">
        {/* Header */}
        <div className={`relative bg-gradient-to-r ${currentService.gradient} p-8 text-white overflow-hidden`}>
          <div className="absolute inset-0 bg-black/10"></div>
          
          {/* Code Animation Background */}
          <div className="absolute inset-0 overflow-hidden opacity-10">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute text-white/30 font-mono text-xs animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${4 + Math.random() * 2}s`
                }}
              >
                {['<div>', '</div>', 'function()', '{ }', '[ ]', '=>', 'const', 'let', 'var', 'return'][Math.floor(Math.random() * 10)]}
              </div>
            ))}
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 glass-morphism rounded-3xl flex items-center justify-center border border-white/30 shadow-2xl">
                <Code2 size={40} className="text-white" />
              </div>
              <div>
                <h2 className="text-4xl font-bold mb-2">FundRed Development</h2>
                <p className="text-2xl opacity-90">Digital Architecture Excellence</p>
                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center gap-2">
                    <Rocket className="w-5 h-5 text-yellow-300" />
                    <span className="font-semibold">Cutting Edge</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-green-300" />
                    <span className="font-semibold">Secure</span>
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-3 hover:bg-white/20 rounded-xl transition-all duration-300 hover:scale-110"
            >
              <X size={28} />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex bg-white/60 backdrop-blur-sm border-b border-gray-200/30">
          {Object.entries(developmentServices).map(([key, service]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex-1 py-6 px-4 font-bold transition-all duration-300 flex items-center justify-center gap-3 ${
                activeTab === key
                  ? `text-white bg-gradient-to-r ${service.gradient} shadow-lg`
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/80'
              }`}
            >
              <service.icon size={20} />
              <span className="hidden sm:inline">{service.title}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 bg-gradient-to-br from-white/90 to-gray-50/70">
          {/* Technology Stack */}
          <div className="mb-12">
            <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">Technology Stack</h4>
            <div className="flex flex-wrap justify-center gap-4">
              {currentService.technologies.map((tech, index) => (
                <div key={index} className="glass-card px-4 py-2 rounded-xl hover:scale-105 transition-all duration-300">
                  <span className="font-semibold text-gray-700">{tech}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {currentService.services.map((service, index) => (
              <div key={index} className="group glass-card p-8 rounded-3xl hover:scale-105 transition-all duration-500 cursor-pointer relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-r ${currentService.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <service.icon size={28} className="text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                        {service.metrics}
                      </div>
                    </div>
                  </div>

                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {service.title}
                  </h4>
                  <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                    {service.description}
                  </p>

                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                        <span className="text-xs text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

export default DevelopmentModal;