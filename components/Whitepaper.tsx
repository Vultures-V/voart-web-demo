import React, { useState } from 'react';
import { ScrollText, ExternalLink, ChevronRight, Flame, Leaf, Box, Sparkles } from 'lucide-react';

export const Whitepaper: React.FC = () => {
  const [activeSection, setActiveSection] = useState('abstract');

  const sections = [
    { id: 'abstract', title: 'Abstract' },
    { id: 'intro', title: 'Introduction' },
    { id: 'mythology', title: 'Mythology' },
    { id: 'origami', title: 'Origami Legacy' },
    { id: 'name', title: 'Collection Name' },
    { id: 'rarity-system', title: 'Rarity System' },
    { id: 'rarity-2', title: 'Rarity 2.0' },
    { id: 'pillars', title: 'Four Pillars' },
    { id: 'classes', title: 'Class Structure' },
    { id: 'journey', title: 'Visual Journey' },
    { id: 'responsibility', title: 'Responsibility' },
    { id: 'platform', title: 'Platform' },
    { id: 'conclusion', title: 'Conclusion' },
  ];

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      
      {/* Header */}
      <div className="text-center mb-10 space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-slate-900 rounded-full border border-slate-800 shadow-xl mb-4">
             <ScrollText className="w-8 h-8 text-gold-500" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-yellow-200 to-gold-600 tracking-tight">
          VOart Rarity 2.0
        </h1>
        <p className="text-xl text-slate-400 italic font-serif">"Every Fold Carries a Soul"</p>
        <div className="flex items-center justify-center gap-2 text-xs text-slate-500 uppercase tracking-widest mt-2">
            <span>© 2025 Vultures-V</span>
            <span>•</span>
            <span>All Rights Reserved</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
            <div className="sticky top-24 bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-xl p-2 shadow-lg overflow-hidden">
                <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 custom-scrollbar">
                    {sections.map(section => (
                    <button
                        key={section.id}
                        onClick={() => setActiveSection(section.id)}
                        className={`flex items-center justify-between w-full px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                        activeSection === section.id
                            ? 'bg-gold-500 text-slate-950 shadow-lg shadow-gold-500/20'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-gold-400'
                        }`}
                    >
                        {section.title}
                        {activeSection === section.id && <ChevronRight className="w-4 h-4 hidden lg:block" />}
                    </button>
                    ))}
                </nav>
            </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 shadow-2xl min-h-[600px] relative overflow-hidden">
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
                
                {activeSection === 'abstract' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-3xl font-bold text-gold-400 border-b border-slate-800 pb-4">1. Abstract</h2>
                    <p className="text-slate-300 leading-relaxed text-lg">
                        VOart (<strong className="text-white">Vultures Origami Art</strong>) is a collection of <strong className="text-white">117 unique digital artworks</strong> that blend 1,000-year-old Japanese origami tradition with Web3 technology.
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                        This system is based on <strong className="text-gold-400">conscious creation</strong>, not random traits. Rarity emerges from the <strong className="text-white">physical, conceptual, and design complexity</strong> of the folding technique.
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                        Each NFT is a vulture figure — mathematical precision in folding, spiritual energy in aura, emotional resonance in color, tactile depth in paper.
                    </p>

                    <div className="bg-gold-500/10 border-l-4 border-gold-500 p-6 rounded-r-xl my-8">
                        <div className="flex items-start gap-3">
                            <Leaf className="w-6 h-6 text-gold-400 flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="text-gold-400 font-bold mb-2">From Fold to Flight: A Visible and Spiritual Transformation</h4>
                                <p className="text-slate-300 italic">
                                    This collection is not just paper folding — it is <strong className="text-white">a soul journey</strong>.<br/>
                                    Each NFT, from the simplest to the most complex technique,<br/>
                                    → <strong className="text-white">visually</strong> and<br/>
                                    → <strong className="text-white">spiritually</strong>,<br/>
                                    carries a transformation.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                )}

                {activeSection === 'intro' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-3xl font-bold text-gold-400 border-b border-slate-800 pb-4">2. Introduction</h2>
                    <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 italic text-slate-400 text-center">
                        “Every fold carries a soul. Every soul is shaped with mastery.”<br/>— <strong className="text-gold-500">VOart Manifesto</strong>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                        Traditional NFT systems define rarity by frequency: “How many times does it exist?”<br/>
                        This approach ignores <strong className="text-white">artist intent, technical difficulty, and philosophical depth</strong>.
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                        <strong className="text-gold-400">VOart Rarity 2.0</strong> fills this gap:
                    </p>
                    <blockquote className="border-l-4 border-slate-600 pl-4 text-xl text-slate-200 font-serif italic my-6">
                        “Rarity is not random — it is the product of conscious creation.”
                    </blockquote>
                    <p className="text-slate-300 leading-relaxed">
                        Each vulture symbolizes <strong className="text-white">rebirth, patience, and the freedom to see from above</strong>.<br/>
                        Shaped by mathematical precision, digital creativity, and spiritual energy.
                    </p>
                </div>
                )}

                {activeSection === 'mythology' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-3xl font-bold text-gold-400 border-b border-slate-800 pb-4">3. Vulture Mythology</h2>
                    <p className="text-slate-300 leading-relaxed">
                        Every NFT is rendered in <strong className="text-white">vulture form</strong> — because the vulture:
                    </p>
                    <ul className="space-y-3 ml-4">
                        <li className="flex gap-3 items-start text-slate-300">
                            <span className="text-gold-500 mt-1">✦</span>
                            <span>In <strong className="text-white">Egyptian mythology</strong>: Symbol of wisdom, protection, and royalty.</span>
                        </li>
                        <li className="flex gap-3 items-start text-slate-300">
                            <span className="text-gold-500 mt-1">✦</span>
                            <span>In <strong className="text-white">nature</strong>: Consumes decay and leaves purity — a <strong>herald of transformation</strong>.</span>
                        </li>
                        <li className="flex gap-3 items-start text-slate-300">
                            <span className="text-gold-500 mt-1">✦</span>
                            <span>From the <strong className="text-white">sky’s gaze</strong>: Sees beyond reality.</span>
                        </li>
                    </ul>
                    <p className="text-slate-300 leading-relaxed mt-4">
                        <strong className="text-white">The vulture is not destruction — it is purification.</strong><br/>
                        In VOart, every vulture reflects the soul of its fold.
                    </p>
                    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 text-center text-gold-300 font-medium">
                        Every fold is an intention. Every aura is energy. Every color tells a story.
                    </div>
                </div>
                )}

                {activeSection === 'origami' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-3xl font-bold text-gold-400 border-b border-slate-800 pb-4">4. Origami Legacy</h2>
                    <p className="text-slate-300 leading-relaxed">
                        Origami, evolving since the <strong className="text-white">Heian period (794–1185)</strong>, is the art of creating complex forms from a single sheet of paper — <strong className="text-gold-400">without cutting or gluing</strong>.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
                        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                            <h4 className="text-white font-bold mb-2">NASA</h4>
                            <p className="text-sm text-slate-400">Uses the Miura-Ori fold to deploy solar panels in space.</p>
                        </div>
                        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                            <h4 className="text-white font-bold mb-2">MIT</h4>
                            <p className="text-sm text-slate-400">Develops Nanoscale Origami to fold DNA structures.</p>
                        </div>
                        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                            <h4 className="text-white font-bold mb-2">Robert Lang</h4>
                            <p className="text-sm text-slate-400">Creates lifelike insects using computational origami.</p>
                        </div>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                        This discipline is the <strong className="text-white">universal language of foldability</strong> — and in VOart, it is expressed through <strong className="text-gold-400">117 unique folding techniques</strong>.
                    </p>
                </div>
                )}

                {activeSection === 'name' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-3xl font-bold text-gold-400 border-b border-slate-800 pb-4">5. Collection Name</h2>
                    <div className="text-center text-2xl font-light text-white mb-8">
                        <span className="text-gold-500 font-bold">VOart</span> = Vultures Origami Art
                    </div>

                    <h3 className="text-xl font-semibold text-white mb-3">5.1 Vulture Symbolism</h3>
                    <ul className="space-y-2 mb-6">
                        <li className="flex gap-3 text-slate-300"><span className="text-gold-500">●</span> <span><strong className="text-white">Transformation & Purification</strong>: The old dies, the new is born.</span></li>
                        <li className="flex gap-3 text-slate-300"><span className="text-gold-500">●</span> <span><strong className="text-white">Rebirth</strong>: Part of the life cycle after death.</span></li>
                        <li className="flex gap-3 text-slate-300"><span className="text-gold-500">●</span> <span><strong className="text-white">High Perspective</strong>: A wise gaze from the sky.</span></li>
                    </ul>

                    <h3 className="text-xl font-semibold text-white mb-3">5.2 “V” Prefix Philosophy</h3>
                    <p className="text-slate-300 mb-4">Every NFT ID begins with <strong className="text-gold-400">“V”</strong> (e.g., <code className="bg-slate-950 px-1 py-0.5 rounded text-gold-300 font-mono text-sm">Vwhite1</code>, <code className="bg-slate-950 px-1 py-0.5 rounded text-gold-300 font-mono text-sm">Vpurple4</code>):</p>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                        {['Vulture', 'Vision', 'Vitality', 'Victory', 'Value'].map(word => (
                            <div key={word} className="bg-slate-800 text-center py-2 rounded border border-slate-700 text-slate-300 text-sm">
                                <strong className="text-gold-400">V</strong>{word.slice(1)}
                            </div>
                        ))}
                    </div>
                </div>
                )}

                {activeSection === 'rarity-system' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-3xl font-bold text-gold-400 border-b border-slate-800 pb-4">6. Rarity System</h2>
                    <p className="text-slate-300 leading-relaxed">
                        The collection is built on <strong className="text-white">117 original origami folding techniques</strong>. Each technique:
                    </p>
                    <ul className="space-y-2 ml-4 text-slate-300 list-disc">
                        <li><strong className="text-white">Validated by peer-reviewed literature</strong> (Lang, Kasahara, JOAS)</li>
                        <li><strong className="text-white">No variations</strong> — each is unique</li>
                        <li>Ordered from <strong className="text-gold-400">Valley Fold (simplest)</strong> → <strong className="text-gold-400">Transcendent Synthesis (most complex)</strong></li>
                    </ul>
                    <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 mt-6">
                        <p className="text-slate-400 text-center italic">
                            In traditional NFTs, rarity is random traits or artificial scarcity.<br/>
                            In VOart, rarity is rooted in the <strong className="text-gold-400 not-italic">objective difficulty of the fold</strong>.
                        </p>
                    </div>
                </div>
                )}

                {activeSection === 'rarity-2' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-3xl font-bold text-gold-400 border-b border-slate-800 pb-4">7. Rarity 2.0 System</h2>

                    <h3 className="text-xl font-semibold text-white mt-6 mb-3">7.1 Objective Difficulty Scoring (TDC)</h3>
                    <p className="text-slate-300 mb-4">Each folding technique is evaluated across <strong className="text-white">three dimensions</strong>:</p>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-950 text-gold-400 border-b border-slate-700">
                                    <th className="p-3">Dimension</th>
                                    <th className="p-3">Weight</th>
                                    <th className="p-3">Description</th>
                                </tr>
                            </thead>
                            <tbody className="text-slate-300 text-sm">
                                <tr className="border-b border-slate-800">
                                    <td className="p-3 font-medium text-white">Physical Execution</td>
                                    <td className="p-3">40%</td>
                                    <td className="p-3">Motor skill required for hand-folding</td>
                                </tr>
                                <tr className="border-b border-slate-800">
                                    <td className="p-3 font-medium text-white">Conceptual Depth</td>
                                    <td className="p-3">30%</td>
                                    <td className="p-3">Mathematical/theoretical understanding</td>
                                </tr>
                                <tr className="border-b border-slate-800">
                                    <td className="p-3 font-medium text-white">Design Complexity</td>
                                    <td className="p-3">30%</td>
                                    <td className="p-3">Systemic depth of the technique</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    
                    <div className="mt-4 p-4 bg-slate-800 rounded-lg border border-slate-700">
                        <p className="text-slate-300 font-mono text-sm">
                            <strong className="text-gold-400">Final Score</strong> = (Physical × 0.4) + (Conceptual × 0.3) + (Design × 0.3)
                        </p>
                    </div>

                    <h3 className="text-xl font-semibold text-white mt-8 mb-3">7.2 Weighted Rarity Formula</h3>
                    <pre className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-slate-300 overflow-x-auto font-mono text-sm">
                        Rarity Score = (TDC × 0.45) + (AS × 0.25) + (PP × 0.20) + (CV × 0.10)
                    </pre>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-4 text-sm text-slate-400">
                        <li>• <strong className="text-white">Lower score = rarer</strong></li>
                        <li>• <strong>TDC</strong> (Folding Technique): 1–10</li>
                        <li>• <strong>AS</strong> (Aura): 1–10</li>
                        <li>• <strong>PP</strong> (Paper): 1–10</li>
                        <li>• <strong>CV</strong> (Color): 1–10</li>
                    </ul>
                </div>
                )}

                {activeSection === 'pillars' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-3xl font-bold text-gold-400 border-b border-slate-800 pb-4">8. The Four Pillars</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-950 text-gold-400 border-b border-slate-700">
                                    <th className="p-3">Pillar</th>
                                    <th className="p-3">Weight</th>
                                    <th className="p-3">Description</th>
                                    <th className="p-3">Example Range</th>
                                </tr>
                            </thead>
                            <tbody className="text-slate-300 text-sm">
                                <tr className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                                    <td className="p-3 font-bold text-white">Folding Technique</td>
                                    <td className="p-3 font-bold text-gold-400">45%</td>
                                    <td className="p-3">The heart of rarity</td>
                                    <td className="p-3"><span className="text-white">Tessellation Fold</span> (100+ hrs) → <span className="text-slate-400">Valley Fold</span></td>
                                </tr>
                                <tr className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                                    <td className="p-3 font-bold text-white">Aura</td>
                                    <td className="p-3 font-bold text-gold-400">25%</td>
                                    <td className="p-3">Spiritual frequency</td>
                                    <td className="p-3"><span className="text-white">Annihilator</span> (transformation) → <span className="text-slate-400">Serenity</span></td>
                                </tr>
                                <tr className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                                    <td className="p-3 font-bold text-white">Paper</td>
                                    <td className="p-3 font-bold text-gold-400">20%</td>
                                    <td className="p-3">Body of the soul</td>
                                    <td className="p-3"><span className="text-white">Singularity Veil</span> (light+dark) → <span className="text-slate-400">Sand-Infused</span></td>
                                </tr>
                                <tr className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                                    <td className="p-3 font-bold text-white">Color</td>
                                    <td className="p-3 font-bold text-gold-400">10%</td>
                                    <td className="p-3">Emotional vibration</td>
                                    <td className="p-3"><span className="text-white">Snow White</span> (purity) → <span className="text-slate-400">Dry Sage</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                )}

                {activeSection === 'classes' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-3xl font-bold text-gold-400 border-b border-slate-800 pb-4">9. Class Structure</h2>
                    <p className="text-slate-400 mb-4">A Mastery Pyramid containing 117 Unique NFTs.</p>
                    
                    <div className="overflow-x-auto rounded-lg border border-slate-700">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-950 text-slate-200">
                                <tr>
                                    <th className="p-3 font-bold">Class</th>
                                    <th className="p-3 font-bold">Sub-Class</th>
                                    <th className="p-3 font-bold">Count</th>
                                    <th className="p-3 font-bold">Rarity Range</th>
                                    <th className="p-3 font-bold">Theme</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800 bg-slate-900">
                                <tr className="bg-purple-900/20">
                                    <td className="p-3 text-purple-300 font-bold">Mystic</td>
                                    <td className="p-3 text-slate-300">Nebketh</td>
                                    <td className="p-3 text-slate-300">5</td>
                                    <td className="p-3 text-gold-400 font-mono">1.00% – 4.99%</td>
                                    <td className="p-3 text-slate-400">Universe synthesis</td>
                                </tr>
                                <tr className="bg-yellow-900/20">
                                    <td className="p-3 text-yellow-400 font-bold">Legendary</td>
                                    <td className="p-3 text-slate-300">Ma’at (4) / Isfet (4)</td>
                                    <td className="p-3 text-slate-300">8</td>
                                    <td className="p-3 text-gold-400 font-mono">5.00% – 9.99%</td>
                                    <td className="p-3 text-slate-400">Cosmic balance</td>
                                </tr>
                                <tr>
                                    <td className="p-3 text-red-400 font-bold">Epic</td>
                                    <td className="p-3 text-slate-300">Sovereign / Masterwork / Essence</td>
                                    <td className="p-3 text-slate-300">16</td>
                                    <td className="p-3 text-gold-400 font-mono">10.00% – 19.99%</td>
                                    <td className="p-3 text-slate-400">Artistic mastery</td>
                                </tr>
                                <tr>
                                    <td className="p-3 text-orange-400 font-bold">Rare</td>
                                    <td className="p-3 text-slate-300">Apex / Visionary / Pioneer</td>
                                    <td className="p-3 text-slate-300">16</td>
                                    <td className="p-3 text-gold-400 font-mono">20.00% – 33.99%</td>
                                    <td className="p-3 text-slate-400">Nature + light</td>
                                </tr>
                                <tr>
                                    <td className="p-3 text-cyan-400 font-bold">Uncommon</td>
                                    <td className="p-3 text-slate-300">Ascendant / Awakened / Emergent</td>
                                    <td className="p-3 text-slate-300">16</td>
                                    <td className="p-3 text-gold-400 font-mono">34.00% – 49.99%</td>
                                    <td className="p-3 text-slate-400">Texture and color</td>
                                </tr>
                                <tr>
                                    <td className="p-3 text-slate-400 font-bold">Common</td>
                                    <td className="p-3 text-slate-300">Elite / Refined / Standard</td>
                                    <td className="p-3 text-slate-300">56</td>
                                    <td className="p-3 text-gold-400 font-mono">50.00% – 100%</td>
                                    <td className="p-3 text-slate-400">Core heritage</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                )}

                {activeSection === 'journey' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-3xl font-bold text-gold-400 border-b border-slate-800 pb-4">10. Visual Journey</h2>
                    
                    <div className="space-y-6">
                        <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-700">
                            <h3 className="text-xl font-bold text-slate-200 mb-2 flex items-center gap-2">
                                <span className="text-slate-500">01.</span> Seedling: Vdesert4
                            </h3>
                            <p className="text-slate-400 text-sm mb-3 uppercase tracking-wider font-bold">Valley Fold (Common / Standard)</p>
                            <p className="text-slate-300 leading-relaxed">
                                The first vulture to catch your eye — calm, earthy tones, clean lines.<br/>
                                One fold. A single inward crease. Simple yet sacred.
                            </p>
                            <div className="mt-3 pl-4 border-l-2 border-slate-600 text-slate-400 italic text-sm">
                                “To fly, you must first touch the ground.” — The Origin of Origami
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-900/30 to-slate-900 p-6 rounded-xl border border-purple-500/30">
                            <h3 className="text-xl font-bold text-purple-300 mb-2 flex items-center gap-2">
                                <span className="text-purple-600">117.</span> Galaxy: Mystic Nebketh
                            </h3>
                            <p className="text-slate-400 text-sm mb-3 uppercase tracking-wider font-bold">Transcendent Folding Synthesis</p>
                            <p className="text-slate-300 leading-relaxed">
                                A vulture you cannot look away from — cosmic feathers, symbol of existence.<br/>
                                Paper is no longer paper — transformation complete, part of the universe.
                            </p>
                            <div className="mt-3 pl-4 border-l-2 border-purple-500 text-purple-300 italic text-sm">
                                “Not to fly — but to touch the cosmos.”
                            </div>
                        </div>

                        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800">
                            <h3 className="text-lg font-bold text-gold-400 mb-4 flex items-center gap-2">
                                <Flame className="w-5 h-5" /> Fire Journey: Transformation
                            </h3>
                            <ul className="space-y-3">
                                <li className="flex gap-3 text-slate-300 text-sm">
                                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500 mt-2"></span>
                                    <span><strong>Common → Uncommon:</strong> Folds grow complex, colors become fluid and dominant.</span>
                                </li>
                                <li className="flex gap-3 text-slate-300 text-sm">
                                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2"></span>
                                    <span><strong>Rare:</strong> Geometry turns mathematical, colors harden — aggressive gaze.</span>
                                </li>
                                <li className="flex gap-3 text-slate-300 text-sm">
                                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2"></span>
                                    <span><strong>Epic:</strong> Feathers become sculptural, eyes portrait-deep, metallic forms.</span>
                                </li>
                                <li className="flex gap-3 text-slate-300 text-sm">
                                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2"></span>
                                    <span><strong>Legendary:</strong> Gold, gemstones, sapphire/emerald eyes — god of myth.</span>
                                </li>
                                <li className="flex gap-3 text-slate-300 text-sm">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2"></span>
                                    <span><strong>Mystic:</strong> Paper becomes space, eyes become light — feast for the soul.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                )}

                {activeSection === 'responsibility' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-3xl font-bold text-gold-400 border-b border-slate-800 pb-4">11. Cultural Responsibility</h2>
                    <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                        <ul className="space-y-4">
                            <li className="flex gap-3 text-slate-300">
                                <Box className="w-6 h-6 text-gold-500 flex-shrink-0" />
                                <span>All technique names are <strong className="text-white">faithful to Japanese origami tradition</strong>.</span>
                            </li>
                            <li className="flex gap-3 text-slate-300">
                                <Box className="w-6 h-6 text-gold-500 flex-shrink-0" />
                                <span>Contributions from masters like <strong className="text-white">Satoshi Kamiya, Eric Joisel, Robert Lang</strong> are explicitly acknowledged.</span>
                            </li>
                            <li className="flex gap-3 text-slate-300">
                                <Box className="w-6 h-6 text-gold-500 flex-shrink-0" />
                                <span>Standards from <strong className="text-white">JOAS</strong> and <strong className="text-white">OrigamiUSA</strong> are upheld.</span>
                            </li>
                        </ul>
                        <p className="mt-6 text-center text-slate-400 italic border-t border-slate-700 pt-4">
                            This collection is the digital-age archive of origami art.
                        </p>
                    </div>
                </div>
                )}

                {activeSection === 'platform' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-3xl font-bold text-gold-400 border-b border-slate-800 pb-4">12. Platform Compatibility</h2>
                    <p className="text-slate-300">Metadata Structure Example:</p>
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 overflow-x-auto">
<pre className="text-xs md:text-sm font-mono text-green-400">{`{
  "name": "VOart #050 – Vwhite1",
  "description": "Common Elite #1/9 — Rarity Score: 50.00",
  "attributes": [
    { "trait_type": "Folding Technique", "value": "Tessellation Fold" },
    { "trait_type": "Aura", "value": "Annihilator" },
    { "trait_type": "Color", "value": "Snow White" },
    { "trait_type": "Paper", "value": "Misty Glass Paper" },
    { "trait_type": "Class", "value": "Common" },
    { "trait_type": "Sub-Class", "value": "Elite" }
  ]
}`}</pre>
                    </div>
                    <p className="text-slate-300 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-gold-400" />
                        Fully compatible with <strong className="text-white">OpenSea, Magic Eden, Blur</strong>.
                    </p>
                </div>
                )}

                {activeSection === 'conclusion' && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-3xl font-bold text-gold-400 border-b border-slate-800 pb-4">13. Conclusion</h2>
                    
                    <div className="bg-gradient-to-br from-gold-500/10 to-transparent p-8 rounded-2xl border border-gold-500/30 text-center my-8">
                        <p className="text-xl md:text-2xl text-slate-200 italic font-serif leading-relaxed">
                            “Origami Vulture purifies rarity from randomness.<br/>
                            Here, the rare is not a hidden trait —<br/>
                            it is the touch of <strong className="text-gold-400">human hand, mind, and soul</strong> on paper.”
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                        <div className="p-4 bg-slate-800 rounded-lg">
                            <span className="block text-gold-400 font-bold mb-1">Tribute</span>
                            <span className="text-sm text-slate-400">To the artists</span>
                        </div>
                        <div className="p-4 bg-slate-800 rounded-lg">
                            <span className="block text-gold-400 font-bold mb-1">Wisdom Journey</span>
                            <span className="text-sm text-slate-400">For collectors</span>
                        </div>
                        <div className="p-4 bg-slate-800 rounded-lg">
                            <span className="block text-gold-400 font-bold mb-1">Transparency</span>
                            <span className="text-sm text-slate-400">Contract with community</span>
                        </div>
                    </div>
                </div>
                )}
            </div>
            
            {/* Footer for Whitepaper */}
            <div className="mt-8 text-center text-sm text-slate-600 space-y-2">
                <p>Prepared by: <strong className="text-slate-400">VulturesV</strong></p>
                <div className="flex justify-center gap-4">
                    <a href="https://x.com/VVOART" target="_blank" rel="noreferrer" className="hover:text-gold-400 transition-colors flex items-center gap-1"><ExternalLink className="w-3 h-3"/> X / Twitter</a>
                    <a href="https://t.me/VulturesV" target="_blank" rel="noreferrer" className="hover:text-gold-400 transition-colors flex items-center gap-1"><ExternalLink className="w-3 h-3"/> Telegram</a>
                    <a href="https://github.com/Vultures-V" target="_blank" rel="noreferrer" className="hover:text-gold-400 transition-colors flex items-center gap-1"><ExternalLink className="w-3 h-3"/> GitHub</a>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};