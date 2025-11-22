
import React, { useState } from 'react';
import { NFTData, RarityClass } from '../types';
import { Button } from './Button';
import { Sparkles, Zap, ShieldCheck, Ghost, ArrowRight, Lock } from 'lucide-react';
import { resolveIpfsUrl } from '../utils';

interface MintSectionProps {
  onMint: () => void;
  isMinting: boolean;
  totalMinted: number;
  maxSupply: number;
  walletAddress: string | null;
  onConnect: () => void;
  lastMintedNFT: NFTData | null;
  isMintPaused?: boolean;
}

export const MintSection: React.FC<MintSectionProps> = ({ 
  onMint, 
  isMinting, 
  totalMinted, 
  maxSupply, 
  walletAddress, 
  onConnect,
  lastMintedNFT,
  isMintPaused = false
}) => {
  
  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[600px]">
        
        {/* Left Side: Visuals */}
        <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-gold-500 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
            <div className="relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl aspect-square flex items-center justify-center">
                {lastMintedNFT ? (
                    <img 
                        src={resolveIpfsUrl(lastMintedNFT.imageUrl)} 
                        alt="Minted Reveal" 
                        className="w-full h-full object-cover animate-in zoom-in duration-700"
                    />
                ) : (
                    <div className="text-center space-y-4 p-8">
                         <div className="w-32 h-32 mx-auto relative">
                            <div className="absolute inset-0 bg-gold-500/20 rounded-full animate-ping"></div>
                            <img src="https://cryptologos.cc/logos/solana-sol-logo.png?v=029" className="w-32 h-32 relative z-10 grayscale opacity-50" alt="Mystery"/>
                         </div>
                         <h3 className="text-2xl font-bold text-white">Mystery Artifact</h3>
                         <p className="text-slate-400">Folded from the digital ether. <br/>What masterpiece will you reveal?</p>
                    </div>
                )}
                
                {/* Rarity Badge if minted */}
                {lastMintedNFT && (
                    <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur border border-gold-500/50 px-4 py-2 rounded-lg shadow-lg animate-in slide-in-from-bottom-4 delay-300">
                        <p className="text-xs text-gold-400 uppercase font-bold">You Minted</p>
                        <p className="text-white font-bold text-lg">{lastMintedNFT.subClass}</p>
                        <p className="text-slate-400 text-xs">{lastMintedNFT.rarityClass}</p>
                    </div>
                )}
            </div>
        </div>

        {/* Right Side: Action */}
        <div className="space-y-8">
            <div>
                <h1 className="text-5xl font-bold text-white mb-2">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-yellow-200">Public Mint</span> is Live
                </h1>
                <p className="text-xl text-slate-400">
                    Secure your VOart Origami NFT. Stake it to earn $PAPER governance tokens.
                </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-4">
                <div className="flex justify-between text-sm text-slate-400">
                    <span>Total Minted</span>
                    <span>{Math.floor((totalMinted / maxSupply) * 100)}%</span>
                </div>
                <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-gradient-to-r from-gold-500 to-purple-600 transition-all duration-1000"
                        style={{ width: `${(totalMinted / maxSupply) * 100}%` }}
                    ></div>
                </div>
                <div className="flex justify-between font-mono">
                    <span className="text-white font-bold">{totalMinted} / {maxSupply}</span>
                    <span className="text-gold-400">1.5 SOL</span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex items-center gap-3">
                    <Zap className="w-5 h-5 text-yellow-400" />
                    <div>
                        <p className="text-white font-bold text-sm">Instant Reveal</p>
                        <p className="text-slate-500 text-xs">No waiting period</p>
                    </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-green-400" />
                    <div>
                        <p className="text-white font-bold text-sm">Verified Contract</p>
                        <p className="text-slate-500 text-xs">Solana Mainnet</p>
                    </div>
                </div>
            </div>

            {isMintPaused ? (
                 <Button 
                    disabled
                    className="w-full py-6 text-lg font-bold bg-red-900/20 border border-red-900 text-red-400 cursor-not-allowed opacity-80"
                >
                    <span className="flex items-center gap-2">
                        <Lock className="w-5 h-5" /> Minting Paused by Admin
                    </span>
                </Button>
            ) : walletAddress ? (
                <Button 
                    onClick={onMint} 
                    disabled={isMinting || totalMinted >= maxSupply}
                    className="w-full py-6 text-lg font-bold bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-black shadow-lg shadow-gold-500/20"
                >
                    {isMinting ? (
                         <span className="flex items-center gap-2">
                            <span className="animate-spin w-5 h-5 border-2 border-black/20 border-t-black rounded-full"></span>
                            Minting on Solana...
                        </span>
                    ) : totalMinted >= maxSupply ? (
                        "Sold Out"
                    ) : (
                        <span className="flex items-center gap-2">
                            Mint for 1.5 SOL <ArrowRight className="w-5 h-5" />
                        </span>
                    )}
                </Button>
            ) : (
                <Button 
                    onClick={onConnect}
                    className="w-full py-6 text-lg font-bold bg-[#AB9FF2] hover:bg-[#9b8de6] text-[#2C2C2C]"
                >
                    <Ghost className="w-5 h-5 mr-2" /> Connect Phantom to Mint
                </Button>
            )}

            <p className="text-center text-xs text-slate-500">
                By minting, you agree to the Terms of Service. Gas fees apply.
            </p>
        </div>

      </div>
    </div>
  );
};
