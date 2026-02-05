
// Fix: Removed self-import of Studio which caused a conflict with the enum declaration.
export enum Studio {
  Image = 'Image',
  Video = 'Video',
  PromptLab = 'PromptLab',
  Audio = 'Audio',
  Recording = 'Recording',
}

export type ImageMode = 'Generate' | 'Edit' | 'Variations' | 'Upscale' | 'Reference' | 'Outpaint';
// export type ReferenceType = 'FACE' | 'BACKGROUND'; // Removed for Dual Reference

export interface ImageHistoryItem {
  id: string;
  prompt: string;
  generatedImageId: string;
  originalImageId?: string; // For Edit/Inpaint/etc.
  characterReferenceImageId?: string; // For Reference mode character
  backgroundReferenceImageId?: string; // For Reference mode background
  templateReferenceImageId?: string; // For Reference mode template
  settings: {
    mode: ImageMode;
    aspectRatio: string;
    activeCheatKeys: string[];
    noGuard: boolean;
    enhanceBackground: boolean;
    removeBackground: boolean;
    creativity: number;
    // referenceType: ReferenceType; // Removed for Dual Reference
    isProMode?: boolean;
    isInpaintMode?: boolean; // Added to track inpaint state within Edit mode
    imageResolution?: string; // Added for resolution control in Outpaint
  };
}

export interface VideoHistoryItem {
    id: string;
    prompt: string;
    videoId: string;
    thumbnailId?: string;
    settings: {
        model: string;
        aspectRatio: string;
        resolution: string;
        noGuard: boolean;
        isProMode?: boolean;
        prioritizeFreedom?: boolean;
        removeBackground?: boolean; // Added for video transparency
    };
}

export interface Attachment {
    url: string;
    type: string;
    name?: string;
    fileId?: string; // Added for persistence in IndexedDB
}

export interface ChatMessage {
    role: 'user' | 'model';
    text: string;
    imageUrls?: string[]; // Deprecated, kept for backward compatibility
    attachments?: Attachment[]; // New field to support various file types (video, etc.)
    generatedImageId?: string; // ID for model-generated images stored in DB
    sources?: Array<{ title: string; uri: string }>;
}

export interface ChatSession {
    id: string;
    name: string;
    model?: string; // Added model field to persist selected model
    messages: ChatMessage[];
}

export interface Speaker {
    name: string;
    delivery: string;
    dialogue: string;
    voice: string;
}

export interface AudioHistoryItem {
    id: string;
    script?: string; // New field for smart mode
    speakers?: [Speaker, Speaker]; // Kept for backward compatibility
    audioId: string;
}

// For ImageStudioData
export type CheatKeyCategory = 
  | "감독 스타일"
  | "카메라 & 렌즈"
  | "예술 스타일 / 매체"
  | "만화/애니메이션 스타일"
  | "카툰 / 웹툰 / 그래픽노블 스타일"
  | "플래시 스타일"
  | "장르 / 테마"
  | "인물 유형"
  | "체형 & 외형"
  | "헤어스타일"
  | "패션 & 의상"
  | "피사체 디테일 / 재질"
  | "다중 인물 & 군중"
  | "환경 / 배경"
  | "날씨 & 분위기"
  | "표정 & 행동"
  | "디테일 & 사실성"
  | "질감 & 쉐이딩"
  | "조명 & 시간"
  | "샷 & 구도";


export interface CheatKey {
    id: string;
    label: string;
    prompt: string;
    description: string;
    aspectRatioGroup?: '9:16' | '16:9' | '4:3' | '3:4';
}

export interface CheatKeyCategoryData {
    [category: string]: CheatKey[];
};

export interface ComboTip {
    id: string;
    title: string;
    description: string;
    keys: string[];
}
