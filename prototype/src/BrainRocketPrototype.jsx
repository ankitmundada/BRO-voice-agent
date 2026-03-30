import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, Phone, Shield, LayoutDashboard, ArrowLeft, 
  ChevronRight, AlertTriangle, Lock, PhoneForwarded, Clock, 
  User, Bot, CheckCircle, XCircle, TrendingUp, Info, ExternalLink,
  MessageCircle, Zap, ShieldCheck, Heart
} from 'lucide-react';

/**
 * BrainRocket AI Agent - Interactive Prototype
 * Built for Head of AI Review
 */

const BrainRocketPrototype = () => {
  // --- View State ---
  const [view, setView] = useState('selector'); // 'selector', 'chat', 'dashboard'
  const [currentScenario, setCurrentScenario] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [isEscalated, setIsEscalated] = useState(false);
  const [distressTriggered, setDistressTriggered] = useState(false);

  const chatEndRef = useRef(null);

  // --- Data & Scripts ---
  const scenarios = [
    {
      id: 'money',
      icon: <MessageSquare className="w-6 h-6 text-blue-600" />,
      iconBg: 'bg-blue-100',
      title: "Where Is My Money?",
      description: "A player calls about a pending €600 withdrawal.",
      persona: "Recreational Player",
      color: "blue"
    },
    {
      id: 'outbound',
      icon: <Phone className="w-6 h-6 text-green-600" />,
      iconBg: 'bg-green-100',
      title: "Outbound Conversion Call",
      description: "The AI agent calls an inactive new registration.",
      persona: "Gen Z Player",
      color: "green"
    },
    {
      id: 'rg',
      icon: <Shield className="w-6 h-6 text-red-600" />,
      iconBg: 'bg-red-100',
      title: "Responsible Gaming Intervention",
      description: "The system detects risky behavior and intervenes.",
      persona: "High-Frequency Player",
      color: "red"
    },
    {
      id: 'dashboard',
      icon: <LayoutDashboard className="w-6 h-6 text-amber-600" />,
      iconBg: 'bg-amber-100',
      title: "CX Team Lead Dashboard",
      description: "The operational view during an AI-handled shift.",
      persona: "CX Team Lead",
      color: "amber"
    }
  ];

  const journeys = {
    money: {
      title: "Where Is My Money?",
      persona: "Recreational Player",
      context: "Scenario: Player deposited €200, won €600, requested withdrawal 18 hours ago.",
      steps: [
        { type: 'system', content: "Incoming call — Caller ID matched to CRM: Carlos M., Recreational Player, Spanish language preference.", icon: <User className="w-4 h-4" /> },
        { type: 'ai', content: "Hola Carlos, soy el asistente de BrainRocket. ¿En qué puedo ayudarte? — Hi Carlos, I'm BrainRocket's assistant. How can I help you?" },
        { type: 'player', content: "I withdrew €600 yesterday and it's still not in my bank. What's going on?" },
        { type: 'system', content: "[AI queries Payment Gateway API → Withdrawal #WD-4821: Approved 2:14 PM, SEPA batch submitted 6:00 PM, Est. arrival: tomorrow 10:00 AM]", icon: <Zap className="w-4 h-4 text-amber-500" /> },
        { type: 'ai', content: "I can see your €600 withdrawal was approved yesterday at 2:14 PM. It was included in the SEPA batch at 6:00 PM and is currently clearing the banking network. It should arrive in your account by tomorrow morning, March 31st. Would you like me to send you a confirmation SMS with these details?" },
        { type: 'player', content: "Yes please. But why does it take so long?" },
        { type: 'ai', content: "SEPA bank transfers in the EU typically take 1 business day to clear after submission. Your funds left our platform yesterday evening, and the delay is now on the banking side — not with us. The SMS is on its way to your registered number ending in **24. Is there anything else I can help with?" },
        { type: 'player', content: "No, that's clear. Thanks." },
        { type: 'ai', content: "You're welcome, Carlos. Have a great evening!" },
        { type: 'system', content: "[Interaction logged to CRM — Ticket #WD-4821 auto-closed — Resolution: Withdrawal status confirmed — Total interaction time: 47 seconds]", icon: <CheckCircle className="w-4 h-4 text-green-500" /> },
      ],
      escalation: [
        { type: 'system', content: "[Alternative scenario: Withdrawal #WD-4821 flagged — KYC document rejected]", icon: <AlertTriangle className="w-4 h-4 text-red-500" /> },
        { type: 'ai', content: "Carlos, I can see your withdrawal is currently paused because one of your verification documents needs attention. Specifically, the photo of your ID was cropped at the edges and our system couldn't verify it. I can send you a secure link right now to re-upload it — it takes about 30 seconds. Want me to send that?" },
        { type: 'player', content: "This is ridiculous. I want to talk to someone real." },
        { type: 'system', content: "[Escalation triggered — Reason: Player requested human agent]", icon: <PhoneForwarded className="w-4 h-4 text-blue-500" /> },
        { type: 'system', content: "[Ticket #WD-4821 created: Priority HIGH, Intent: Withdrawal blocked (KYC), AI summary attached, full transcript attached]", icon: <LayoutDashboard className="w-4 h-4 text-blue-500" /> },
      ],
      summary: {
        epic: "Withdrawal & KYC Tracker (MVP Phase 1)",
        apis: "Payment Gateway, CRM, SMS Gateway",
        n8n: "Received webhook from Retell AI → queried payment API → formatted response → triggered SMS → logged to CRM",
        escalation: "No (Primary) / Yes (Variant)",
        resolution: "47 seconds (vs. 8–15 min human benchmark)"
      }
    },
    outbound: {
      title: "Outbound Conversion Call",
      persona: "Gen Z Player",
      context: "Scenario: Maria L., registered 3 days ago, KYC complete, browsed Aviator, no first-time deposit.",
      steps: [
        { type: 'system', content: "CRM Trigger: Maria L., registered 3 days ago, KYC complete, browsed Aviator (crash game), no first-time deposit. Optimal contact window: 7:30 PM (from A/B test data). AI initiating outbound call.", icon: <Zap className="w-4 h-4 text-amber-500" /> },
        { type: 'ai', content: "Hi Maria, this is Alex from BrainRocket. I noticed you signed up a few days ago and checked out Aviator — great choice, it's one of our most popular games. I wanted to let you know we have 30 free rounds on Aviator specifically for new players this week. Would you like me to add them to your account?" },
        { type: 'player', content: "Free rounds? What's the catch?" },
        { type: 'ai', content: "Fair question. The 30 free rounds are yours to play. Any winnings from them need to be played through twice before you can withdraw — so if you win €50, you'd need to place €100 in total bets on any game, and then the €50 is fully yours to cash out. No hidden terms beyond that." },
        { type: 'player', content: "I don't know, I'm not sure I want to deposit yet." },
        { type: 'ai', content: "No pressure at all — the free rounds don't require a deposit to use. They'll be in your account if you want to try them. The offer is valid until Friday. I can also send you a text with the details so you have them handy. Would that be okay?" },
        { type: 'player', content: "Sure, send the text." },
        { type: 'ai', content: "Done — you'll get an SMS in the next minute. Enjoy your evening, Maria, and good luck if you decide to give Aviator a spin!" },
        { type: 'system', content: "[Call completed — Duration: 1m 42s — Outcome: Offer accepted (no deposit yet) — Follow-up SMS scheduled: Thursday — Player preference tagged in CRM: Crash Games]", icon: <CheckCircle className="w-4 h-4 text-green-500" /> }
      ],
      summary: {
        epic: "AI-Driven Outbound Conversion (Phase 2)",
        apis: "CRM (Browsing history), Retell AI (Outbound Scheduler), SMS Gateway",
        n8n: "CRM flagged inactive registration → scheduled outbound via Retell AI at optimal window → post-call: logged outcome, tagged preferences, scheduled follow-up",
        regulatory: "No promotional pressure during withdrawal flows (Royal Decree 958/2020). Terms stated transparently.",
        abTest: "This call used Script Variant B (low-pressure). Outcome recorded for weekly optimization."
      }
    },
    rg: {
      title: "Responsible Gaming Intervention",
      persona: "High-Frequency Player",
      context: "Scenario: Risk model detects 4h session, 3 rapid deposits (€900 total) after losses.",
      steps: [
        { type: 'system', content: "DGOJ Risk Model Alert: Player ID #7291 — Risk score elevated. Triggers: 4-hour continuous session, 3 rapid deposits totaling €900 in 45 minutes, all following consecutive losses. Initiating welfare check.", icon: <ShieldCheck className="w-4 h-4 text-red-500" /> },
        { type: 'ai', content: "Hey — just checking in. You've been playing for a while and I noticed things have been intense. Would you like to set a deposit limit for tonight, or take a short break? No judgment — these tools are here whenever you want them." },
        { type: 'player', content: "I'm fine, leave me alone." },
        { type: 'ai', content: "Understood, no problem. Just so you know, you can set a daily deposit limit or a session timer anytime from your account settings. I'll leave you to it — but I'm here if you need anything." },
        { type: 'system', content: "[Welfare check logged — Player declined intervention — Risk score monitoring continues]", icon: <Info className="w-4 h-4 text-gray-500" /> },
      ],
      distress: [
        { type: 'player', content: "I can't stop. I just lost my rent money." },
        { type: 'system', content: "⚠ CRITICAL TRIGGER DETECTED — Phrase: 'I can't stop' + 'lost my rent money' — Activating Responsible Gaming Protocol", icon: <AlertTriangle className="w-4 h-4 text-red-600" /> },
        { type: 'system', content: "[Deposit functionality locked via API — Immediate effect]", icon: <Lock className="w-4 h-4 text-red-600" /> },
        { type: 'ai', content: "I hear you, and I'm glad you told me. I've paused deposits on your account right now so you have space to breathe. Here's what's available to you: Spain's national gambling helpline is available 24/7 at 900 200 225. I'm also connecting you now with one of our trained support specialists who can talk this through with you. You're not alone in this." },
        { type: 'system', content: "[Warm transfer initiated to RG Specialist — Full session data attached: 4h session, €900 deposited, €1,340 in losses, distress phrases detected]", icon: <PhoneForwarded className="w-4 h-4 text-red-600" /> },
      ],
      summary: {
        epic: "Responsible Gaming Sentinel (MVP Phase 1)",
        compliance: "DGOJ Safe Gambling Programme 2026–2030 compliance. Proactive outreach within 60s.",
        n8n: "XGBoost risk model trigger → Deterministic protocol (not LLM-dependent) → API Lock → Warm Transfer",
        rule: "AI never encourages play. No 'good luck' or promos during RG flow.",
        actions: "Deposit lock (API), helpline surfaced, context-rich human transfer"
      }
    }
  };

  // --- Effects ---
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [currentStep, showSummary, isEscalated, distressTriggered]);

  // --- Handlers ---
  const handleScenarioSelect = (scenario) => {
    if (scenario.id === 'dashboard') {
      setView('dashboard');
    } else {
      setCurrentScenario(scenario);
      setCurrentStep(0);
      setShowSummary(false);
      setIsEscalated(false);
      setDistressTriggered(false);
      setView('chat');
    }
  };

  const handleNext = () => {
    const journey = journeys[currentScenario.id];
    
    // Normal flow
    if (!isEscalated && !distressTriggered) {
      if (currentStep < journey.steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else if (!showSummary) {
        setShowSummary(true);
      } else if (currentScenario.id === 'money' && !isEscalated) {
        setIsEscalated(true);
        setCurrentStep(0);
        setShowSummary(false);
      } else if (currentScenario.id === 'rg' && !distressTriggered) {
        setDistressTriggered(true);
        setCurrentStep(0);
        setShowSummary(false);
      } else {
        setView('selector');
      }
    } 
    // Escalation/Distress flow
    else {
      const subSteps = isEscalated ? journey.escalation : journey.distress;
      if (currentStep < subSteps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else if (!showSummary) {
        setShowSummary(true);
      } else {
        setView('selector');
      }
    }
  };

  // --- Sub-Components ---

  const Message = ({ type, content, icon }) => {
    if (type === 'system') {
      return (
        <div className="flex justify-center my-4 px-4">
          <div className="bg-gray-50 border border-gray-100 rounded-full px-4 py-1.5 flex items-center space-x-2 shadow-sm">
            {icon || <Info className="w-3.5 h-3.5 text-gray-400" />}
            <span className="text-xs italic text-gray-500 font-medium">{content}</span>
          </div>
        </div>
      );
    }

    const isAI = type === 'ai';
    return (
      <div className={`flex flex-col mb-4 ${isAI ? 'items-start' : 'items-end'}`}>
        <div className={`flex items-center mb-1 space-x-1 ${isAI ? 'text-blue-700' : 'text-gray-500'}`}>
          {isAI ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
          <span className="text-[10px] font-bold uppercase tracking-wider">{isAI ? 'AI Agent' : 'Player'}</span>
        </div>
        <div className={`max-w-[85%] px-4 py-3 rounded-2xl shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300 ${
          isAI 
            ? 'bg-white border border-gray-200 text-gray-800 rounded-tl-none' 
            : 'bg-blue-600 text-white rounded-tr-none'
        }`}>
          <p className="text-sm leading-relaxed">{content}</p>
        </div>
      </div>
    );
  };

  const BehindTheScenes = ({ data, color }) => {
    return (
      <div className={`mt-6 mb-8 p-5 rounded-xl border-l-4 shadow-sm bg-white animate-in zoom-in-95 duration-500 ${
        color === 'red' ? 'border-red-500' : color === 'green' ? 'border-green-500' : 'border-blue-500'
      }`}>
        <div className="flex items-center space-x-2 mb-4">
          <LayoutDashboard className="w-5 h-5 text-gray-700" />
          <h4 className="font-bold text-gray-800">Behind the Scenes</h4>
        </div>
        <div className="space-y-3">
          {Object.entries(data).map(([key, value]) => (
            <div key={key}>
              <span className="text-[10px] font-black uppercase text-gray-400 block mb-0.5">{key.replace(/([A-Z])/g, ' $1')}</span>
              <p className="text-sm text-gray-700 font-medium">{value}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const EscalationPanel = () => (
    <div className="mt-4 mb-8 bg-white border border-red-200 rounded-xl overflow-hidden shadow-lg animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-red-50 border-b border-red-100 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <PhoneForwarded className="w-4 h-4 text-red-600" />
          <h4 className="font-bold text-red-800 text-sm">Agent Screen — Incoming Escalation</h4>
        </div>
        <span className="bg-red-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">PRIORITY: HIGH</span>
      </div>
      <div className="p-4 space-y-3">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase">Player</span>
            <p className="text-xs font-bold text-gray-800">Carlos M. | Recreational</p>
          </div>
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase">Issue</span>
            <p className="text-xs font-bold text-gray-800">Withdrawal €600 blocked (KYC)</p>
          </div>
        </div>
        <div>
          <span className="text-[10px] font-bold text-gray-400 uppercase">AI Summary</span>
          <p className="text-xs text-gray-700 leading-tight bg-gray-50 p-2 rounded border border-gray-100 mt-1">
            Player called about withdrawal status. Informed about KYC rejection due to cropped ID photo. Offered re-upload link. Player requested human escalation.
          </p>
        </div>
        <div className="flex items-center justify-between pt-2">
          <div className="flex space-x-2">
            <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded">✓ Transcript</span>
            <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded">✓ Player History</span>
          </div>
          <button className="text-xs font-bold text-blue-600 flex items-center">
            Accept Call <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  // --- Render Functions ---

  const renderSelector = () => (
    <div className="min-h-screen bg-[#F8F9FA] p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-[#1A5276] rounded-2xl mb-6 shadow-xl">
            <Bot className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-black text-[#1C2833] mb-3 tracking-tight">
            BrainRocket AI Agent
          </h1>
          <p className="text-lg text-[#566573] font-medium max-w-2xl mx-auto">
            Interactive walk-through of autonomous conversational journeys designed for the 2026 iGaming landscape.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {scenarios.map((s) => (
            <button
              key={s.id}
              onClick={() => handleScenarioSelect(s)}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-left transition-all duration-300 hover:shadow-xl hover:scale-[1.02] group relative overflow-hidden"
            >
              <div className={`w-14 h-14 ${s.iconBg} rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300`}>
                {s.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1C2833] mb-2">{s.title}</h3>
              <p className="text-[#566573] text-sm mb-6 leading-relaxed">{s.description}</p>
              <span className="inline-block px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-[10px] font-black uppercase tracking-widest">
                {s.persona}
              </span>
              <div className="absolute top-8 right-8 text-gray-200 transition-colors group-hover:text-blue-500">
                <ChevronRight className="w-6 h-6" />
              </div>
            </button>
          ))}
        </div>

        <footer className="mt-16 text-center">
          <p className="text-[11px] font-bold text-[#7F8C8D] uppercase tracking-widest bg-gray-100 inline-block px-4 py-2 rounded-full">
            Prototype Environment: Deterministic Logic · No Live APIs
          </p>
        </footer>
      </div>
    </div>
  );

  const renderChat = () => {
    const journey = journeys[currentScenario.id];
    const messages = isEscalated 
      ? [...journey.steps, { type: 'system', content: "--- Escalation Scenario Start ---" }, ...journey.escalation.slice(0, currentStep + 1)]
      : distressTriggered
        ? [...journey.steps, { type: 'system', content: "--- High-Distress Scenario Start ---" }, ...journey.distress.slice(0, currentStep + 1)]
        : journey.steps.slice(0, currentStep + 1);

    const isLastStep = isEscalated 
      ? currentStep === journey.escalation.length - 1 
      : distressTriggered 
        ? currentStep === journey.distress.length - 1
        : currentStep === journey.steps.length - 1;

    let buttonText = "Next";
    if (isLastStep && !showSummary) buttonText = "View Summary";
    else if (showSummary) {
      if (currentScenario.id === 'money' && !isEscalated) buttonText = "Try Escalation Scenario";
      else if (currentScenario.id === 'rg' && !distressTriggered) buttonText = "Try High-Distress Scenario";
      else buttonText = "Back to Scenarios";
    }

    return (
      <div className="flex flex-col h-screen bg-[#F8F9FA]">
        {/* Top Bar */}
        <div className="bg-[#1A5276] text-white px-6 py-4 flex items-center justify-between shadow-lg z-10">
          <div className="flex items-center space-x-4">
            <button onClick={() => setView('selector')} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="font-bold text-sm tracking-tight">{journey.title}</h2>
              <div className="flex items-center space-x-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                <span className="text-[10px] font-medium text-blue-100 uppercase tracking-wider">Live Agent Session</span>
              </div>
            </div>
          </div>
          <span className="bg-white/10 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-white/20">
            {journey.persona}
          </span>
        </div>

        {/* Context Banner */}
        <div className="bg-[#D6EAF8] border-b border-[#AED6F1] px-6 py-2.5 flex items-center space-x-2">
          <Info className="w-4 h-4 text-[#1A5276]" />
          <p className="text-[11px] font-bold text-[#1A5276] uppercase tracking-wide">
            {journey.context}
          </p>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-2 relative">
          {distressTriggered && (
            <div className="sticky top-0 z-10 mb-4 animate-in slide-in-from-top-4 duration-500">
              <div className="bg-red-600 text-white px-4 py-3 rounded-xl shadow-xl flex items-center justify-between border-2 border-red-400">
                <div className="flex items-center space-x-3">
                  <div className="bg-white/20 p-1.5 rounded-lg">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-black text-xs uppercase tracking-tighter">Deposits Locked</h4>
                    <p className="text-[10px] font-medium text-red-100">Responsible Gaming Protocol Activated</p>
                  </div>
                </div>
                <Lock className="w-4 h-4 text-white/50" />
              </div>
            </div>
          )}

          <div className="max-w-2xl mx-auto pb-12">
            {messages.map((m, i) => (
              <Message key={i} {...m} />
            ))}
            
            {showSummary && (
              <BehindTheScenes data={journey.summary} color={currentScenario.color} />
            )}

            {isLastStep && isEscalated && showSummary && <EscalationPanel />}
            
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Control Bar */}
        <div className="bg-white border-t border-gray-200 px-6 py-6 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
          <div className="max-w-2xl mx-auto">
            <button 
              onClick={handleNext}
              className={`w-full flex items-center justify-center space-x-2 py-4 rounded-2xl font-black uppercase tracking-widest transition-all duration-300 transform active:scale-[0.98] shadow-lg ${
                buttonText === 'Back to Scenarios' 
                  ? 'bg-gray-800 text-white hover:bg-black' 
                  : buttonText === 'Try Escalation Scenario' || buttonText === 'Try High-Distress Scenario'
                    ? 'bg-amber-500 text-white hover:bg-amber-600'
                    : 'bg-[#1A5276] text-white hover:bg-[#154360]'
              }`}
            >
              <span>{buttonText}</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderDashboard = () => (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col">
      {/* Top Bar */}
      <div className="bg-[#1A5276] text-white px-6 py-4 flex items-center justify-between shadow-lg z-10">
        <div className="flex items-center space-x-4">
          <button onClick={() => setView('selector')} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="font-bold text-sm tracking-tight">CX Team Lead Dashboard</h2>
            <div className="flex items-center space-x-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-[10px] font-medium text-blue-100 uppercase tracking-wider">Live System Monitoring</span>
            </div>
          </div>
        </div>
        <span className="bg-white/10 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-white/20">
          CX Team Lead
        </span>
      </div>

      <div className="bg-[#D6EAF8] border-b border-[#AED6F1] px-6 py-2.5 flex items-center space-x-2">
        <Clock className="w-4 h-4 text-[#1A5276]" />
        <p className="text-[11px] font-bold text-[#1A5276] uppercase tracking-wide">
          Evening Shift — March 30, 2026 — 14 AI-handled conversations active
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          
          {/* Section 1: Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Containment Rate", val: "68%", trend: "↑ 3% vs last week", color: "text-green-600", icon: <CheckCircle className="w-4 h-4"/> },
              { label: "Avg CSAT", val: "4.3 / 5.0", trend: "Target: 4.2", color: "text-blue-600", icon: <Bot className="w-4 h-4"/> },
              { label: "Escalation Rate", val: "14%", trend: "Stable", color: "text-amber-600", icon: <PhoneForwarded className="w-4 h-4"/> },
              { label: "Avg Resolution", val: "52 sec", trend: "↓ 12s vs human", color: "text-green-600", icon: <Clock className="w-4 h-4"/> },
            ].map((m, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{m.label}</span>
                  <div className={`${m.color} opacity-50`}>{m.icon}</div>
                </div>
                <h4 className="text-2xl font-black text-[#1C2833]">{m.val}</h4>
                <p className={`text-[10px] font-bold mt-1 ${m.color}`}>{m.trend}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Section 2: Live Conversations */}
            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase text-gray-400 tracking-[0.2em] px-1">Live Interactions</h3>
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      <th className="px-6 py-4">Player</th>
                      <th className="px-6 py-4">Topic</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {[
                      { name: "Carlos M.", tier: "REC", topic: "Withdrawal Status", status: "AI Handling", color: "bg-green-500", time: "0:47" },
                      { name: "Maria L.", tier: "NEW", topic: "Bonus Questions", status: "AI Handling", color: "bg-amber-500", time: "1:12" },
                      { name: "James K.", tier: "VIP", topic: "Compliance Block", status: "Escalated", color: "bg-red-500", time: "2:34" },
                      { name: "Sofia R.", tier: "REC", topic: "Password Reset", status: "AI Handling", color: "bg-green-500", time: "0:22" },
                      { name: "P. #7291", tier: "FLAG", topic: "RG Intervention", status: "Escalated", color: "bg-red-600 animate-pulse", time: "4:02" },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-bold text-gray-800">
                          {row.name} <span className="text-[9px] bg-gray-100 px-1.5 py-0.5 rounded ml-1 font-black text-gray-400">{row.tier}</span>
                        </td>
                        <td className="px-6 py-4 text-gray-500">{row.topic}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <span className={`w-2 h-2 rounded-full ${row.color}`}></span>
                            <span className={`font-bold ${row.status === 'Escalated' ? 'text-red-600' : 'text-blue-600'}`}>{row.status}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right text-gray-400 font-mono">{row.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Section 3: Escalation Feed */}
            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase text-gray-400 tracking-[0.2em] px-1">Escalation Feed</h3>
              <div className="space-y-4">
                <div className="bg-white p-5 rounded-3xl shadow-sm border border-red-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 px-3 py-1 bg-red-600 text-white text-[9px] font-black uppercase tracking-widest rounded-bl-xl">Priority High</div>
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-10 h-10 bg-red-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">James K. (VIP)</h4>
                      <p className="text-[11px] text-red-600 font-bold uppercase">Withdrawal €2,500 blocked (Compliance)</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-2xl border border-gray-100 mb-4">
                    VIP player inquired about pending withdrawal. AI explained compliance review is mandatory for amounts over €2,000. Player expressed frustration.
                  </p>
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <div className="flex items-center space-x-1 text-gray-400">
                      <Bot className="w-3 h-3"/>
                      <span>Assigned to: Agent Sofia</span>
                    </div>
                    <button className="text-blue-600 uppercase tracking-widest">Take Over Interaction →</button>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-3xl shadow-sm border border-red-200 relative overflow-hidden bg-red-50/30">
                  <div className="absolute top-0 right-0 px-3 py-1 bg-red-700 text-white text-[9px] font-black uppercase tracking-widest rounded-bl-xl animate-pulse">Critical</div>
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Shield className="w-5 h-5 text-red-700" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">Player #7291</h4>
                      <p className="text-[11px] text-red-700 font-black uppercase">RG Distress phrases detected</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed bg-white p-3 rounded-2xl border border-red-100 mb-4 shadow-sm">
                    4-hour session, €900 deposited in 45m post-losses. Player stated "I can't stop." Deposit lock activated. Helpline provided.
                  </p>
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <div className="flex items-center space-x-1 text-red-700">
                      <ShieldCheck className="w-3 h-3"/>
                      <span>Assigned to: RG Specialist Miguel</span>
                    </div>
                    <button className="text-red-700 uppercase tracking-widest flex items-center">
                      Join Call <ExternalLink className="w-3 h-3 ml-1"/>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Alert */}
          <div className="bg-amber-50 border border-amber-200 p-6 rounded-3xl flex items-center space-x-5">
            <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h4 className="font-black text-amber-900 text-sm uppercase tracking-wider mb-1">Trending Topic Alert</h4>
              <p className="text-xs text-amber-800 leading-relaxed">
                'Bonus confusion' queries spiked 40% since 3:00 PM — correlates with promotional email campaign sent at 2:45 PM. Consider reviewing bonus clarifier prompts for the current offer terms.
              </p>
            </div>
          </div>

        </div>
      </div>

      <div className="bg-white border-t border-gray-200 p-4 text-center">
         <button 
           onClick={() => setView('selector')}
           className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-[#1A5276] transition-colors"
         >
           ← Return to Scenarios
         </button>
      </div>
    </div>
  );

  // --- Main Render ---
  return (
    <div className="font-sans antialiased text-[#1C2833]">
      {view === 'selector' && renderSelector()}
      {view === 'chat' && renderChat()}
      {view === 'dashboard' && renderDashboard()}
    </div>
  );
};

export default BrainRocketPrototype;
