
import { GoogleGenAI } from "@google/genai";
import { NFTData } from "../types";
import { resolveIpfsUrl } from "../utils";

let ai: GoogleGenAI | null = null;

const getAIClient = () => {
    if (!ai && process.env.API_KEY) {
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
};

// Check key and prompt if missing or forced
const checkAndGetKey = async (force: boolean = false): Promise<string> => {
    if ((window as any).aistudio) {
        const hasKey = await (window as any).aistudio.hasSelectedApiKey();
        if (force || !hasKey) {
            await (window as any).aistudio.openSelectKey();
        }
    }
    return process.env.API_KEY || "";
};

export const generateLore = async (nft: NFTData): Promise<string> => {
    const client = getAIClient();
    
    if (!client) {
        return "API Key not found. Please check your configuration to enable AI lore generation.";
    }

    const prompt = `
    You are a mystical historian for the "VOart Origami" universe.
    Write a short, enigmatic lore entry (max 75 words) for an artifact with these properties:
    - Name: ${nft.id}
    - Class: ${nft.subClass} (${nft.rarityClass})
    - Material: ${nft.material}
    - Folding Technique: ${nft.foldingTechnique}
    - Aura: ${nft.aura}
    - Color: ${nft.color}
    - Essence: "${nft.description}"

    The tone should be ancient, technological yet organic, and slightly poetic.
    `;

    try {
        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text || "The archives are silent regarding this artifact.";
    } catch (error) {
        console.error("Error generating lore:", error);
        return "Communication with the VOart archives was interrupted.";
    }
};

const fetchImageAsBase64 = async (url: string): Promise<string> => {
  try {
    const resolvedUrl = resolveIpfsUrl(url);
    const response = await fetch(resolvedUrl, { mode: 'cors' });
    if (!response.ok) throw new Error("Failed to fetch image");
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        resolve(base64.split(',')[1]);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (e) {
    console.error("Failed to fetch image for AI service:", e);
    if (e instanceof Error) throw e;
    throw new Error(String(e));
  }
};

export const generateVeoVideo = async (nft: NFTData): Promise<string> => {
    let apiKey = await checkAndGetKey();

    const execute = async (key: string) => {
        const client = new GoogleGenAI({ apiKey: key });
        const imageBase64 = await fetchImageAsBase64(nft.imageUrl);
        const prompt = `Cinematic timelapse transformation. A flat sheet of ${nft.color} ${nft.material} paper folds itself step-by-step into the complex 3D ${nft.subClass} vulture origami shown in the image. High quality, photorealistic, 4k.`;

        let operation = await client.models.generateVideos({
            model: 'veo-3.1-fast-generate-preview',
            prompt: prompt,
            image: {
                imageBytes: imageBase64,
                mimeType: 'image/jpeg', 
            },
            config: {
                numberOfVideos: 1,
                resolution: '720p',
                aspectRatio: '16:9'
            }
        });

        while (!operation.done) {
            await new Promise(resolve => setTimeout(resolve, 5000));
            operation = await client.operations.getVideosOperation({operation: operation});
        }
        
        if (operation.error) {
            throw new Error(`${(operation.error as any).message || "Video generation failed"}`);
        }

        const videoUri = (operation.response as any)?.generatedVideos?.[0]?.video?.uri;
        if (!videoUri) throw new Error("No video URI returned");

        const videoResponse = await fetch(`${videoUri}&key=${key}`);
        const videoBlob = await videoResponse.blob();
        return URL.createObjectURL(videoBlob);
    }

    try {
        return await execute(apiKey);
    } catch (error: any) {
        // Handle Permission Denied (403) by forcing key re-selection
        if (error.toString().includes('403') || error.toString().includes('PERMISSION_DENIED')) {
             if ((window as any).aistudio) {
                console.warn("403 Permission Denied. Requesting new key...");
                await checkAndGetKey(true);
                // Retry with refreshed environment key
                return await execute(process.env.API_KEY || apiKey);
             }
        }
        console.error("Veo Generation Error:", error);
        if (error instanceof Error) throw error;
        throw new Error(`Veo generation failed: ${String(error)}`);
    }
};

export const generateOrigamiImage = async (base64Image: string): Promise<string> => {
    let apiKey = await checkAndGetKey();
    
    const execute = async (key: string) => {
        const client = new GoogleGenAI({ apiKey: key });
        const prompt = `Transform this image into a stunning origami artwork. The subject should appear as if intricately folded from colorful origami paper. High detail, photorealistic paper texture, studio lighting.`;

        const response = await client.models.generateContent({
            model: 'gemini-3-pro-image-preview',
            contents: {
                parts: [
                    { text: prompt },
                    {
                        inlineData: {
                            data: base64Image,
                            mimeType: 'image/jpeg', 
                        },
                    },
                ],
            },
            config: {
                imageConfig: {
                    aspectRatio: "1:1",
                    imageSize: "1K"
                }
            }
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
                const base64EncodeString: string = part.inlineData.data;
                return `data:image/png;base64,${base64EncodeString}`;
            }
        }
        throw new Error("No image data found in response");
    }

    try {
        return await execute(apiKey);
    } catch (error: any) {
        // Handle Permission Denied (403) by forcing key re-selection
        if (error.toString().includes('403') || error.toString().includes('PERMISSION_DENIED')) {
             if ((window as any).aistudio) {
                console.warn("403 Permission Denied. Requesting new key...");
                await checkAndGetKey(true);
                // Retry with refreshed environment key
                return await execute(process.env.API_KEY || apiKey);
             }
        }
        console.error("Origami Studio Error:", error);
        if (error instanceof Error) throw error;
        throw new Error(`Origami generation failed: ${String(error)}`);
    }
};
