import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  ArrowRight,
  Globe2, 
  BrainCircuit,
  TrendingUp,
  Phone,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Network
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const whatsappNumber = "+880 170 800 2257";
const whatsappLink = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`;

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reveal animations for sections
    const sections = gsap.utils.toArray<HTMLElement>(".gsap-reveal");
    
    sections.forEach((section) => {
      gsap.fromTo(section, 
        { opacity: 0, y: 40 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white overflow-hidden">
      
      {/* Navigation / Header */}
      <nav className="fixed top-0 left-0 w-full p-6 md:p-10 flex justify-between items-center z-50 bg-white/80 backdrop-blur-md border-b border-black/10">
        <div className="font-black text-xl tracking-tighter uppercase">Neutronos</div>
        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:opacity-60 transition-opacity"
        >
          <span className="w-2 h-2 bg-black rounded-full animate-pulse mr-2" />
          <span className="hidden md:inline">Contact via WhatsApp</span>
          <span className="md:hidden">WhatsApp</span>
        </a>
      </nav>

      {/* Hero Section */}
      <section className="min-h-[90vh] flex flex-col justify-center items-center text-center px-6 pt-32 pb-16 relative border-b border-black/10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-block border border-black px-4 py-1.5 text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase mb-10">
            Neutronos · Global Outreach Division
          </div>
          
          <h1 className="text-[clamp(2.5rem,7vw,6.5rem)] font-light leading-[1.05] tracking-tight mb-6">
            Marketing Representative <br/>
            <span className="font-serif italic font-medium">International Growth Partner</span>
          </h1>
          
          <p className="text-sm sm:text-base tracking-[0.15em] uppercase text-black/60 mb-16 font-medium">
            An Opportunity That Is Bigger Than a Job Title
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 sm:gap-12 text-[11px] sm:text-xs uppercase tracking-widest font-bold">
            <span className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-black rounded-full" />
              Remote / Dhaka-based
            </span>
            <span className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-black rounded-full" />
              Internship → Permanent
            </span>
            <span className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-black rounded-full" />
              International Scope
            </span>
            <span className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-black rounded-full" />
              Performance-Driven Pay
            </span>
          </div>
        </motion.div>
      </section>

      {/* Opening Statement */}
      <section className="gsap-reveal py-24 md:py-32 px-6 max-w-4xl mx-auto border-b border-black/10">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-12 opacity-50">Before You Read Further</p>
        
        <blockquote className="text-2xl md:text-4xl font-serif italic mb-12 border-l-2 border-black pl-8 md:pl-12 leading-relaxed">
          "This is not a listing for people looking for an ordinary role. This is a door — open right now — for those who are ready to step through it."
        </blockquote>
        
        <div className="space-y-6 text-base md:text-lg text-black/80 font-medium leading-relaxed max-w-3xl">
          <p>
            Most job postings ask what you have done. We are asking who you are <em className="font-serif text-xl border-b border-black/20 pb-0.5">becoming.</em> Neutronos is an 11-industry conglomerate in the making — and we are building our first generation of Marketing Representatives right now. The people who join at this stage will not just work for the company. They will help shape it.
          </p>
          <p>
            If you have ever felt like you were capable of more than the world around you has asked of you — this post was written for you.
          </p>
        </div>
      </section>

      {/* The Role Redefined */}
      <section className="gsap-reveal py-24 md:py-32 px-6 max-w-6xl mx-auto border-b border-black/10">
        <div className="mb-16">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4 opacity-50">The Role Redefined</p>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-8">
            A Marketing Representative Is <br/><em className="font-serif">Far More</em> Than You Think
          </h2>
          <p className="text-base md:text-lg text-black/80 font-medium leading-relaxed max-w-2xl">
            We do not use the word "sales" here — because what we do goes far beyond a transaction. Our Marketing Representatives are trained to understand people, influence decisions, and build lasting business relationships across international markets.
          </p>
          <p className="text-base md:text-lg text-black/80 font-medium leading-relaxed max-w-2xl mt-4">
            When you represent Neutronos, you become four things at once:
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-black mb-16 border border-black">
          <RoleCard 
            num="01" 
            title="Brand Ambassador" 
            desc="You carry the identity of a growing global organization everywhere you go and in every conversation you hold." 
          />
          <RoleCard 
            num="02" 
            title="Intl. Communicator" 
            desc="You will speak the language of results — connecting with clients across borders with clarity, confidence, and conviction." 
          />
          <RoleCard 
            num="03" 
            title="Relationship Architect" 
            desc="You do not close a deal and disappear. You build trust that turns a single contract into a long-term partnership." 
          />
          <RoleCard 
            num="04" 
            title="Trained Strategist" 
            desc="You will understand the psychology behind every human decision — and know exactly how to speak to it." 
          />
        </div>

        <div className="bg-zinc-50 border border-black/10 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 text-[10px] font-bold tracking-[0.2em] bg-black text-white px-3 py-1">
            NEURO-SALES
          </div>
          <p className="text-base md:text-lg mt-4 font-medium leading-relaxed max-w-4xl">
            You will be trained in a method called <strong className="font-bold">Neuro-Sales</strong> — a biological and psychological approach to communication that the world's top performers use to secure high-ticket international contracts. <strong className="font-bold">This is not taught in any university.</strong> You will not find it in any textbook or online course. What you learn here, you learn exclusively here — and it will stay with you for the rest of your life, in any industry you ever enter.
          </p>
        </div>
      </section>

      {/* You don't need experience */}
      <section className="gsap-reveal py-24 md:py-32 px-6 max-w-4xl mx-auto border-b border-black/10">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4 opacity-50">Who Can Do This</p>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-10">
          You Do Not Need Experience.<br/><em className="font-serif">You Need Drive.</em>
        </h2>
        
        <div className="space-y-6 text-base md:text-lg text-black/80 font-medium leading-relaxed">
          <p>Think about every powerful communicator you have ever admired. Every person who walks into a room and commands it without saying a word. Every professional who closes deals, builds bridges, and earns respect internationally.</p>
          <p><strong className="text-black font-bold">None of them were born knowing how to do it.</strong> They learned. They practiced. They were placed in the right environment, given the right tools, and they showed up every single day.</p>
          <p>If you can communicate clearly — in writing, in conversation, in presence — you already have the foundation. The structure, the strategy, the technique? We will build that in you. This role is designed to take someone with potential and turn that potential into a documented, repeatable skill set that works on an international stage.</p>
          <p>You just have to be willing to learn.</p>
        </div>
      </section>

      {/* structure / phases */}
      <section className="gsap-reveal py-24 md:py-32 px-6 max-w-6xl mx-auto border-b border-black/10">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4 opacity-50">The Structure</p>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-8">
          Two Phases That Will <em className="font-serif">Transform</em> You
        </h2>
        <p className="text-base md:text-lg text-black/80 font-medium leading-relaxed max-w-3xl mb-16">
          This is not a crash course. This is a structured journey designed to take you from beginner to fully capable Marketing Representative — one proven step at a time.
        </p>

        <div className="space-y-6">
          <PhaseCard 
            num="01"
            label="Month One"
            tag="Phase 1 — The Forge · Unpaid Internship"
            title="30 Days That Build Your Foundation"
            desc="This is your foundation. Rigorous. Focused. World-class. Over 30 days, you will be trained in the core skills that separate average communicators from elite international representatives."
            list={[
              "Lead generation mastery — identifying the right people, in the right industries, across the globe",
              "AI-powered outreach tools that give you a 10x advantage in international reach",
              "International communication frameworks designed to open doors from Dhaka to Dubai to Delaware",
              "The fundamentals of Neuro-Sales — what makes human beings say yes, and how to speak to that",
              "Direct mentorship from those who have done it, failed, learned, and succeeded"
            ]}
            note="This phase is unpaid — but it is the most valuable 30 days of professional education you will ever receive. Those who show up with full commitment will be seen."
          />

          <PhaseCard 
            num="02"
            label="Month Two+"
            tag="Phase 2 — Execution · Permanent Role"
            title="Where You Stop Being a Student and Start Being a Force"
            desc="Based on your performance during Phase 1 and your Neuro-Sales validation, you transition into a permanent role — with real compensation, real targets, and real impact on international revenue."
            paragraphs={[
              "This is where everything you built in The Forge gets applied at full strength. You will be handling international outreach, closing contracts, and growing alongside a company that is expanding across 11 industries simultaneously.",
              "The path forward from here is not a ceiling. It is a ladder with no top."
            ]}
          />
        </div>
      </section>

      {/* Compensation */}
      <section className="gsap-reveal py-24 md:py-32 px-6 max-w-6xl mx-auto border-b border-black/10">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4 opacity-50">Compensation</p>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-8">
          For Those Who <em className="font-serif">Deliver,</em> We Deliver Back
        </h2>
        <p className="text-base md:text-lg text-black/80 font-medium leading-relaxed max-w-3xl mb-16">
          We believe in rewarding performance — not presence. Our compensation structure is built to grow with you as you grow with us.
        </p>

        <div className="overflow-x-auto w-full mb-8">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr>
                <th className="py-4 px-6 border-b border-black text-[10px] uppercase tracking-widest bg-zinc-50">Performance Level</th>
                <th className="py-4 px-6 border-b border-black text-[10px] uppercase tracking-widest bg-zinc-50">Monthly Fixed Salary</th>
                <th className="py-4 px-6 border-b border-black text-[10px] uppercase tracking-widest bg-zinc-50">What This Looks Like</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base font-medium">
              <tr>
                <td className="py-6 px-6 border-b border-black/10">Foundation</td>
                <td className="py-6 px-6 border-b border-black/10 font-serif font-bold text-xl">৳8,000</td>
                <td className="py-6 px-6 border-b border-black/10 text-black/70">You are learning and executing your first targets</td>
              </tr>
              <tr>
                <td className="py-6 px-6 border-b border-black/10">Growing</td>
                <td className="py-6 px-6 border-b border-black/10 font-serif font-bold text-xl">৳25,000</td>
                <td className="py-6 px-6 border-b border-black/10 text-black/70">You are consistently closing and building your pipeline</td>
              </tr>
              <tr className="bg-black text-white">
                <td className="py-6 px-6 font-bold flex items-center gap-2"><TrendingUp className="w-4 h-4" /> Elite Performer</td>
                <td className="py-6 px-6 font-serif font-bold text-2xl">৳40,000+</td>
                <td className="py-6 px-6 text-white/80">You are a top-tier representative driving international revenue</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap gap-4 md:gap-8 bg-zinc-50 border border-black/10 p-6 md:p-8">
          <div className="flex items-center gap-3 text-sm font-medium">
            <span className="text-black leading-none">✦</span> High-percentage commissions
          </div>
          <div className="flex items-center gap-3 text-sm font-medium">
            <span className="text-black leading-none">✦</span> Milestone bonuses
          </div>
          <div className="flex items-center gap-3 text-sm font-medium">
            <span className="text-black leading-none">✦</span> Career growth across 11 industries
          </div>
        </div>
      </section>

      {/* The Journey */}
      <section className="gsap-reveal py-24 md:py-32 px-6 max-w-4xl mx-auto border-b border-black/10">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4 opacity-50">What Happens Next</p>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-8">
          We Will Talk to You Like a <em className="font-serif">Human Being</em>
        </h2>
        <p className="text-base md:text-lg text-black/80 font-medium leading-relaxed mb-16">
          There are no trick questions. No intimidation tactics. No walls to climb before you feel welcome. Here is exactly how the process works:
        </p>

        <div className="space-y-8">
          <JourneyStep num="1" title="You Apply" desc="Send in your application. That is your first move. We take it seriously." />
          <JourneyStep num="2" title="We Reach Out for an Interview" desc="We will contact you to schedule a conversation. Prepare to simply be yourself." />
          <JourneyStep num="3" title="The Interview — A Real Conversation" desc="We talk. Human to human. We want to understand who you are, how you think, and where you want to go — not just what is on your CV." />
          <JourneyStep num="4" title="We Walk You Through Our Mission" desc="After the interview, we will tell you exactly what we are doing, what we are not doing, and what our goal is. Complete transparency. You will leave knowing whether this is the right fit — and we will know too." />
          <JourneyStep num="5" title="You Join. And Then You Discover More." desc="As you grow within the team and earn your place, you will be fully introduced to the depth of what this organization is building. The company culture, the vision, the internal structure — these things are revealed as you become part of the family. There is far more to Neutronos than any job post can contain. That reveal is earned — and when it comes, it is worth it." />
        </div>

        <div className="mt-16 p-8 md:p-10 bg-zinc-50 border-l-4 border-black">
          <p className="text-base font-serif italic text-black/80 leading-relaxed">
            We are deliberate about how and when we share the full picture of our organization. What we can tell you now is this: the culture you will eventually enter is built on excellence, mutual respect, and shared ambition. It is a place where your growth is taken personally by the people around you.
          </p>
        </div>
      </section>

      {/* The Right Fit */}
      <section className="gsap-reveal py-24 md:py-32 px-6 max-w-6xl mx-auto border-b border-black/10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4 opacity-50">The Right Fit</p>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-6">
            Be Honest With <em className="font-serif">Yourself</em>
          </h2>
          <p className="text-base md:text-lg text-black/80 font-medium">
            Not everyone is built for this — and that is completely fine. We are looking for specific individuals. Read both lists carefully.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-black/10 border border-black/10">
          <div className="bg-white p-8 md:p-14">
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-8 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-black" />
              You Are the Right Person If
            </h4>
            <ul className="space-y-5">
              {[
                "You learn fast and do not need to be told the same thing twice",
                "You communicate well — in writing, in voice, and in presence",
                "You are hungry for growth, not just a monthly payout",
                "You want to be part of something that is building toward something enormous",
                "You take ownership and do not outsource your failures to circumstances",
                "You can show up with full energy even when it is difficult",
                "You see feedback as fuel, not attack"
              ].map((item, i) => (
                <li key={i} className="flex gap-4 text-[15px] font-medium text-black/80 leading-relaxed">
                  <span className="font-bold text-black pt-0.5">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-zinc-50 p-8 md:p-14">
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-8 flex items-center gap-3 text-black/60">
              <XCircle className="w-5 h-5" />
              This Is Not for You If
            </h4>
            <ul className="space-y-5">
              {[
                "You are looking for easy money with minimal effort",
                "You shut down at the first sign of difficulty",
                "You treat feedback as personal criticism",
                "You want a rigid 9-to-5 with no real ownership of outcomes",
                "You are not willing to go through a learning phase before expecting full pay"
              ].map((item, i) => (
                <li key={i} className="flex gap-4 text-[15px] font-medium text-black/60 leading-relaxed">
                  <span className="font-bold pt-0.5">✗</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 text-center max-w-4xl mx-auto">
        <blockquote className="text-2xl md:text-4xl font-serif italic mb-12 leading-relaxed">
          "The people who join now will be the ones who, five years from now, look back at this exact moment — and call it <strong>the decision that changed everything.</strong>"
        </blockquote>
        <p className="text-base text-black/60 font-medium mb-12">
          We are selective because we are serious. And we are serious because what we are building is serious.
        </p>
        
        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-3 bg-black text-white px-10 py-5 text-sm font-bold tracking-[0.2em] uppercase transition-all hover:bg-black/80 group"
        >
          Begin Your Journey
          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
        </a>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center bg-zinc-50 border-t border-black/10">
        <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-black/50">
          Neutronos · Marketing Representative – International Growth Partner · Remote / Dhaka-based
        </p>
      </footer>

    </div>
  );
}

function RoleCard({ num, title, desc }: { num: string, title: string, desc: string }) {
  return (
    <div className="bg-white p-8 hover:bg-zinc-50 transition-colors flex flex-col h-full">
      <div className="text-[10px] font-bold tracking-[0.2em] font-mono mb-6">{num}</div>
      <h4 className="text-xl font-serif font-bold mb-4">{title}</h4>
      <p className="text-sm font-medium text-black/70 leading-relaxed flex-1">{desc}</p>
    </div>
  );
}

function PhaseCard({ num, label, tag, title, desc, list, note, paragraphs }: any) {
  return (
    <div className="flex flex-col md:flex-row gap-8 md:gap-16 bg-white border border-black/10 p-8 md:p-12 hover:border-black/30 transition-colors">
      <div className="md:w-32 text-center md:text-left shrink-0">
        <span className="block text-6xl md:text-7xl font-serif font-bold text-black/10 leading-none">{num}</span>
        <span className="block text-[10px] font-bold tracking-[0.15em] uppercase text-black/50 mt-4">{label}</span>
      </div>
      <div className="flex-1">
        <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-black mb-6 border border-black inline-block px-3 py-1">
          {tag}
        </div>
        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        {desc && <p className="text-base text-black/80 font-medium leading-relaxed mb-6">{desc}</p>}
        {paragraphs && paragraphs.map((p: string, i: number) => (
          <p key={i} className="text-base text-black/80 font-medium leading-relaxed mb-4 last:mb-0">{p}</p>
        ))}
        {list && (
          <ul className="space-y-4 mb-6">
            {list.map((item: string, i: number) => (
              <li key={i} className="flex gap-4 text-[15px] font-medium text-black/70 leading-relaxed border-b border-black/5 pb-3">
                <ArrowRight className="w-4 h-4 shrink-0 mt-1" />
                {item}
              </li>
            ))}
          </ul>
        )}
        {note && <p className="text-sm text-black/50 font-medium italic mt-6">{note}</p>}
      </div>
    </div>
  );
}

function JourneyStep({ num, title, desc }: { num: string, title: string, desc: string }) {
  return (
    <div className="flex gap-6 md:gap-8 items-start group">
      <div className="w-12 h-12 md:w-16 md:h-16 shrink-0 border border-black/20 flex items-center justify-center font-serif font-bold text-xl md:text-2xl group-hover:bg-black group-hover:text-white transition-colors duration-500">
        {num}
      </div>
      <div className="pt-2 border-b border-black/10 pb-6 w-full">
        <h4 className="text-lg md:text-xl font-bold mb-3">{title}</h4>
        <p className="text-base text-black/70 font-medium leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

