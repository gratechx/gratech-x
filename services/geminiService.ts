
import { LiveServerMessage, Modality, Schema, Type } from "@google/genai";
import { logger } from "./loggerService";
import { toastService } from "./toastService";
import { monitoringService } from "./monitoringService";
import { GeminiConfig, Message, MessageType, AppMode } from "../types";

const BASE_URL = localStorage.getItem('gratech_backend_url') || 'http://localhost:8000';

// Helper to get headers
const getHeaders = () => {
    const apiKey = localStorage.getItem('gratech_gemini_api_key') || process.env.API_KEY || '';
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
    };
};

export const generateText = async (
    prompt: string | Array<any>,
    model: string = 'gemini-2.5-flash',
    config?: Partial<GeminiConfig>
): Promise<string> => {
    const startTime = Date.now();
    const endpoint = `${BASE_URL}/api/v1/chat`;

    try {
        logger.info(`Sending request to Backend: ${model}`, "GeminiService");
        
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({
                model: model,
                messages: typeof prompt === 'string' ? [{ role: 'user', content: prompt }] : prompt,
                config: config
            })
        });

        if (!response.ok) {
            const err = await response.json();
            throw new Error(err.detail || 'Backend request failed');
        }

        const data = await response.json();
        
        const latency = Date.now() - startTime;
        monitoringService.logRequest(model, latency, data.usage?.total_tokens || 0, false);

        return data.content || data.response || "No response content";

    } catch (error: any) {
        logger.error("Backend Generation Failed", "GeminiService", error);
        toastService.error(`Generation Failed: ${error.message}`);
        monitoringService.logRequest(model, Date.now() - startTime, 0, true);
        throw error;
    }
};

export const generateJSON = async <T>(
    prompt: string,
    schema: Schema,
    model: string = 'gemini-2.5-flash'
): Promise<T> => {
    const startTime = Date.now();
    const endpoint = `${BASE_URL}/api/v1/chat`; // Reusing chat endpoint with json format param

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({
                model: model,
                messages: [{ role: 'user', content: prompt }],
                response_format: { type: 'json_object', schema: schema }
            })
        });

        if (!response.ok) throw new Error('Backend JSON request failed');
        const data = await response.json();
        
        monitoringService.logRequest(model, Date.now() - startTime, data.usage?.total_tokens || 0, false);
        
        // Handle potentially wrapped JSON content string
        const content = data.content || data.response;
        return typeof content === 'string' ? JSON.parse(content) : content;

    } catch (error: any) {
        logger.error("JSON Generation Failed", "GeminiService", error);
        throw error;
    }
};

export const generateImage = async (
  prompt: string,
  aspectRatio: string = '1:1',
  imageSize: string = '1K',
  isNanoBanana: boolean = false
): Promise<string[]> => {
    const endpoint = `${BASE_URL}/api/v1/image/generation`;
    
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({
                prompt,
                model: isNanoBanana ? 'gemini-2.5-flash-image' : 'gemini-3-pro-image-preview',
                aspect_ratio: aspectRatio,
                size: imageSize
            })
        });

        if (!response.ok) throw new Error('Image generation failed');
        const data = await response.json();
        
        monitoringService.logRequest('image-gen', 0, 0, false);
        return data.images || []; // Expecting array of base64 strings or URLs

    } catch (error: any) {
        logger.error("Image Generation Failed", "GeminiService", error);
        toastService.error(error.message);
        return [];
    }
};

export const generateVideo = async (prompt: string, imageUrl?: string): Promise<string> => {
    const endpoint = `${BASE_URL}/api/v1/video/generation`;
    
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({
                prompt,
                image: imageUrl, // Backend should handle base64 parsing
                model: 'veo-3.1-fast-generate-preview'
            })
        });

        if (!response.ok) throw new Error('Video generation failed');
        const data = await response.json();
        
        monitoringService.logRequest('veo-video', 0, 0, false);
        return data.video_uri || ''; 

    } catch (error: any) {
        logger.error("Video Generation Failed", "GeminiService", error);
        toastService.error(error.message);
        throw error;
    }
};

