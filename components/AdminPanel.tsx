
import React, { useState } from 'react';
import { Shield, AlertTriangle, Download, Coins, Activity, Gift, Search, CheckCircle2, Ban, Play } from 'lucide-react';
import { Button } from './Button';

interface AdminPanelProps {
  totalMinted: number;
  maxSupply: number;
  treasuryBalance: number;
  isMintPaused: boolean;
  onTogglePause: () => void;
  onWithdraw: () => void;
  onAirdrop: (address: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  totalMinted,
  maxSupply,
  treasuryBalance,
  isMintPaused,
  onTogglePause,
  onWithdraw,
  onAirdrop
}) => {
  const [airdropAddress, setAirdropAddress] = useState('');
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);

  const handleWithdrawClick = () => {
    if (treasuryBalance <= 0) return;
    setIsWithdrawing(true);
    // Simulate blockchain transaction
    setTimeout(() => {
      onWithdraw();
      setIsWithdrawing(false);
      setWithdrawSuccess(true);
      setTimeout(() => setWithdrawSuccess(false), 3000);
    }, 2000);
  };

  const handleAirdropSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!airdropAddress) return;
    onAirdrop(airdropAddress);
    setAirdropAddress('');
    alert(`Simulated Airdrop sent to ${airdropAddress}`);
  };

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8 bg-red-950/30 border border-red-900/50 p-6 rounded-2xl">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Shield className="w-8 h-8 text-red-500" /> 
            Admin Command Center
          </h1>
          <p className="text-red-200/60 mt-1 font-mono text-sm">Authorized Access Only • Mainnet Controller</p>
        </div>
        <div className="px-4 py-2 bg-red-500/10 rounded-lg border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-wider animate-pulse">
          Live Connection
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Treasury Card */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Coins className="w-24 h-24 text-gold-500" />
          </div>
          <h3 className="text-slate-400 text-sm font-bold uppercase mb-2">Treasury Balance</h3>
          <p className="text-4xl font-mono text-white mb-4">{treasuryBalance.toFixed(2)} SOL</p>
          <Button 
            onClick={handleWithdrawClick}
            disabled={treasuryBalance === 0 || isWithdrawing}
            className={`w-full ${withdrawSuccess ? 'bg-green-600 hover:bg-green-500' : 'bg-slate-800 hover:bg-slate-700 border border-slate-700'}`}
          >
            {isWithdrawing ? (
              <span className="flex items-center gap-2"><Activity className="w-4 h-4 animate-spin"/> Processing...</span>
            ) : withdrawSuccess ? (
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Withdrawn</span>
            ) : (
              <span className="flex items-center gap-2"><Download className="w-4 h-4"/> Withdraw Funds</span>
            )}
          </Button>
        </div>

        {/* Mint Status Card */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Activity className="w-24 h-24 text-indigo-500" />
          </div>
          <h3 className="text-slate-400 text-sm font-bold uppercase mb-2">Contract Status</h3>
          <div className="flex items-center gap-3 mb-6">
            <div className={`w-3 h-3 rounded-full ${isMintPaused ? 'bg-red-500' : 'bg-green-500'} animate-pulse`}></div>
            <span className={`text-xl font-bold ${isMintPaused ? 'text-red-400' : 'text-green-400'}`}>
              {isMintPaused ? 'PAUSED' : 'ACTIVE'}
            </span>
          </div>
          <Button 
            onClick={onTogglePause}
            className={`w-full ${isMintPaused ? 'bg-green-600 hover:bg-green-500' : 'bg-red-600/80 hover:bg-red-500'}`}
          >
            {isMintPaused ? (
              <span className="flex items-center gap-2"><Play className="w-4 h-4"/> Resume Minting</span>
            ) : (
              <span className="flex items-center gap-2"><Ban className="w-4 h-4"/> Emergency Pause</span>
            )}
          </Button>
        </div>

        {/* Supply Stats */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
          <h3 className="text-slate-400 text-sm font-bold uppercase mb-4">Supply Analytics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <span className="text-slate-300">Minted</span>
              <span className="text-white font-mono">{totalMinted} / {maxSupply}</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <span className="text-slate-300">Remaining</span>
              <span className="text-white font-mono">{maxSupply - totalMinted}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Progress</span>
              <span className="text-gold-400 font-mono">{Math.floor((totalMinted / maxSupply) * 100)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Management Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Airdrop Tool */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Gift className="w-5 h-5 text-purple-400" /> Manual Airdrop
          </h3>
          <p className="text-slate-400 text-sm mb-4">Send a random Origami NFT to a specific wallet address. This bypasses the mint cost.</p>
          <form onSubmit={handleAirdropSubmit} className="flex gap-2">
            <input 
              type="text" 
              placeholder="Solana Wallet Address..." 
              value={airdropAddress}
              onChange={(e) => setAirdropAddress(e.target.value)}
              className="flex-grow bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
            />
            <Button type="submit" variant="secondary">
              Send
            </Button>
          </form>
        </div>

        {/* Logs (Simulation) */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-slate-400" /> Recent Admin Activity
          </h3>
          <div className="space-y-3 text-sm font-mono">
            <div className="flex items-center gap-3 text-slate-400">
              <span className="text-xs opacity-50">10:42 AM</span>
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span>Admin login detected (rTw4...URUT)</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400">
              <span className="text-xs opacity-50">09:15 AM</span>
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              <span>Contract parameters updated</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400">
              <span className="text-xs opacity-50">Yesterday</span>
              <span className="w-2 h-2 rounded-full bg-gold-500"></span>
              <span>Treasury snapshot: 63.0 SOL</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
