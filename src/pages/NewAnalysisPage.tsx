import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '../context/AnalysisContext';
import { BackButton } from '../components/BackButton';
import { VoiceIdeaRecorder } from '../components/VoiceIdeaRecorder';
import { SwotAnalysisCard } from '../components/SwotAnalysisCard';
import { generateSwotAnalysis } from '../services/swotService';
import { SwotAnalysisData } from '../types/swot';
import {
  Sparkles,
  AlertCircle,
  Loader2,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Zap,
  ShieldCheck,
  Compass,
  Mic,
  MicOff,
  Radio,
} from 'lucide-react';

const SAMPLE_IDEAS = [
  {
    name: 'HomePlate — Local Home Cooks App (Beginner Example)',
    title: 'HomePlate',
    industry: 'Marketplace & Platforms',
    target_audience: 'Busy families, students, and neighbors who want fresh home-cooked meals nearby',
    description:
      'Many talented home cooks love making fresh meals, while busy neighbors are tired of expensive fast food. HomePlate is a simple app that connects local home cooks with nearby customers who can browse daily menus, order safely, and pick up dinner just a few blocks away.',
    additional_info:
      'We would start in one neighborhood with 10 local cooks and take a small fee per meal ordered. Local food safety rules will be important to check first.',
  },
  {
    name: 'CarePath AI — Clinic Notes Helper',
    title: 'CarePath AI',
    industry: 'HealthTech',
    target_audience: 'Independent outpatient clinics and multi-specialty physician practices in the US',
    description:
      'Physicians spend 2–3 hours every evening completing electronic health record (EHR) documentation and battling prior-authorization insurance rejections. CarePath AI listens ambiently to doctor-patient conversations, generates ICD-10 compliant clinical notes into Epic/Cerner, and automatically pre-populates prior authorization forms with relevant clinical evidence.',
    additional_info:
      'We have letters of intent from 3 regional orthopedic clinics willing to pilot at $400/provider/month. HIPAA compliance is our primary technical requirement.',
  },
  {
    name: 'FleetPulse - Commercial EV Depot Battery Optimization',
    title: 'FleetPulse',
    industry: 'CleanTech & Logistics',
    target_audience: 'Commercial delivery van fleet operators with 20–200 electric vehicles',
    description:
      'Commercial logistics fleets are transitioning to electric vans, but face utility demand surge penalties and premature battery degradation from unoptimized rapid charging. FleetPulse integrates with depot chargers and vehicle telematics to dynamically schedule charging around off-peak utility tariffs while predicting battery cell degradation.',
    additional_info:
      'Competing against legacy telematics providers (Geotab, Samsara) who only track vehicle GPS without deep battery chemistry analytics.',
  },
  {
    name: 'DevSecGuard - Automated AI Code Dependency Auditor',
    title: 'DevSecGuard',
    industry: 'DevTools & CyberSecurity',
    target_audience: 'Engineering leads and VP of Engineering at mid-sized SaaS companies (50–500 developers)',
    description:
      'Modern engineering teams deploy hundreds of open-source packages and AI-generated code snippets daily, creating stealth supply-chain vulnerabilities and prompt-injection risks. DevSecGuard acts as an automated CI/CD bot that isolates malicious dependency drift and flags hallucinated package attacks before pull requests are merged.',
    additional_info:
      'Initial open-source CLI prototype reached 800 GitHub stars. Planning a $49/developer/month cloud SaaS tier.',
  },
];

const INDUSTRIES = [
  'Artificial Intelligence',
  'B2B SaaS',
  'FinTech',
  'HealthTech & BioTech',
  'CleanTech & Climate',
  'DevTools & Infrastructure',
  'CyberSecurity',
  'E-Commerce & RetailTech',
  'EdTech',
  'Marketplace & Platforms',
  'Supply Chain & Logistics',
  'Other',
];

