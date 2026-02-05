declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      selectApiKey: () => Promise<void>;
    };
  }
}

export {};
