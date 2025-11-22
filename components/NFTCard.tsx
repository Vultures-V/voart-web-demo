
import React from 'react';
import { NFTData, RarityClass } from '../types';
import { Sparkles, Triangle, Hexagon, Circle } from 'lucide-react';
import { resolveIpfsUrl } from '../utils';

interface NFTCardProps {
  nft: NFTData;
  onClick: (nft: NFTData) => void;
}

export const NFTCard: React.FC<NFTCardProps> = ({ nft, onClick }) => {
  // Determine border color based on Class
  const getBorderColor = () => {
    switch (nft.rarityClass) {
      case RarityClass.RARE: return 'border-gold-500 shadow-gold-500/20';
      case RarityClass.UNCOMMON: return 'border-cyan-500 shadow-cyan-500/20';
      case RarityClass.COMMON: return 'border-slate-700 hover:border-slate-500';
      default: return 'border-slate-700';
    }
  };

  const getIcon = () => {
    switch (nft.rarityClass) {
      case RarityClass.RARE: return <Sparkles className="w-4 h-4 text-gold-400" />;
      case RarityClass.UNCOMMON: return <Hexagon className="w-4 h-4 text-cyan-400" />;
      default: return <Circle className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div 
      onClick={() => onClick(nft)}
      className={`group relative bg-slate-800/50 rounded-xl border ${getBorderColor()} p-4 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden flex flex-col`}
    >
      <div className="aspect-square w-full overflow-hidden rounded-lg bg-slate-900 mb-4 relative flex-shrink-0">
        <img 
          src={resolveIpfsUrl(nft.imageUrl)} 
          alt={nft.id} 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
        />
        {/* ID is now here (Badge on image), blue and bold */}
        <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded border border-blue-500/30">
          <span className="text-blue-400 font-bold text-sm font-mono tracking-wide">
            {nft.id}
          </span>
        </div>
      </div>

      <div className="flex-grow flex flex-col">
        <div className="flex items-center justify-between mb-3">
          {/* SubClass is now the Main Title */}
          <span className="text-lg font-bold text-slate-100">
            {nft.subClass}
          </span>
          {getIcon()}
        </div>
        
        <p className="text-sm text-slate-300 italic line-clamp-3 mb-4 leading-relaxed">
          "{nft.description}"
        </p>
        
        <div className="mt-auto flex items-center gap-2 text-xs text-slate-400 pt-3 border-t border-slate-700/50">
          <span className="truncate max-w-[100px]">{nft.aura}</span>
          <span className="w-1 h-1 rounded-full bg-slate-600"></span>
          <span className="truncate">{nft.material}</span>
        </div>
      </div>

      {/* Hover Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};