export const generateSpeech = async (text: string, voice: string = 'Kore'): Promise<ArrayBuffer> => {
    const endpoint = `${BASE_URL}/api/v1/audio/speech`;
    
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({ text, voice })
        });

        if (!response.ok) throw new Error('TTS failed');
        const arrayBuffer = await response.arrayBuffer();
        return arrayBuffer;

    } catch (error: any) {
        logger.error("TTS Failed", "GeminiService", error);
        throw error;
    }
};

export const groundingSearch = async (query: string, type: 'search' | 'maps'): Promise<{text: string, chunks: any[]}> => {
    // Calling the chat endpoint but requesting tools
    const endpoint = `${BASE_URL}/api/v1/chat`; 
    
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({
                messages: [{ role: 'user', content: query }],
                model: 'gemini-2.5-flash',
                tools: type === 'search' ? ['googleSearch'] : ['googleMaps']
            })
        });

        const data = await response.json();
        return {
            text: data.content,
            chunks: data.grounding_chunks || []
        };
    } catch (error) {
        logger.error("Grounding Search Failed", "GeminiService", error);
        throw error;
    }
};

// --- LIVE SESSION VIA WEBSOCKET ---

interface LiveSessionCallbacks {
  onOpen: () => void;
  onMessage: (msg: LiveServerMessage) => void;
  onError: (error: any) => void;
  onClose: () => void;
}

export const connectLive = async (callbacks: LiveSessionCallbacks) => {
    logger.info("Initializing WebSocket Live Connection to Backend", "GeminiService:Live");
    
    // Convert http(s) to ws(s)
    const wsProtocol = BASE_URL.startsWith('https') ? 'wss' : 'ws';
    const wsUrl = BASE_URL.replace(/^http(s)?/, wsProtocol) + '/api/v1/ws/live';

    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
        logger.info("Backend WebSocket Connected", "GeminiService:Live");
        callbacks.onOpen();
    };

    socket.onmessage = async (event) => {
        try {
            // Backend sends raw binary or JSON? 
            // Assuming backend proxies the JSON structure of Gemini Live API
            const data = JSON.parse(event.data);
            callbacks.onMessage(data as LiveServerMessage);
        } catch (e) {
            console.error("Failed to parse WS message", e);
        }
    };

    socket.onerror = (error) => {
        logger.error("WebSocket Error", "GeminiService:Live", error);
        callbacks.onError(error);
    };

    socket.onclose = () => {
        logger.info("WebSocket Closed", "GeminiService:Live");
        callbacks.onClose();
    };

    // Return a mock session object that sends data over WS
    return {
        sendRealtimeInput: (input: { media: { data: string; mimeType: string } }) => {
            if (socket.readyState === WebSocket.OPEN) {
                socket.send(JSON.stringify({
                    realtime_input: {
                        media_chunks: [{
                            mime_type: input.media.mimeType,
                            data: input.media.data
                        }]
                    }
                }));
            }
        },
        sendToolResponse: (response: any) => {
             if (socket.readyState === WebSocket.OPEN) {
                socket.send(JSON.stringify({ tool_response: response }));
             }
        },
        close: () => socket.close()
    };
};

export const sendMessage = async (
    text: string,
    mode: AppMode,
    history: Message[],
    files?: {data: string, mimeType: string}[]
): Promise<Message> => {
    const model = mode === AppMode.CHAT_FAST ? 'gemini-2.5-flash' : 'gemini-3-pro-preview';
    const content = await generateText(text, model);
    
    return {
        id: Date.now().toString(),
        createdAt: new Date(),
        timestamp: new Date(),
        sender: 'agent',
        role: 'assistant',
        text: content,
        content: { text: content },
        status: 'delivered',
        context: { model: model, tokens: { prompt: 0, completion: 0, total: 0 }},
        type: MessageType.TEXT
    };
};
