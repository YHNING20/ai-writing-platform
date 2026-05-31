export interface AIModel {
  id: string;
  name: string;
  company: string;
  group: string;
  description: string;
  price: string;
  priceValue: number;
  isFree: boolean;
  color: string;
  capabilities: string[];
  useCount?: number;
}

// Short story or script template
export interface CreationTemplate {
  id: string;
  title: string;
  description: string;
  type: 'short-story' | 'script'; // 短篇 or 剧本
  category: string;
  tags: string[];
  wordRange: string;
  icon: string;
  color: string;
  usageCount: number;
  // Pre-filled prompts for each creation step
  stepPrompts: {
    concept: string;   // Step 1 prompt
    outline: string;   // Step 2 prompt
    characters: string; // Step 3 prompt
    content: string;   // Step 4 prompt
    polish: string;    // Step 5 prompt
  };
}

// Studio editor for direct submission
export interface Studio {
  id: string;
  studioName: string;
  type: 'short-story' | 'script' | 'both';
  editorName: string;
  email: string;
  wechat?: string;
  price: string;
  requirements: string;
  status: 'urgent' | 'active' | 'paused';
  responseTime: string;
  avatar?: string;
  totalReceived?: number;
  wordCountK: string;  // e.g. "k500"
  settlement: string;  // "立结" | "月结" | "周结"
  tags: string[];       // e.g. ["言情", "悬疑", "番茄分"]
  note: string;         // e.g. "长期缺稿，欢迎投稿"
}

export interface WritingTip {
  id: string;
  title: string;
  summary: string;
  link: string;
}

export interface Submission {
  id: string;
  title: string;
  studioName: string;
  editorName: string;
  submitDate: string;
  status: 'pending' | 'reviewing' | 'accepted' | 'rejected';
  wordCount: number;
}

export interface UserStats {
  totalWords: number;
  totalSubmissions: number;
  acceptanceRate: number;
  daysActive: number;
  draftsCount: number;
}

export interface DraftItem {
  id: string;
  title: string;
  preview: string;
  updatedAt: string;
  wordCount: number;
  modelUsed: string;
  templateId?: string;
}

// Creation wizard state
export interface CreationState {
  templateId: string;
  currentStep: number; // 0-4
  concept: string;     // 标题+一句话梗概
  outline: OutlineItem[];
  characters: CharacterCard[];
  content: ContentSection[];
  polished: boolean;
}

export interface OutlineItem {
  id: string;
  title: string;
  summary: string;
  wordTarget: number;
}

export interface CharacterCard {
  id: string;
  name: string;
  role: string;
  personality: string;
  motivation: string;
  relationship: string;
}

export interface ContentSection {
  id: string;
  outlineId: string;
  title: string;
  content: string;
  wordCount: number;
}

export interface Notification {
  id: string;
  userName: string;
  workTitle: string;
  studioName: string;
  timestamp: number;
}
