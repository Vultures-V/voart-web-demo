import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Loader2, Sparkles, X, Palette, Download, ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { generateOrigamiImage } from '../services/geminiService';

export const Studio: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.type.startsWith('image/')) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setGeneratedImageUrl(null); // Reset result if new image is selected
    } else {
      alert('Please upload a valid image file.');
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setGeneratedImageUrl(null);
    setLoading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleGenerate = async () => {
    if (!selectedFile) return;

    setLoading(true);
    try {
      // Convert file to base64
      const reader = new FileReader();
      reader.readAsDataURL(selectedFile);
      reader.onloadend = async () => {
        const base64data = reader.result as string;
        const base64Raw = base64data.split(',')[1]; // Remove header
        
        try {
            const url = await generateOrigamiImage(base64Raw);
            setGeneratedImageUrl(url);
        } catch (error) {
            console.error(error);
            alert("Failed to generate origami art. Please ensure you have selected a paid API key.");
        } finally {
            setLoading(false);
        }
      };
    } catch (error) {
      console.error("Error reading file:", error);
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedImageUrl) {
        const a = document.createElement('a');
        a.href = generatedImageUrl;
        a.download = `origami-art-${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }
  };

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-pink-900/20 rounded-full border border-pink-500/30 mb-4">
             <Palette className="w-8 h-8 text-pink-500" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-2">Origami Studio</h1>
        <p className="text-slate-400">Upload your photos and transform them into stunning folded paper art.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* Upload Section */}
        <div className="space-y-6">
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-1">
                <div className="p-4 border-b border-slate-800/50 flex justify-between items-center">
                    <h3 className="font-medium text-slate-300 flex items-center gap-2">
                        <Upload className="w-4 h-4"/> Source Image
                    </h3>
                    {previewUrl && (
                        <button onClick={clearSelection} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1">
                            <X className="w-3 h-3" /> Clear
                        </button>
                    )}
                </div>
                
                <div 
                    className={`relative min-h-[300px] flex flex-col items-center justify-center transition-all p-6 ${
                        !previewUrl ? 'cursor-pointer' : ''
                    } ${
                        dragActive 
                        ? 'bg-pink-500/10' 
                        : 'hover:bg-slate-800/30'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => !previewUrl && fileInputRef.current?.click()}
                >
                    {previewUrl ? (
                        <img 
                            src={previewUrl} 
                            alt="Preview" 
                            className="w-full h-full object-contain rounded-lg max-h-[500px]" 
                        />
                    ) : (
                        <div className="text-center border-2 border-dashed border-slate-700 rounded-xl p-10 w-full h-full flex flex-col items-center justify-center">
                            <div className="p-4 bg-slate-800 rounded-full mb-4">
                                <ImageIcon className="w-8 h-8 text-slate-400" />
                            </div>
                            <p className="text-slate-300 font-medium mb-2">Drag & Drop your image here</p>
                            <p className="text-slate-500 text-sm mb-6">or click to browse files</p>
                            <Button variant="secondary" className="pointer-events-none">
                                Select Image
                            </Button>
                        </div>
                    )}
                    <input 
                        ref={fileInputRef}
                        type="file" 
                        accept="image/*" 
                        onChange={handleFileChange} 
                        className="hidden" 
                    />
                </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                <h3 className="text-sm font-bold text-slate-300 mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-gold-400"/> Magic Prompt
                </h3>
                <p className="text-slate-400 text-sm italic bg-slate-950 p-3 rounded border border-slate-800/50">
                    "Transform this image into a stunning origami artwork. The subject should appear as if intricately folded from colorful origami paper..."
                </p>
            </div>

            <Button 
                onClick={handleGenerate} 
                disabled={!selectedFile || loading}
                className={`w-full py-4 text-lg shadow-lg shadow-pink-900/20 ${loading ? 'bg-slate-700 cursor-wait' : 'bg-pink-600 hover:bg-pink-500'}`}
            >
                {loading ? (
                    <span className="flex items-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" /> Folding Paper...
                    </span>
                ) : (
                    <span className="flex items-center gap-2">
                        <Palette className="w-5 h-5" /> Generate Origami Art
                    </span>
                )}
            </Button>
        </div>

        {/* Result Section */}
        <div className="space-y-6">
             <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-1 h-full">
                <div className="p-4 border-b border-slate-800/50">
                    <h3 className="font-medium text-slate-300 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-pink-400"/> Generated Art
                    </h3>
                </div>

                <div className="relative min-h-[300px] flex items-center justify-center bg-black/20 p-6 rounded-b-xl overflow-hidden">
                    {loading && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 z-10 text-center p-6">
                            <Loader2 className="w-12 h-12 text-pink-500 animate-spin mb-4" />
                            <p className="text-pink-200 font-medium text-lg animate-pulse">Creating Masterpiece...</p>
                            <p className="text-slate-500 text-sm mt-2 max-w-xs">Using Gemini 3 Pro Vision to craft details.</p>
                        </div>
                    )}
                    
                    {generatedImageUrl ? (
                        <div className="relative w-full group">
                            <img 
                                src={generatedImageUrl} 
                                alt="Generated Origami" 
                                className="w-full h-auto object-contain rounded-lg shadow-2xl"
                            />
                            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                                <Button onClick={handleDownload} size="sm" className="bg-pink-600/90 hover:bg-pink-500 text-white backdrop-blur-md shadow-lg border border-white/10">
                                    <Download className="w-4 h-4 mr-2" /> Save Image
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center text-slate-600 py-20">
                            <div className="inline-block p-4 bg-slate-800/50 rounded-full mb-4">
                                <Palette className="w-12 h-12 opacity-50" />
                            </div>
                            <p className="text-sm">Your origami masterpiece will appear here</p>
                        </div>
                    )}
                </div>
            </div>
            
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-700 rounded-xl p-6 flex items-center gap-4">
                <div className="p-3 bg-gold-500/10 rounded-full">
                    <Sparkles className="w-6 h-6 text-gold-400" />
                </div>
                <div>
                    <h4 className="text-white font-medium mb-1">Pro Tip</h4>
                    <p className="text-sm text-slate-400">For best results, use images with clear subjects and good lighting. The AI will try to interpret the main subject as a folded paper structure.</p>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};