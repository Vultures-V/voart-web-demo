
import React, { useMemo, useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, LabelList } from 'recharts';
import { NFTData, RarityClass } from '../types';
import { Lock, Coins, TrendingUp, Activity, Users, AlertCircle, ArrowUpRight, Ghost, Loader2, CheckCircle2, Download, Info } from 'lucide-react';
import { Button } from './Button';
import { resolveIpfsUrl } from '../utils';

interface DashboardProps {
  data: NFTData[];
  myNFTs: NFTData[]; // Changed from implicit slice to explicit prop
  walletAddress: string | null;
  onConnect: () => void;
}

const COLORS = ['#d97706', '#06b6d4', '#94a3b8']; // Gold, Cyan, Slate

// Distinct colors for each SubClass
const SUBCLASS_COLORS: Record<string, string> = {
  'Apex': '#ef4444', // Red
  'Visionary': '#f97316', // Orange
  'Pioneer': '#eab308', // Yellow
  'Ascendant': '#06b6d4', // Cyan
  'Awakened': '#3b82f6', // Blue
  'Emergent': '#6366f1', // Indigo
  'Elite': '#a855f7', // Purple
  'Refined': '#d946ef', // Fuchsia
  'Base': '#64748b', // Slate
};

export const Dashboard: React.FC<DashboardProps> = ({ data, myNFTs, walletAddress, onConnect }) => {
    const [stakedItems, setStakedItems] = useState<string[]>([]);
    const [paperBalance, setPaperBalance] = useState<number>(0);
    const [isClaiming, setIsClaiming] = useState(false);
    const [lastClaimed, setLastClaimed] = useState<number | null>(null);

    // Simulate rewards accumulation
    useEffect(() => {
        if (stakedItems.length === 0) return;
        const interval = setInterval(() => {
            setPaperBalance(prev => prev + (stakedItems.length * 0.001));
        }, 1000);
        return () => clearInterval(interval);
    }, [stakedItems]);

    const handleStake = (id: string) => {
        setStakedItems(prev => [...prev, id]);
    };

    const handleUnstake = (id: string) => {
        setStakedItems(prev => prev.filter(item => item !== id));
    };

    const handleClaim = () => {
        if (paperBalance <= 0) return;
        setIsClaiming(true);
        
        // Simulate blockchain transaction delay
        setTimeout(() => {
            setLastClaimed(paperBalance);
            setPaperBalance(0);
            setIsClaiming(false);
            
            // Clear success message after 3 seconds
            setTimeout(() => setLastClaimed(null), 3000);
        }, 2000);
    };

    // Distribution by Rarity Class
    const rarityData = useMemo(() => {
        const counts = data.reduce((acc, curr) => {
            acc[curr.rarityClass] = (acc[curr.rarityClass] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        
        return [
            { name: 'Rare', value: counts[RarityClass.RARE] || 0 },
            { name: 'Uncommon', value: counts[RarityClass.UNCOMMON] || 0 },
            { name: 'Common', value: counts[RarityClass.COMMON] || 0 },
        ];
    }, [data]);

    // Distribution by Subclass
    const subClassData = useMemo(() => {
        const counts = data.reduce((acc, curr) => {
            acc[curr.subClass] = (acc[curr.subClass] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        return Object.entries(counts)
            .map(([name, value]) => ({ name, value: Number(value) }))
            .sort((a, b) => b.value - a.value);
    }, [data]);

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-slate-900 border border-slate-700 p-3 rounded shadow-xl z-50">
                    <p className="text-slate-200 font-medium">{`${label || payload[0].name} : ${payload[0].value}`}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8">
            
            {/* Section 1: Web3 Market Stats (Solana) */}
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Market Overview (Solana Mainnet)</h2>
                <span className="text-xs font-mono text-gold-400 bg-gold-900/20 border border-gold-900 px-2 py-1 rounded flex items-center gap-1">
                    <Activity className="w-3 h-3 animate-pulse"/> Pre-Sale Phase
                </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex flex-col justify-between opacity-70">
                    <div className="flex justify-between items-start">
                        <span className="text-slate-400 text-sm font-medium">Floor Price</span>
                        <Activity className="w-4 h-4 text-gold-400" />
                    </div>
                    <div>
                        <span className="text-2xl font-bold text-white">1.5 SOL</span>
                        <span className="text-slate-500 text-xs font-medium ml-2">Mint Price</span>
                    </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex flex-col justify-between opacity-70">
                    <div className="flex justify-between items-start">
                        <span className="text-slate-400 text-sm font-medium">Total Volume</span>
                        <TrendingUp className="w-4 h-4 text-indigo-400" />
                    </div>
                     <div>
                        <span className="text-2xl font-bold text-white">--</span>
                    </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex flex-col justify-between opacity-70">
                     <div className="flex justify-between items-start">
                        <span className="text-slate-400 text-sm font-medium">Listed</span>
                        <AlertCircle className="w-4 h-4 text-slate-400" />
                    </div>
                     <div>
                        <span className="text-2xl font-bold text-white">0%</span>
                        <span className="text-slate-500 text-xs ml-2">Post-Mint Only</span>
                    </div>
                </div>
                 <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg flex flex-col justify-between opacity-70">
                     <div className="flex justify-between items-start">
                        <span className="text-slate-400 text-sm font-medium">Holders</span>
                        <Users className="w-4 h-4 text-cyan-400" />
                    </div>
                     <div>
                        <span className="text-2xl font-bold text-white">Early Access</span>
                    </div>
                </div>
            </div>

            {/* Section 2: The Nest (Staking Interface - SPL Rewards) */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 md:p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                            <Lock className="w-6 h-6 text-gold-500"/> The Nest (Staking)
                        </h2>
                        <p className="text-slate-400 mt-1">Stake your VOart Origami to earn $PAPER (SPL) tokens.</p>
                    </div>
                    
                    {walletAddress && (
                         <div className="bg-slate-800/80 border border-slate-700 px-4 py-3 rounded-xl flex flex-col sm:flex-row items-center gap-4 shadow-lg">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-indigo-500/20 rounded-full">
                                    <Coins className="w-6 h-6 text-indigo-400" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400 uppercase font-bold">Pending Rewards</p>
                                    <p className="text-xl font-mono text-white">{paperBalance.toFixed(4)} $PAPER</p>
                                </div>
                            </div>
                            
                            <div className="hidden sm:block h-10 w-px bg-slate-700"></div>
                            
                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                <Button
                                    size="sm"
                                    onClick={handleClaim}
                                    disabled={paperBalance === 0 || isClaiming}
                                    className={`w-full sm:w-auto min-w-[100px] font-bold transition-all duration-300 ${
                                        lastClaimed 
                                        ? 'bg-green-600 hover:bg-green-500 text-white'
                                        : paperBalance > 0 
                                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20' 
                                            : 'bg-slate-700 text-slate-400'
                                    }`}
                                >
                                    {isClaiming ? (
                                        <div className="flex items-center gap-2">
                                            <Loader2 className="w-4 h-4 animate-spin" /> Claiming
                                        </div>
                                    ) : lastClaimed ? (
                                         <div className="flex items-center gap-2 animate-in fade-in zoom-in">
                                            <CheckCircle2 className="w-4 h-4" /> Sent!
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2">
                                            <Download className="w-4 h-4" /> Claim
                                        </div>
                                    )}
                                </Button>
                            </div>
                        </div>
                    )}
                </div>

                {!walletAddress ? (
                    <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-slate-800 rounded-xl bg-slate-900/30">
                        <div className="p-4 bg-slate-800 rounded-full mb-4">
                            <Ghost className="w-8 h-8 text-[#AB9FF2]" />
                        </div>
                        <p className="text-slate-300 mb-4">Connect your Phantom Wallet to access the Staking Vault</p>
                        <button 
                            onClick={onConnect}
                            className="flex items-center gap-2 px-6 py-2.5 bg-[#AB9FF2] hover:bg-[#9b8de6] text-[#2C2C2C] rounded-full font-bold text-base transition-all shadow-lg shadow-purple-500/20"
                        >
                            <Ghost className="w-5 h-5" /> Connect Phantom
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Wallet Holdings */}
                        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
                            <h3 className="text-sm font-bold text-slate-400 uppercase mb-4 flex justify-between">
                                <span>In Wallet ({myNFTs.filter(n => !stakedItems.includes(n.id)).length})</span>
                            </h3>
                            <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                                {myNFTs.filter(nft => !stakedItems.includes(nft.id)).map(nft => (
                                    <div key={nft.id} className="flex items-center justify-between bg-slate-800 p-3 rounded-lg border border-slate-700">
                                        <div className="flex items-center gap-3">
                                            <img src={resolveIpfsUrl(nft.imageUrl)} className="w-10 h-10 rounded bg-black object-cover" alt={nft.id} />
                                            <div>
                                                <p className="text-white font-medium text-sm">{nft.id}</p>
                                                <p className="text-slate-500 text-xs">{nft.subClass}</p>
                                            </div>
                                        </div>
                                        <Button size="sm" variant="secondary" onClick={() => handleStake(nft.id)}>
                                            Stake
                                        </Button>
                                    </div>
                                ))}
                                {myNFTs.filter(n => !stakedItems.includes(n.id)).length === 0 && (
                                    <div className="text-center py-8 border border-dashed border-slate-800 rounded-lg">
                                        <p className="text-slate-500 text-sm">You don't own any unstaked NFTs.</p>
                                        <p className="text-slate-600 text-xs mt-1">Mint some to start staking!</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Staked Items */}
                        <div className="bg-indigo-900/10 rounded-xl p-4 border border-indigo-500/20">
                             <h3 className="text-sm font-bold text-indigo-300 uppercase mb-4 flex justify-between">
                                <span>Staked in Vault ({stakedItems.length})</span>
                                <span className="text-xs bg-indigo-500/20 px-2 py-0.5 rounded text-indigo-300 flex items-center gap-1">
                                    <Activity className="w-3 h-3 animate-pulse"/> Earning
                                </span>
                            </h3>
                             <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                                {data.filter(nft => stakedItems.includes(nft.id)).map(nft => (
                                    <div key={nft.id} className="flex items-center justify-between bg-indigo-950/30 p-3 rounded-lg border border-indigo-500/30">
                                        <div className="flex items-center gap-3">
                                            <img src={resolveIpfsUrl(nft.imageUrl)} className="w-10 h-10 rounded bg-black object-cover" alt={nft.id} />
                                            <div>
                                                <p className="text-white font-medium text-sm">{nft.id}</p>
                                                <p className="text-indigo-300 text-xs">Earning 0.01/hr</p>
                                            </div>
                                        </div>
                                        <Button size="sm" className="bg-indigo-600 hover:bg-indigo-500" onClick={() => handleUnstake(nft.id)}>
                                            Unstake
                                        </Button>
                                    </div>
                                ))}
                                {stakedItems.length === 0 && (
                                    <div className="text-center py-8">
                                        <Lock className="w-8 h-8 text-indigo-800 mx-auto mb-2" />
                                        <p className="text-slate-500 text-sm">Vault is empty.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Section 3: Analytics (Existing Charts) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Rarity Distribution */}
                <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                    <h3 className="text-lg font-semibold text-white mb-4">Rarity Distribution</h3>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={rarityData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {rarityData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" formatter={(value) => <span className="text-slate-400 ml-1">{value}</span>}/>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Class Distribution */}
                <div className="bg-gradient-to-b from-slate-900 to-slate-900/50 border border-slate-700 p-6 rounded-2xl shadow-lg relative overflow-hidden group">
                    {/* Decorative glow effect */}
                    <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                    
                    <div className="flex items-center justify-between mb-6 relative z-10">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
                            Class Population
                        </h3>
                        <span className="text-xs font-mono text-slate-500 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700">
                            TOTAL: {data.length}
                        </span>
                    </div>
                    
                    <div className="h-80 w-full relative z-10">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={subClassData} margin={{ top: 20, right: 10, left: -20, bottom: 20 }}>
                                <XAxis 
                                    dataKey="name" 
                                    stroke="#64748b" 
                                    fontSize={11} 
                                    tickLine={false} 
                                    axisLine={false}
                                    interval={0}
                                    angle={-30}
                                    textAnchor="end"
                                    height={50}
                                />
                                <YAxis 
                                    stroke="#64748b" 
                                    fontSize={12} 
                                    tickLine={false} 
                                    axisLine={false}
                                />
                                <Tooltip 
                                    content={<CustomTooltip />} 
                                    cursor={{fill: 'rgba(255,255,255,0.03)'}} 
                                />
                                <Bar dataKey="value" radius={[6, 6, 6, 6]} animationDuration={1500}>
                                    {
                                        subClassData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={SUBCLASS_COLORS[entry.name] || '#6366f1'} />
                                        ))
                                    }
                                    <LabelList 
                                        dataKey="value" 
                                        position="top" 
                                        fill="#94a3b8" 
                                        fontSize={12} 
                                        fontWeight="bold" 
                                        offset={10} 
                                    />
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};
