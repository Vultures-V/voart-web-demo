
import React, { useState, useMemo, useEffect } from 'react';
import { HashRouter } from 'react-router-dom';
import { nftCollection as defaultCollection } from './data';
import { NFTData, FilterState } from './types';
import { NFTCard } from './components/NFTCard';
import { NFTModal } from './components/NFTModal';
import { FilterBar } from './components/FilterBar';
import { Dashboard } from './components/Dashboard';
import { Whitepaper } from './components/Whitepaper';
import { Studio } from './components/Studio';
import { MintSection } from './components/MintSection';
import { AdminPanel } from './components/AdminPanel';
import { Layers, Box, ScrollText, Palette, Upload, Download, LogOut, Ghost, Diamond, Shield } from 'lucide-react';

// Hardcoded admin wallets (Simulation)
// Added the user provided wallet address
const ADMIN_WALLETS = ["rTw4kdnUorag6v7H7dHfAtDEAmnDAaHqV71jFf9URUT"];

function App() {
  const [fullCollection] = useState<NFTData[]>(defaultCollection);
  
  // "My Wallet" state - starts empty because user hasn't minted yet
  const [myMintedNFTs, setMyMintedNFTs] = useState<NFTData[]>([]);
  const [totalMintedCount, setTotalMintedCount] = useState(42); // Start with some pre-minted for social proof

  const [filters, setFilters] = useState<FilterState>({
    search: '',
    rarityClass: '',
    subClass: ''
  });
  const [selectedNFT, setSelectedNFT] = useState<NFTData | null>(null);
  const [viewMode, setViewMode] = useState<'mint' | 'gallery' | 'dashboard' | 'whitepaper' | 'studio' | 'admin'>('mint');

  // Web3 Simulation State (Solana - Phantom)
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isMinting, setIsMinting] = useState(false);
  const [lastMinted, setLastMinted] = useState<NFTData | null>(null);

  // Admin State
  const [treasuryBalance, setTreasuryBalance] = useState(0);
  const [isMintPaused, setIsMintPaused] = useState(false);

  // Initialize Treasury based on mint count (1.5 SOL per mint)
  useEffect(() => {
      setTreasuryBalance(totalMintedCount * 1.5);
  }, []);

  const isAdmin = walletAddress && ADMIN_WALLETS.includes(walletAddress);

  const handleConnectWallet = () => {
      setIsConnecting(true);
      // Simulate Phantom Wallet connection delay
      setTimeout(() => {
          // Solana Base58 Address format (Matches Admin for Demo purposes so user can see the panel)
          setWalletAddress("rTw4kdnUorag6v7H7dHfAtDEAmnDAaHqV71jFf9URUT"); 
          setIsConnecting(false);
      }, 1000);
  };

  const handleDisconnect = () => {
      setWalletAddress(null);
      setMyMintedNFTs([]); // Clear wallet on disconnect
      if (viewMode === 'admin') setViewMode('mint');
  };

  // Minting Logic Simulation
  const handleMint = () => {
      if (!walletAddress) return;
      if (isMintPaused) {
          alert("Minting is currently paused by the administrator.");
          return;
      }
      setIsMinting(true);

      setTimeout(() => {
          // Find an NFT that hasn't been minted yet (simulated)
          // In a real app, this comes from the blockchain
          const availableNFTs = fullCollection.filter(nft => !myMintedNFTs.find(m => m.id === nft.id));
          
          if (availableNFTs.length > 0) {
              // Pick a random one from the "remaining" supply
              const randomIndex = Math.floor(Math.random() * availableNFTs.length);
              const mintedNFT = availableNFTs[randomIndex];
              
              setMyMintedNFTs(prev => [mintedNFT, ...prev]);
              setTotalMintedCount(prev => prev + 1);
              setTreasuryBalance(prev => prev + 1.5); // Add to treasury
              setLastMinted(mintedNFT);
          }
          
          setIsMinting(false);
      }, 2500); // 2.5s simulation for transaction confirmation
  };

  // Admin Actions
  const handleAdminWithdraw = () => {
      setTreasuryBalance(0);
  };

  const handleAdminTogglePause = () => {
      setIsMintPaused(prev => !prev);
  };

  const handleAdminAirdrop = (address: string) => {
      // Simulation: Just increment count, no actual transfer logic for external address in this frontend demo
      setTotalMintedCount(prev => prev + 1);
  };

  const filteredNFTs = useMemo(() => {
    // In Gallery mode, we show the Full Collection (as a preview of what exists)
    return fullCollection.filter(nft => {
      const matchesSearch = 
        nft.foldingTechnique.toLowerCase().includes(filters.search.toLowerCase()) ||
        nft.aura.toLowerCase().includes(filters.search.toLowerCase()) ||
        nft.id.toLowerCase().includes(filters.search.toLowerCase());
      
      const matchesRarity = filters.rarityClass ? nft.rarityClass === filters.rarityClass : true;
      const matchesClass = filters.subClass ? nft.subClass === filters.subClass : true;

      return matchesSearch && matchesRarity && matchesClass;
    });
  }, [filters, fullCollection]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        if (Array.isArray(json)) {
            const isValid = json.every(item => item.id && item.imageUrl);
            if (!isValid) {
                alert("Invalid JSON. Items need 'id' and 'imageUrl'.");
                return;
            }
            alert(`Loaded ${json.length} items. Note: This is a local preview.`);
        }
      } catch (err) {
        console.error(err);
        alert("Failed to parse JSON.");
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleExportTemplate = () => {
      const template = [
          {
              "id": "Vsample1",
              "rarityClass": "COMMON",
              "subClass": "Base",
              "foldingTechnique": "Valley Fold",
              "aura": "Hope",
              "color": "White",
              "material": "Paper",
              "description": "Sample description",
              "imageUrl": "https://placehold.co/800x800/0f172a/fbbf24?text=Vsample1&font=playfair-display"
          }
      ];
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(template, null, 2));
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href", dataStr);
      downloadAnchorNode.setAttribute("download", "metadata_template.json");
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      downloadAnchorNode.remove();
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
        
        {/* Header */}
        <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setViewMode('mint')}>
              <div className="bg-gradient-to-br from-gold-500 to-indigo-600 p-2 rounded-lg">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 hidden sm:block">
                VOart Origami
              </h1>
            </div>
            
            <nav className="flex gap-1 sm:gap-4 bg-slate-900/50 p-1 rounded-lg border border-slate-800/50 overflow-x-auto">
              <button 
                onClick={() => setViewMode('mint')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${viewMode === 'mint' ? 'bg-gold-500/10 text-gold-400 shadow-sm border border-gold-500/20' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
              >
                <Diamond className="w-4 h-4" />
                <span className="hidden sm:inline">Mint</span>
              </button>
              <button 
                onClick={() => setViewMode('dashboard')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${viewMode === 'dashboard' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
              >
                Dashboard
              </button>
               <button 
                onClick={() => setViewMode('gallery')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${viewMode === 'gallery' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
              >
                Gallery
              </button>
              <button 
                onClick={() => setViewMode('studio')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${viewMode === 'studio' ? 'bg-pink-900/50 text-pink-100 shadow-sm border border-pink-500/20' : 'text-slate-400 hover:text-pink-300 hover:bg-slate-800/50'}`}
              >
                <Palette className="w-4 h-4" />
                <span className="hidden sm:inline">Studio</span>
              </button>
              <button 
                onClick={() => setViewMode('whitepaper')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${viewMode === 'whitepaper' ? 'bg-[#d4af37] text-black shadow-[0_0_10px_rgba(212,175,55,0.3)]' : 'text-slate-400 hover:text-[#d4af37] hover:bg-slate-800/50'}`}
              >
                <ScrollText className="w-4 h-4" />
                <span className="hidden sm:inline">Whitepaper</span>
              </button>
            </nav>

            <div className="flex items-center gap-3">
              {/* Admin Button - Only visible if connected and is admin */}
              {isAdmin && (
                 <button 
                    onClick={() => setViewMode('admin')}
                    className={`p-2 rounded-lg transition-colors ${viewMode === 'admin' ? 'bg-red-600 text-white shadow-lg shadow-red-500/20' : 'bg-red-900/20 text-red-500 hover:bg-red-900/40'}`}
                    title="Admin Command Center"
                 >
                    <Shield className="w-5 h-5" />
                 </button>
              )}

              {walletAddress ? (
                  <button 
                    onClick={handleDisconnect}
                    className="flex items-center gap-2 px-3 py-1.5 bg-[#2C2C2C] hover:bg-[#3a3a3a] border border-[#AB9FF2]/50 hover:border-red-500/50 rounded-full transition-all text-sm font-mono text-[#AB9FF2] hover:text-red-400 group"
                  >
                      <div className="relative">
                        <img src="https://cryptologos.cc/logos/solana-sol-logo.png?v=029" alt="SOL" className="w-4 h-4 rounded-full grayscale group-hover:grayscale-0 transition-all"/>
                        <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full border border-slate-900"></div>
                      </div>
                      {/* Truncate address for display */}
                      {`${walletAddress.slice(0, 4)}...${walletAddress.slice(-4)}`}
                      <LogOut className="w-3 h-3 ml-1" />
                  </button>
              ) : (
                  <button 
                    onClick={handleConnectWallet}
                    disabled={isConnecting}
                    className="flex items-center gap-2 px-4 py-1.5 bg-[#AB9FF2] hover:bg-[#9b8de6] text-[#2C2C2C] rounded-full font-bold text-sm transition-all shadow-lg shadow-purple-500/20"
                    title="Connect Phantom Wallet"
                  >
                      {isConnecting ? (
                          <span className="animate-spin w-4 h-4 border-2 border-slate-800/30 border-t-slate-800 rounded-full"></span>
                      ) : (
                          <>
                            <Ghost className="w-4 h-4" />
                            <span className="hidden sm:inline">Phantom</span>
                          </>
                      )}
                  </button>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          
          {viewMode === 'admin' && isAdmin && (
              <AdminPanel 
                  totalMinted={totalMintedCount}
                  maxSupply={117}
                  treasuryBalance={treasuryBalance}
                  isMintPaused={isMintPaused}
                  onTogglePause={handleAdminTogglePause}
                  onWithdraw={handleAdminWithdraw}
                  onAirdrop={handleAdminAirdrop}
              />
          )}

          {viewMode === 'whitepaper' && <Whitepaper />}
          
          {viewMode === 'studio' && <Studio />}
          
          {viewMode === 'mint' && (
            <MintSection 
                onMint={handleMint}
                isMinting={isMinting}
                totalMinted={totalMintedCount}
                maxSupply={117}
                walletAddress={walletAddress}
                onConnect={handleConnectWallet}
                lastMintedNFT={lastMinted}
                isMintPaused={isMintPaused}
            />
          )}

          {(viewMode === 'gallery' || viewMode === 'dashboard') && (
            <>
              {viewMode === 'gallery' && (
                <div className="mb-8 animate-in fade-in slide-in-from-bottom-2">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    VOart Philosophy
                    </h2>
                    <div className="text-slate-400 max-w-3xl leading-relaxed space-y-6">
                    <p className="text-xl text-slate-200 font-serif italic border-l-4 border-gold-500 pl-4 py-1">
                        “Every fold carries a soul.<br/>
                        Every soul is shaped by a mastery.”
                    </p>
                    <p className="text-lg">
                        It is a cosmology that transforms NFTs from randomness into meaningful rarity based on the mastery of folding.
                    </p>
                    </div>
                </div>
              )}

              {viewMode === 'dashboard' && (
                <Dashboard 
                    data={fullCollection} 
                    myNFTs={myMintedNFTs}
                    walletAddress={walletAddress} 
                    onConnect={handleConnectWallet}
                />
              )}

              {viewMode === 'gallery' && (
                <div className="relative animate-in fade-in duration-500">
                   <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
                      <h3 className="text-xl font-semibold flex items-center gap-2">
                        <Box className="w-5 h-5 text-indigo-400"/>
                        Collection Preview
                        <span className="text-sm font-normal text-slate-500 ml-2">({filteredNFTs.length} items)</span>
                      </h3>
                      
                      <div className="flex items-center gap-2">
                          <button 
                            onClick={handleExportTemplate}
                            className="inline-flex items-center justify-center px-3 py-1.5 text-xs font-medium text-slate-400 bg-slate-900 border border-slate-800 rounded-lg hover:bg-slate-800 hover:text-white transition-colors"
                            title="Download JSON Template"
                          >
                            <Download className="w-3 h-3 mr-2" />
                            Template
                          </button>
                          <label className="cursor-pointer inline-flex items-center justify-center px-3 py-1.5 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-lg hover:bg-indigo-500 shadow-sm shadow-indigo-500/20 transition-all active:scale-95">
                              <Upload className="w-4 h-4 mr-2" />
                              Import JSON
                              <input 
                                type="file" 
                                className="hidden" 
                                accept=".json" 
                                onChange={handleFileUpload} 
                              />
                          </label>
                      </div>
                   </div>

                   <FilterBar filters={filters} setFilters={setFilters} />

                   {filteredNFTs.length > 0 ? (
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                       {filteredNFTs.map(nft => (
                         <NFTCard 
                           key={nft.id} 
                           nft={nft} 
                           onClick={setSelectedNFT} 
                         />
                       ))}
                     </div>
                   ) : (
                     <div className="text-center py-20 border border-dashed border-slate-800 rounded-xl">
                       <p className="text-slate-500 text-lg">No artifacts found matching your criteria.</p>
                       <button 
                          onClick={() => setFilters({search: '', rarityClass: '', subClass: ''})}
                          className="mt-4 text-indigo-400 hover:text-indigo-300 underline"
                       >
                         Clear Filters
                       </button>
                     </div>
                   )}
                </div>
              )}
            </>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800 py-8 mt-12 bg-slate-900">
          <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
            <p>© 2024 VOart Origami Collection. Built on Solana. All rights reserved.</p>
            <p className="mt-2">Powered by React & Gemini AI</p>
          </div>
        </footer>

        {/* Modal */}
        {selectedNFT && (
          <NFTModal 
            nft={selectedNFT} 
            onClose={() => setSelectedNFT(null)} 
          />
        )}
      </div>
    </HashRouter>
  );
}

export default App;