export const NewAnalysisPage: React.FC = () => {
  const { createIdeaAndAnalyze, isAnalyzing, analysisProgressStep, error } = useAnalysis();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [industry, setIndustry] = useState('B2B SaaS');
  const [customIndustry, setCustomIndustry] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [description, setDescription] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isInlineDictating, setIsInlineDictating] = useState(false);
  const inlineRecognitionRef = useRef<any>(null);

  // SWOT Analysis State
  const [swotData, setSwotData] = useState<SwotAnalysisData | null>(null);
  const [isGeneratingSwot, setIsGeneratingSwot] = useState(false);
  const [swotError, setSwotError] = useState<string | null>(null);
  const [swotLens, setSwotLens] = useState<'balanced' | 'aggressive_growth' | 'bootstrapped' | 'defensive_moat'>('balanced');

  const handleGenerateSwot = async (overrideLens?: 'balanced' | 'aggressive_growth' | 'bootstrapped' | 'defensive_moat') => {
    if (!description.trim() || description.trim().length < 15) {
      setSwotError('Please write or dictate at least 15 characters in the description before generating a SWOT analysis.');
      return;
    }

    setSwotError(null);
    setIsGeneratingSwot(true);

    try {
      const chosenIndustry = industry === 'Other' && customIndustry.trim() ? customIndustry.trim() : industry;
      const targetLens = overrideLens || swotLens;

      const result = await generateSwotAnalysis({
        title: title.trim() || 'Emerging Startup Concept',
        description: description.trim(),
        industry: chosenIndustry,
        target_audience: targetAudience.trim() || 'Early Adopters & Target Buyers',
        additional_info: additionalInfo.trim() || undefined,
        lens: targetLens,
      });

      setSwotData(result);
    } catch (err: any) {
      console.error('[NewAnalysisPage] SWOT Error:', err);
      setSwotError(err.message || 'Could not generate SWOT analysis. Please try again.');
    } finally {
      setIsGeneratingSwot(false);
    }
  };

  // Clean up inline recognition on unmount
  useEffect(() => {
    return () => {
      if (inlineRecognitionRef.current) {
        try {
          inlineRecognitionRef.current.stop();
        } catch {}
      }
    };
  }, []);

  const handleApplySample = (sample: (typeof SAMPLE_IDEAS)[0]) => {
    setTitle(sample.title);
    setIndustry(sample.industry);
    setTargetAudience(sample.target_audience);
    setDescription(sample.description);
    setAdditionalInfo(sample.additional_info);
    setFormError(null);
  };

  const handleVoiceApplyAll = (data: {
    title: string;
    industry: string;
    customIndustry?: string;
    targetAudience: string;
    description: string;
    additionalInfo?: string;
  }) => {
    setTitle(data.title);
    if (INDUSTRIES.includes(data.industry)) {
      setIndustry(data.industry);
      setCustomIndustry('');
    } else {
      setIndustry('Other');
      setCustomIndustry(data.customIndustry || data.industry);
    }
    setTargetAudience(data.targetAudience);
    setDescription(data.description);
    if (data.additionalInfo) {
      setAdditionalInfo(data.additionalInfo);
    }
    setFormError(null);
  };

  const handleVoiceApplyDescription = (text: string) => {
    setDescription((prev) => (prev.trim() ? `${prev.trim()}\n\n${text.trim()}` : text.trim()));
    setFormError(null);
  };

  const toggleInlineDictation = () => {
    if (isInlineDictating) {
      if (inlineRecognitionRef.current) {
        try {
          inlineRecognitionRef.current.stop();
        } catch {}
      }
      setIsInlineDictating(false);
      return;
    }

    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      setFormError('Speech recognition is not supported in this browser. Please use the Voice Pitch Recorder component above.');
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            const transcript = event.results[i][0].transcript;
            setDescription((prev) => (prev.trim() ? `${prev.trim()} ${transcript.trim()}` : transcript.trim()));
          }
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('[Inline Dictation] error:', event?.error);
        setIsInlineDictating(false);
      };

      recognition.onend = () => {
        setIsInlineDictating(false);
      };

      recognition.start();
      inlineRecognitionRef.current = recognition;
      setIsInlineDictating(true);
    } catch (err: any) {
      setIsInlineDictating(false);
      setFormError('Could not start microphone dictation: ' + err.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setFormError('Please give your idea a short name so you can find it later (for example: "HomePlate").');
      return;
    }
    if (!description.trim() || description.trim().length < 20) {
      setFormError('Please write at least one short sentence (20+ characters) explaining what your idea does and who it helps.');
      return;
    }
    if (!targetAudience.trim()) {
      setFormError('Please tell us who would use or buy this (for example: "Busy parents" or "Small shop owners").');
      return;
    }

    setFormError(null);

    const chosenIndustry = industry === 'Other' && customIndustry.trim() ? customIndustry.trim() : industry;

    const result = await createIdeaAndAnalyze({
      title: title.trim(),
      industry: chosenIndustry,
      target_audience: targetAudience.trim(),
      description: description.trim(),
      additional_info: additionalInfo.trim() || undefined,
    });

    if (result.ideaId) {
      navigate(`/analysis/${result.ideaId}`);
    } else if (result.error) {
      setFormError(result.error);
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-10 transition-colors">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contextual Back Navigation */}
        <div className="mb-6">
          <BackButton to="/dashboard" label="Back to Dashboard" />
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800/80 text-indigo-700 dark:text-indigo-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Takes about 2 minutes · You can edit later</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-['Space_Grotesk',sans-serif]">
            Tell Us About Your Startup Idea
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-xl mx-auto leading-relaxed">
            Use simple, everyday words — no business terms needed. Our AI will check customer demand, market size, competitors, risks, and your best first steps.
          </p>
        </div>

        {/* Quick Sample Selector Buttons */}
        <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs mb-6 transition-colors">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>Not sure what to write? Try an example:</span>
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Click any example to auto-fill the form
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_IDEAS.map((s, idx) => (
              <button
                key={idx}
                type="button"
                id={`sample-idea-btn-${idx}`}
                onClick={() => handleApplySample(s)}
                className="min-h-[40px] text-xs font-medium bg-slate-50 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-700 dark:hover:text-indigo-300 hover:border-indigo-300 dark:hover:border-indigo-700 border border-slate-200 dark:border-slate-700 rounded-lg px-3.5 py-2 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>

        {/* Microphone-Based Voice Idea Recorder Component */}
        {!isAnalyzing && (
          <VoiceIdeaRecorder
            onApplyAll={handleVoiceApplyAll}
            onApplyDescriptionOnly={handleVoiceApplyDescription}
            currentDescription={description}
          />
        )}

        {/* Interactive Analyzing State Modal / Banner */}
        {isAnalyzing ? (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-indigo-200 dark:border-indigo-900/60 p-8 sm:p-12 text-center shadow-lg animate-in fade-in zoom-in-95 transition-colors">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-100 dark:border-indigo-800/80 flex items-center justify-center mx-auto mb-6">
              <Compass className="w-8 h-8 text-indigo-600 dark:text-indigo-400 animate-spin" />
            </div>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-['Space_Grotesk',sans-serif]">
              Checking Your Idea...
            </h2>

            <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mt-2 min-h-[20px]">
              {analysisProgressStep || 'Researching your market and customers...'}
            </p>

            {/* Progress bar */}
            <div className="w-full max-w-md mx-auto bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-6 overflow-hidden">
              <div className="bg-indigo-600 h-full rounded-full animate-pulse w-3/4 transition-all duration-500" />
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left max-w-lg mx-auto">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-lg border border-slate-100 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
                <p className="font-bold text-slate-800 dark:text-slate-200">1. Market Size</p>
                <p className="text-slate-500 dark:text-slate-400 mt-0.5">Estimating how many people may buy</p>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-lg border border-slate-100 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
                <p className="font-bold text-slate-800 dark:text-slate-200">2. Competitors</p>
                <p className="text-slate-500 dark:text-slate-400 mt-0.5">Finding similar options & gaps</p>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-lg border border-slate-100 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
                <p className="font-bold text-slate-800 dark:text-slate-200">3. First Steps</p>
                <p className="text-slate-500 dark:text-slate-400 mt-0.5">Planning your simplest launch</p>
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 mt-6">
              This usually takes 15–35 seconds. Please keep this page open.
            </p>
          </div>
        ) : (
          /* Analysis Input Form */
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-xs transition-colors">
            {(formError || error) && (
              <div className="mb-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 flex items-start gap-3 text-xs text-rose-700 dark:text-rose-300">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                <div className="flex-1">
                  <p className="font-bold">Validation Error</p>
                  <p className="mt-0.5">{formError || error}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 1. Idea Name */}
              <div>
                <label htmlFor="idea-input-title" className="block text-sm font-semibold text-slate-900 dark:text-white mb-1">
                  What do you want to call your idea? <span className="text-rose-600 dark:text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  id="idea-input-title"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Example: HomePlate (a local home-cooked meals app)"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm shadow-xs focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Doesn&apos;t need to be final — you can change this later.
                </p>
              </div>

              {/* 2. Category & Customers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="idea-select-industry" className="block text-sm font-semibold text-slate-900 dark:text-white mb-1">
                    What area is it in? <span className="text-rose-600 dark:text-rose-400">*</span>
                  </label>
                  <select
                    id="idea-select-industry"
                    value={industry}
                    onChange={e => setIndustry(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm shadow-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    {INDUSTRIES.map(ind => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Pick the closest match — it helps us find relevant competitors.
                  </p>
                </div>

                {industry === 'Other' && (
                  <div>
                    <label htmlFor="idea-input-custom-industry" className="block text-sm font-semibold text-slate-900 dark:text-white mb-1">
                      Tell us the area <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="idea-input-custom-industry"
                      value={customIndustry}
                      onChange={e => setCustomIndustry(e.target.value)}
                      placeholder="Example: Pet care, Local food, Tutoring"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm shadow-xs focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                )}

                <div className={industry === 'Other' ? 'sm:col-span-2' : ''}>
                  <label htmlFor="idea-input-audience" className="block text-sm font-semibold text-slate-900 dark:text-white mb-1">
                    Who are your customers? <span className="text-rose-600 dark:text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="idea-input-audience"
                    required
                    value={targetAudience}
                    onChange={e => setTargetAudience(e.target.value)}
                    placeholder="Example: Busy families and students in my city"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm shadow-xs focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Here&apos;s why we ask: knowing who you help makes market and pricing advice much more useful.
                  </p>
                </div>
              </div>

              {/* 3. Plain-English Description */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <label htmlFor="idea-input-description" className="block text-sm font-semibold text-slate-900 dark:text-white">
                      Explain your idea in simple words <span className="text-rose-600 dark:text-rose-400">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={toggleInlineDictation}
                      id="inline-mic-dictate-btn"
                      className={`inline-flex items-center gap-1 min-h-[32px] text-xs font-semibold px-2.5 py-1 rounded-md transition-all border cursor-pointer ${
                        isInlineDictating
                          ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                          : 'bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border-slate-200 dark:border-slate-700'
                      }`}
                      title={isInlineDictating ? 'Click to stop speaking' : 'Click to speak your idea instead of typing'}
                    >
                      {isInlineDictating ? (
                        <>
                          <Radio className="w-3.5 h-3.5 text-rose-500 animate-ping" />
                          <span>Listening...</span>
                        </>
                      ) : (
                        <>
                          <Mic className="w-3.5 h-3.5" />
                          <span>Speak instead of typing</span>
                        </>
                      )}
                    </button>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {description.length} characters (at least 20)
                  </span>
                </div>
                <textarea
                  id="idea-input-description"
                  rows={5}
                  required
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Example: An app that connects local home cooks with nearby customers who want fresh, affordable dinners without paying huge delivery fees."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm shadow-xs focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 leading-relaxed"
                />
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Tip: Mention what problem people face and how your idea makes life easier. Simple sentences work best.
                </p>

                {/* Instant SWOT Analysis Generator Callout */}
                <div className="mt-3 p-4 rounded-xl bg-linear-to-r from-indigo-50/80 via-purple-50/50 to-slate-50 dark:from-indigo-950/40 dark:via-purple-950/20 dark:to-slate-900 border border-indigo-200/80 dark:border-indigo-800/60 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-indigo-600 text-white shadow-xs">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                            Quick Strengths &amp; Risks Preview (Optional)
                          </h4>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300">
                          A fast 4-box checklist (SWOT) of what helps or could challenge your idea
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      id="generate-swot-btn"
                      disabled={isGeneratingSwot || description.trim().length < 15}
                      onClick={() => handleGenerateSwot()}
                      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all shadow-xs ${
                        isGeneratingSwot
                          ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-not-allowed'
                          : description.trim().length < 15
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed border border-slate-200 dark:border-slate-700'
                          : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white'
                      }`}
                    >
                      {isGeneratingSwot ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Analyzing Description...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{swotData ? 'Re-Generate SWOT' : 'Generate SWOT Analysis'}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Lens Selection Pills */}
                  <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-indigo-100/60 dark:border-indigo-900/40 text-[10px]">
                    <span className="font-semibold text-slate-500 dark:text-slate-400 mr-1">Lens:</span>
                    {[
                      { id: 'balanced', label: 'Balanced VC' },
                      { id: 'aggressive_growth', label: 'Hypergrowth' },
                      { id: 'bootstrapped', label: 'Bootstrapped' },
                      { id: 'defensive_moat', label: 'Defensive Moat' },
                    ].map((lens) => (
                      <button
                        key={lens.id}
                        type="button"
                        onClick={() => {
                          setSwotLens(lens.id as any);
                          if (swotData) handleGenerateSwot(lens.id as any);
                        }}
                        className={`px-2 py-0.5 rounded-md font-semibold transition-colors ${
                          swotLens === lens.id
                            ? 'bg-indigo-600 text-white shadow-2xs'
                            : 'bg-white/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {lens.label}
                      </button>
                    ))}
                    {description.trim().length < 15 && (
                      <span className="text-amber-600 dark:text-amber-400 ml-auto font-medium">
                        (Add {15 - description.trim().length} more characters to enable)
                      </span>
                    )}
                  </div>

                  {swotError && (
                    <div className="mt-3 p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/80 text-[11px] text-rose-700 dark:text-rose-300 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                        <span>{swotError}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleGenerateSwot()}
                        className="font-bold underline ml-2 hover:text-rose-900"
                      >
                        Retry
                      </button>
                    </div>
                  )}

                  {/* Loading State Animation */}
                  {isGeneratingSwot && (
                    <div className="mt-4 p-5 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900/60 text-center animate-in fade-in">
                      <Loader2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400 animate-spin mx-auto mb-2" />
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        Evaluating Concept with Gemini API...
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        Assessing internal strengths, structural weaknesses, external market tailwinds, and cross-quadrant TOWS strategies.
                      </p>
                    </div>
                  )}

                  {/* Rendered Interactive SWOT Card */}
                  {swotData && !isGeneratingSwot && (
                    <div className="mt-4">
                      <SwotAnalysisCard
                        data={swotData}
                        isLoading={isGeneratingSwot}
                        onRegenerate={handleGenerateSwot}
                        onUpdate={setSwotData}
                        standalone={true}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* 4. Optional Extra Details */}
              <div>
                <label htmlFor="idea-input-additional" className="block text-sm font-semibold text-slate-900 dark:text-white mb-1">
                  Extra details <span className="font-normal text-slate-500 dark:text-slate-400">(Optional)</span>
                </label>
                <textarea
                  id="idea-input-additional"
                  rows={3}
                  value={additionalInfo}
                  onChange={e => setAdditionalInfo(e.target.value)}
                  placeholder="Example: What price you might charge, competitors you know about, or people who already said they'd try it."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm shadow-xs focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 leading-relaxed"
                />
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Don&apos;t know the answer? Leave it blank — it&apos;s totally optional.
                </p>
              </div>

              {/* Privacy notice */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>
                  Your idea stays private inside your account. AI results are helpful guidance, not a guarantee of success.
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                id="idea-submit-analyze-btn"
                className="w-full min-h-[48px] flex items-center justify-center gap-2 vl-btn-primary text-white font-bold py-3.5 px-6 rounded-xl text-sm shadow-md cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Check My Idea</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
