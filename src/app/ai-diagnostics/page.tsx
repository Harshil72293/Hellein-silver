'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';

type Step = 'intro' | 'skin-type' | 'concerns' | 'goals' | 'analyzing' | 'results';

const skinTypes = ['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'];
const skinConcerns = [
  'Fine Lines & Wrinkles', 'Dark Spots', 'Acne & Breakouts',
  'Dryness & Dehydration', 'Dullness', 'Large Pores',
  'Redness & Sensitivity', 'Uneven Texture', 'Dark Circles',
];
const skinGoals = [
  'Anti-Aging', 'Brightening', 'Deep Hydration',
  'Pore Minimizing', 'Barrier Repair', 'Even Tone',
  'Firming & Lifting', 'Glow & Radiance', 'Acne Control',
];

interface AnalysisResult {
  skinProfile: string;
  overallScore: number;
  morningRoutine: Array<{ step: string; product: string; tip: string }>;
  nightRoutine: Array<{ step: string; product: string; tip: string }>;
  recommendations: string[];
}

export default function AIDiagnosticsPage() {
  const [step, setStep] = useState<Step>('intro');
  const [selectedSkinType, setSelectedSkinType] = useState('');
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const toggleSelection = (item: string, list: string[], setter: (v: string[]) => void) => {
    setter(list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
  };

  const runAnalysis = async () => {
    setStep('analyzing');

    try {
      const res = await fetch('/api/ai-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'diagnostics',
          skinType: selectedSkinType,
          concerns: selectedConcerns,
          goals: selectedGoals,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setResult(data);
      } else {
        setResult(generateFallbackResult());
      }
    } catch {
      setResult(generateFallbackResult());
    }

    setTimeout(() => setStep('results'), 3000);
  };

  const generateFallbackResult = (): AnalysisResult => ({
    skinProfile: `Your ${selectedSkinType.toLowerCase()} skin shows potential for significant improvement with targeted molecular treatments. Based on your concerns — ${selectedConcerns.slice(0, 2).join(' and ')} — we recommend a focused approach combining advanced actives with barrier-supporting ingredients.`,
    overallScore: 78,
    morningRoutine: [
      { step: '1. Cleanse', product: 'Platinum Cleansing Balm', tip: 'Massage for 60 seconds to activate microemulsion' },
      { step: '2. Tone', product: 'Chrome Essence Toner', tip: 'Pat into skin while still damp' },
      { step: '3. Treat', product: 'Silver Veil Serum', tip: 'Apply 2-3 drops, press gently into skin' },
      { step: '4. Moisturize', product: 'Lunar Glow Moisturizer', tip: 'Use upward strokes for lymphatic support' },
      { step: '5. Protect', product: 'Helix SPF Shield', tip: 'Apply generously, reapply every 2 hours' },
    ],
    nightRoutine: [
      { step: '1. Double Cleanse', product: 'Platinum Cleansing Balm', tip: 'First pass removes SPF, second cleanses skin' },
      { step: '2. Tone', product: 'Chrome Essence Toner', tip: 'Prepares skin for maximum absorption' },
      { step: '3. Eye Care', product: 'Molecular Eye Complex', tip: 'Use ring finger to gently pat around orbital bone' },
      { step: '4. Treatment', product: 'Quantum Retinal Elixir', tip: 'Start 2x weekly, build to nightly use' },
      { step: '5. Overnight', product: 'Neural Night Mask', tip: 'Apply as final step, let skin absorb overnight' },
    ],
    recommendations: [
      'Focus on barrier repair as a foundation for all other concerns',
      'Introduce retinal gradually to avoid irritation',
      'Ensure consistent SPF application for anti-aging results',
      'Consider adding the Neural Night Mask 2-3 times per week',
    ],
  });

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container-main">
        <AnimatePresence mode="wait">
          {/* Intro */}
          {step === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto text-center"
            >
              <FadeIn>
                <div className="w-16 h-16 rounded-full bg-sage/10 flex items-center justify-center mx-auto mb-6">
                  <div className="w-3 h-3 rounded-full bg-sage animate-pulse" />
                </div>
                <p className="text-label text-sage mb-4">AI Skin Intelligence</p>
                <h1 className="heading-page text-dark mb-6">
                  Discover Your
                  <br />
                  <span className="italic">Perfect Routine</span>
                </h1>
                <p className="text-body max-w-lg mx-auto mb-10">
                  Our AI analyzes your unique skin profile to create a personalized routine
                  engineered at the molecular level. Takes less than 2 minutes.
                </p>
                <GlassButton variant="primary" size="lg" onClick={() => setStep('skin-type')}>
                  Begin Analysis
                </GlassButton>
              </FadeIn>
            </motion.div>
          )}

          {/* Skin Type Selection */}
          {step === 'skin-type' && (
            <motion.div
              key="skin-type"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center mb-10">
                <p className="text-label text-sage mb-3">Step 1 of 3</p>
                <h2 className="heading-section text-dark">What&apos;s your skin type?</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                {skinTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedSkinType(type)}
                    className={`p-5 rounded-xl text-left transition-all duration-300 cursor-pointer ${
                      selectedSkinType === type
                        ? 'liquid-glass-strong border-sage/30 shadow-lg'
                        : 'liquid-glass hover:shadow-md'
                    }`}
                  >
                    <span className="font-medium text-dark">{type}</span>
                  </button>
                ))}
              </div>

              <div className="flex justify-between">
                <GlassButton variant="outline" size="md" onClick={() => setStep('intro')}>
                  Back
                </GlassButton>
                <GlassButton
                  variant="primary"
                  size="md"
                  onClick={() => setStep('concerns')}
                  disabled={!selectedSkinType}
                >
                  Continue
                </GlassButton>
              </div>
            </motion.div>
          )}

          {/* Concerns Selection */}
          {step === 'concerns' && (
            <motion.div
              key="concerns"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center mb-10">
                <p className="text-label text-sage mb-3">Step 2 of 3</p>
                <h2 className="heading-section text-dark">Select your concerns</h2>
                <p className="text-sm text-dark/40 mt-2">Choose all that apply</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
                {skinConcerns.map((concern) => (
                  <button
                    key={concern}
                    onClick={() => toggleSelection(concern, selectedConcerns, setSelectedConcerns)}
                    className={`p-4 rounded-xl text-left transition-all duration-300 cursor-pointer text-sm ${
                      selectedConcerns.includes(concern)
                        ? 'liquid-glass-strong border-sage/30'
                        : 'liquid-glass hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full border-2 transition-colors ${
                        selectedConcerns.includes(concern) ? 'bg-sage border-sage' : 'border-dark/20'
                      }`} />
                      <span className="text-dark">{concern}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-between">
                <GlassButton variant="outline" size="md" onClick={() => setStep('skin-type')}>
                  Back
                </GlassButton>
                <GlassButton
                  variant="primary"
                  size="md"
                  onClick={() => setStep('goals')}
                  disabled={selectedConcerns.length === 0}
                >
                  Continue
                </GlassButton>
              </div>
            </motion.div>
          )}

          {/* Goals Selection */}
          {step === 'goals' && (
            <motion.div
              key="goals"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center mb-10">
                <p className="text-label text-sage mb-3">Step 3 of 3</p>
                <h2 className="heading-section text-dark">What are your goals?</h2>
                <p className="text-sm text-dark/40 mt-2">Choose your top priorities</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
                {skinGoals.map((goal) => (
                  <button
                    key={goal}
                    onClick={() => toggleSelection(goal, selectedGoals, setSelectedGoals)}
                    className={`p-4 rounded-xl text-left transition-all duration-300 cursor-pointer text-sm ${
                      selectedGoals.includes(goal)
                        ? 'liquid-glass-strong border-sage/30'
                        : 'liquid-glass hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full border-2 transition-colors ${
                        selectedGoals.includes(goal) ? 'bg-sage border-sage' : 'border-dark/20'
                      }`} />
                      <span className="text-dark">{goal}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-between">
                <GlassButton variant="outline" size="md" onClick={() => setStep('concerns')}>
                  Back
                </GlassButton>
                <GlassButton
                  variant="primary"
                  size="md"
                  onClick={runAnalysis}
                  disabled={selectedGoals.length === 0}
                >
                  Analyze My Skin
                </GlassButton>
              </div>
            </motion.div>
          )}

          {/* Analyzing */}
          {step === 'analyzing' && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-md mx-auto text-center py-20"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="w-20 h-20 rounded-full border-2 border-sage/20 border-t-sage mx-auto mb-8"
              />
              <h2 className="heading-section text-dark mb-4">Analyzing Your Skin</h2>
              <p className="text-body">Our AI is processing your profile and generating personalized recommendations...</p>
            </motion.div>
          )}

          {/* Results */}
          {step === 'results' && result && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="text-center mb-12">
                <p className="text-label text-sage mb-4">Analysis Complete</p>
                <h1 className="heading-page text-dark mb-4">
                  Your Personalized
                  <br />
                  <span className="italic">Skin Report</span>
                </h1>
              </div>

              {/* Overall Score */}
              <GlassCard variant="strong" className="p-8 max-w-2xl mx-auto mb-10">
                <div className="flex items-center gap-8">
                  <div className="relative w-24 h-24 shrink-0">
                    <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(125,139,122,0.1)" strokeWidth="6" />
                      <motion.circle
                        cx="50" cy="50" r="42" fill="none" stroke="rgba(125,139,122,0.6)" strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 42}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - result.overallScore / 100) }}
                        transition={{ duration: 2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-serif text-dark">{result.overallScore}</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium text-dark mb-2">Skin Health Score</h3>
                    <p className="text-sm text-dark/50 leading-relaxed">{result.skinProfile}</p>
                  </div>
                </div>
              </GlassCard>

              {/* Routines */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
                {/* Morning */}
                <GlassCard className="p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <span className="text-xl">☀️</span>
                    <h3 className="heading-card text-dark">Morning Routine</h3>
                  </div>
                  <div className="space-y-4">
                    {result.morningRoutine.map((item, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-sage/10 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-[10px] font-medium text-sage">{i + 1}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-dark">{item.product}</p>
                          <p className="text-xs text-dark/40 mt-0.5">{item.tip}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>

                {/* Night */}
                <GlassCard className="p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <span className="text-xl">🌙</span>
                    <h3 className="heading-card text-dark">Night Routine</h3>
                  </div>
                  <div className="space-y-4">
                    {result.nightRoutine.map((item, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-sage/10 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-[10px] font-medium text-sage">{i + 1}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-dark">{item.product}</p>
                          <p className="text-xs text-dark/40 mt-0.5">{item.tip}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>

              {/* Recommendations */}
              <GlassCard className="p-8 max-w-2xl mx-auto mb-10">
                <h3 className="heading-card text-dark mb-4">Key Recommendations</h3>
                <div className="space-y-3">
                  {result.recommendations.map((rec, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-sage/10 flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-sm text-dark/60 leading-relaxed">{rec}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <div className="text-center">
                <div className="flex flex-wrap gap-4 justify-center">
                  <GlassButton variant="primary" size="lg" href="/shop">
                    Shop Recommended Products
                  </GlassButton>
                  <GlassButton variant="outline" size="lg" onClick={() => {
                    setStep('intro');
                    setSelectedSkinType('');
                    setSelectedConcerns([]);
                    setSelectedGoals([]);
                    setResult(null);
                  }}>
                    Retake Analysis
                  </GlassButton>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
