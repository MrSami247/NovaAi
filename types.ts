import React from 'react';

export type ToolId = 
  | 'dashboard' 
  | 'code' 
  | 'business' 
  | 'education' 
  | 'youtube' 
  | 'resume' 
  | 'image' 
  | 'writing'
  | 'contact';

export interface ToolMode {
  id: string;
  label: string;
  placeholder: string;
}

export interface ToolOption {
  id: string;
  label: string;
  type: 'select' | 'text';
  options?: string[]; // For select type
  defaultValue?: string;
}

export interface ToolConfig {
  id: ToolId;
  name: string;
  description: string;
  icon: React.ReactNode;
  modes: ToolMode[];
  options: ToolOption[]; // Additional inputs like Language, Tone, etc.
  systemPromptPrefix: string;
}

export interface Message {
  role: 'user' | 'model';
  content: string;
  isError?: boolean;
}