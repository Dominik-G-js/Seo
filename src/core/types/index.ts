export interface GeneratedContent {
  title: string;
  description: string;
  seoKeywords: string[];
  metaDescription: string;
}

export interface ProductInput {
  name: string;
  category: string;
  features: string[];
  tone?: string;
  language?: string;
  model?: string;
}

export interface BulkResultItem {
  row: number;
  input: ProductInput;
  content?: GeneratedContent;
  error?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
}
