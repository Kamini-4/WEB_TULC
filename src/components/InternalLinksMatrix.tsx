import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, 
  Shield, 
  Activity, 
  Calculator, 
  BookOpen, 
  FileText, 
  Layers, 
  UserCheck, 
  HelpCircle,
  Lock,
  ArrowRight
} from 'lucide-react';

interface InternalLinksMatrixProps {
  currentPath?: string;
  className?: string;
}

export const InternalLinksMatrix: React.FC<InternalLinksMatrixProps> = ({ currentPath = '', className = '' }) => {
  const hubs = [
    {
      title: 'Executive Diagnostics',
      links: [
        { name: '60-Second Dependency Audit', path: '/assessment', desc: 'Measure founder dependency across all 5 domains' },
        { name: '5-Domain Operating Model', path: '/domains', desc: 'Executive Focus, Delegation, Speed, Accountability & Continuity' }
      ]
    },
    {
      title: 'Fractional COO & Governance',
      links: [
        { name: 'Services & Retainers', path: '/services', desc: '14-day diagnostic, 90-day build & Fractional COO advisory' },
        { name: 'Outcomes Comparison', path: '/comparison', desc: 'See how operating architecture compares to traditional consulting' },
        { name: 'About Suchita Sancheti', path: '/about', desc: 'Founder background, Mumbai & Bengaluru practice, and approach' }
      ]
    },
    {
      title: 'Insights & Research',
      links: [
        { name: 'Executive Blog', path: '/library', desc: '18 research-backed leadership blog articles' },
        { name: 'Founder Governance FAQs', path: '/faq', desc: 'Direct answers to delegation and scaling questions' }
      ]
    },
    {
      title: 'Toolkits & Contact',
      links: [
        { name: 'Executive Toolkits Store', path: '/shop', desc: 'Deployable delegation matrices & 14-day sprint templates' },
        { name: 'Confidential Inquiry Desk', path: '/contact', desc: 'Submit organization parameters with mutual NDA option' },
        { name: 'Client Clearance Portal', path: '/portal', desc: 'Encrypted docket for active retainer clients' }
      ]
    }
  ];

  return (
    <section className={`py-7 sm:py-9 px-4 sm:px-6 lg:px-8 border-t border-[#ded6c5] bg-[#fbf9f4] font-serif ${className}`}>
      <div className="max-w-7xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-[#ded6c5]/80">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#8c6708] font-bold">
              Leadership Advisory Ecosystem
            </div>
            <h2 className="text-base sm:text-lg font-bold text-[#1c1917] tracking-tight">
              Explore Diagnostics, Fractional COO Advisory &amp; Resources
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1c1917] hover:bg-[#8c6708] text-white text-xs font-bold uppercase tracking-wider rounded-xs transition-colors self-start sm:self-auto shadow-xs"
          >
            <span>Request Confidential Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {hubs.map((hub) => (
            <div key={hub.title} className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1c1917] pb-1 border-b border-[#ded6c5]/60">
                {hub.title}
              </h3>
              <ul className="space-y-2.5">
                {hub.links.map((link) => {
                  const isCurrent = currentPath === link.path;
                  return (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className={`group block p-2 rounded-xs transition-colors ${
                          isCurrent
                            ? 'bg-[#efebe2] border-l-2 border-[#8c6708]'
                            : 'hover:bg-[#efebe2]/60'
                        }`}
                      >
                        <span className={`text-xs font-bold block transition-colors ${
                          isCurrent ? 'text-[#8c6708]' : 'text-[#1c1917] group-hover:text-[#8c6708]'
                        }`}>
                          {link.name}
                        </span>
                        <span className="text-[11px] text-[#78716c] leading-tight block mt-0.5">
                          {link.desc}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InternalLinksMatrix;
