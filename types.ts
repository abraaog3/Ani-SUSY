
export interface FormData {
  nome: string;
  // Added optional fields for 'pessoas' and 'confirma' to support variations in usage across different components
  pessoas?: string;
  confirma?: string;
  observacao: string;
}

export interface UserResponse extends FormData {
  timestamp: string;
  // Expanded 'confirma' to support 'nao' response, and explicitly added 'pessoas' to resolve missing property errors
  confirma: 'sim' | 'nao';
  pessoas?: string;
}

export type Page = 'home' | 'login' | 'admin';
