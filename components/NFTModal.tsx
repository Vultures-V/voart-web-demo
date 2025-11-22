
import React, { useState } from 'react';
import { NFTData, RarityClass } from '../types';
import { X, Bot, Wand2 } from 'lucide-react';
import { Button } from './Button';
import { generateLore } from '../services/geminiService';
import { resolveIpfsUrl } from '../utils';

interface NFTModalProps {
  nft: NFTData | null;
  onClose: () => void;
}

export const NFTModal: React.FC<NFTModalProps> = ({ nft, onClose }) => {
  const [lore, setLore] = useState<string>('');
  const [loading, setLoading] = useState(false);

  if (!nft) return null;

  const handleGenerateLore = async () => {
    setLoading(true);
    const result = await generateLore(nft);
    setLore(result);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Image Section */}
        <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-black">
          <img 
            src={resolveIpfsUrl(nft.imageUrl)} 
            alt={nft.id} 
            className="w-full h-full object-cover opacity-90" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent md:bg-gradient-to-r" />
          
          <button 
            onClick={onClose}
            className="absolute top-4 left-4 md:hidden p-2 bg-black/50 rounded-full text-white hover:bg-black/70"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Section */}
        <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto custom-scrollbar flex flex-col gap-6">
            <div className="flex justify-between items-start">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                         <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider border ${
                             nft.rarityClass === RarityClass.RARE ? 'border-gold-500/50 text-gold-400 bg-gold-500/10' :
                             nft.rarityClass === RarityClass.UNCOMMON ? 'border-cyan-500/50 text-cyan-400 bg-cyan-500/10' :
                             'border-slate-500/50 text-slate-400 bg-slate-500/10'
                         }`}>
                            {nft.rarityClass}
                         </span>
                         {/* ID displayed here as small reference, Main ID is in badge now or handled elsewhere? 
                             Wait, design choice: Keeping ID here too is good for reference. */}
                         <span className="text-slate-500 text-sm font-mono">{nft.id}</span>
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-1">{nft.subClass}</h2>
                </div>
                <button 
                    onClick={onClose}
                    className="hidden md:block text-slate-400 hover:text-white transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* Folding Technique moved here prominently */}
                <div className="p-3 bg-slate-800/80 rounded-lg border border-indigo-500/30 col-span-2">
                    <p className="text-xs text-indigo-400 uppercase mb-1 font-bold">Folding Technique</p>
                    <p className="text-white font-semibold text-lg">{nft.foldingTechnique}</p>
                </div>

                <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                    <p className="text-xs text-slate-500 uppercase mb-1">Aura</p>
                    <p className="text-slate-200 font-medium">{nft.aura}</p>
                </div>
                <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                    <p className="text-xs text-slate-500 uppercase mb-1">Color</p>
                    <p className="text-slate-200 font-medium">{nft.color}</p>
                </div>
                <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                    <p className="text-xs text-slate-500 uppercase mb-1">Material</p>
                    <p className="text-slate-200 font-medium">{nft.material}</p>
                </div>
                <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                    <p className="text-xs text-slate-500 uppercase mb-1">Rarity Score</p>
                    <p className="text-slate-200 font-medium">{nft.rarityPercent ? `${nft.rarityPercent}%` : 'N/A'}</p>
                </div>
            </div>

            <div className="border-t border-slate-800 pt-6">
                <h3 className="text-lg font-medium text-white mb-2 flex items-center gap-2">
                    Description
                </h3>
                <p className="text-slate-300 leading-relaxed italic">
                    "{nft.description}"
                </p>
            </div>

            {/* AI Lore Section */}
            <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 rounded-xl p-5 border border-indigo-500/30">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-indigo-300 font-medium flex items-center gap-2">
                        <Bot className="w-4 h-4" /> VOart AI Archives
                    </h3>
                    <Button 
                        size="sm" 
                        onClick={handleGenerateLore} 
                        disabled={loading}
                        className="bg-indigo-600 hover:bg-indigo-500"
                    >
                        {loading ? 'Deciphering...' : <><Wand2 className="w-3 h-3 mr-2"/> Reveal Lore</>}
                    </Button>
                </div>
                
                {lore ? (
                     <div className="animate-in fade-in zoom-in duration-500">
                         <p className="text-sm text-indigo-100 leading-relaxed font-serif border-l-2 border-indigo-500 pl-3">
                             {lore}
                         </p>
                     </div>
                ) : (
                    <p className="text-xs text-slate-500">
                        Consult the VOart AI to reveal the hidden history of this artifact.
                    </p>
                )}
            </div>

        </div>
      </div>
    </div>
  );
};