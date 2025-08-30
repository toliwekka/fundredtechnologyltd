import React from 'react';
import { Shield, Lock, CheckCircle, Eye, Award, Star } from 'lucide-react';

const SecurityBadge: React.FC = () => {
  return (
    <div className="fixed bottom-24 left-6 z-40">
      <div className="group glass-card rounded-xl p-4 transition-all duration-300 hover:scale-105 cursor-pointer max-w-xs">
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-green-600 rounded-lg flex items-center justify-center">
            <Shield size={16} className="text-white" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-gray-900">Secure & Trusted</h4>
            <p className="text-xs text-gray-600">Professional Standards</p>
          </div>
        </div>

        {/* Security Features */}
        <div className="space-y-2">
          {[
            { icon: Lock, text: "Secure Development", color: "text-blue-500" },
            { icon: CheckCircle, text: "Quality Assured", color: "text-green-500" },
            { icon: Shield, text: "Data Protected", color: "text-purple-500" },
            { icon: Award, text: "Professional Service", color: "text-orange-500" }
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-xs">
              <item.icon size={12} className={item.color} />
              <span className="text-gray-700">{item.text}</span>
            </div>
          ))}
        </div>

        {/* Trust Score */}
        <div className="mt-4 pt-3 border-t border-gray-200/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-700">Quality Rating</span>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  className="text-orange-500 fill-current"
                />
              ))}
              <span className="text-xs font-bold text-orange-600 ml-1">5.0</span>
            </div>
          </div>
        </div>

        {/* Pulse Effect */}
        <div className="absolute inset-0 rounded-xl border-2 border-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
    </div>
  );
};

export default SecurityBadge;