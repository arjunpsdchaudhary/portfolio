import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { User, MapPin, Cpu, Award, ShieldCheck, Heart } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#eeedf0] border-y border-[#d9dee5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#315d86]/10 text-[#315d86] text-xs font-mono mb-3">
            <User size={14} />
            <span>Personal Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#202a38] tracking-tight">
            About <span className="bg-gradient-to-r from-[#294d73] to-[#42698f] bg-clip-text text-transparent">Arjun P. Chaudhary</span>
          </h2>
          <p className="mt-4 text-[#4d5968] text-base sm:text-lg">
            Engineering robust web systems, graph databases, and native mobile apps with an uncompromising focus on clean architecture.
          </p>
        </div>

        <div >
          {/* Bio Story */}
          <div className="lg:col-span-7 space-y-6 text-[#4d5968] text-base leading-relaxed">
            <div className="p-6 bg-[#eeedf0] rounded-2xl border border-[#d9dee5] shadow-xl relative overflow-hidden">
              {/* <div className="absolute top-0 right-0 p-8 text-9xl font-extrabold text-[#202a38]/10 pointer-events-none select-none">
                🇳🇵
              </div> */}
              
              <h3 className="text-xl font-bold text-[#202a38] mb-4 flex items-center gap-2">
                <MapPin className="text-[#8a6238]" />
                Nepal-Rupandehi, Building for the Global Web
              </h3>
              <p className="mb-4">
                Namaste! I am <strong className="text-[#202a38]">Arjun Prasad Chaudhary</strong>, a 21-year-old passionate full-stack developer and mobile application architect from beautiful Nepal. My fascination with computers began early, sparking an intense curiosity for how code transforms ideas into interactive realities.
              </p>
              <p>
                Over the years, I've specialized heavily in <strong className="text-[#315d86]">Next.js</strong> for modern frontend architectures and backend API routes, combined with robust mobile engineering in <strong className="text-[#52765d]">Java and Flutter</strong>. Whether setting up complex graph connections with <strong className="text-[#315d86]">Neo4j</strong> or structuring secure authentication mechanisms using <strong className="text-[#8a6238]">JWT and PASETO tokens</strong>, I strive to write maintainable, efficient, and secure software.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-gradient-to-br from-[#ffffff] via-[#f4f5f5] to-[#e8edf3] rounded-xl border border-[#d9dee5] shadow-sm flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-[#e8edf3] text-[#294d73] border border-[#d4deea] mt-1">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-[#202a38] text-sm mb-1">Security First Architecture</h4>
                  <p className="text-xs text-[#4d5968] leading-relaxed">
                    Deep expertise in stateless authentication using encrypted JWT and PASETO tokens for tamper-proof API communication.
                  </p>
                </div>
              </div>

              <div className="p-5 bg-gradient-to-br from-[#ffffff] via-[#f7f7f3] to-[#edf1eb] rounded-xl border border-[#d9dee5] shadow-sm flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-[#e8edf3] text-[#294d73] border border-[#d4deea] mt-1">
                  <Cpu size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-[#202a38] text-sm mb-1">Complex Data Modeling</h4>
                  <p className="text-xs text-[#4d5968] leading-relaxed">
                    Proficient in both document stores (MongoDB) and graph relationships (Neo4j) for hierarchical node organization.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Milestones */}
        
        </div>
      </div>
    </section>
  );
};
