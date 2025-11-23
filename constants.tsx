import React from 'react';
import { ToolConfig } from './types';
import {
  IconCode,
  IconBusiness,
  IconEducation,
  IconYoutube,
  IconResume,
  IconImage,
  IconWriting
} from './components/Icons';

export const TOOLS: ToolConfig[] = [
  {
    id: 'code',
    name: 'Code Assistant',
    description: 'Explain, debug, and refactor code in any language.',
    icon: <IconCode className="w-6 h-6" />,
    systemPromptPrefix: 'You are an expert senior software engineer. Answer concisely and use Markdown code blocks.',
    modes: [
      { id: 'explain', label: 'Explain Code', placeholder: 'Paste the code you want explained...' },
      { id: 'debug', label: 'Find Bugs', placeholder: 'Paste the buggy code here...' },
      { id: 'refactor', label: 'Refactor / Optimize', placeholder: 'Paste code to clean up...' },
    ],
    options: [
      {
        id: 'language',
        label: 'Language',
        type: 'select',
        options: ['Auto-detect', 'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Rust', 'Go'],
        defaultValue: 'Auto-detect'
      }
    ]
  },
  {
    id: 'business',
    name: 'Business Builder',
    description: 'Generate startup ideas, SWOT analysis, and marketing copy.',
    icon: <IconBusiness className="w-6 h-6" />,
    systemPromptPrefix: 'You are a world-class business consultant and marketing expert. Use professional formatting.',
    modes: [
      { id: 'idea', label: 'Startup Idea', placeholder: 'Describe your interests or industry...' },
      { id: 'marketing', label: 'Marketing Copy', placeholder: 'Describe your product/service...' },
      { id: 'swot', label: 'SWOT Analysis', placeholder: 'Describe the company to analyze...' },
      { id: 'offer', label: 'Offer Creation', placeholder: 'What are you selling and to whom?' },
    ],
    options: []
  },
  {
    id: 'education',
    name: 'Study Assistant',
    description: 'Summarize notes, create quizzes, and simplify topics.',
    icon: <IconEducation className="w-6 h-6" />,
    systemPromptPrefix: 'You are an expert tutor. Adapt your language to the requested education level.',
    modes: [
      { id: 'summarize', label: 'Summarize Notes', placeholder: 'Paste your lecture notes here...' },
      { id: 'mcq', label: 'Generate MCQs', placeholder: 'Paste the topic material here...' },
      { id: 'flashcards', label: 'Create Flashcards', placeholder: 'Paste text to convert to flashcards...' },
      { id: 'explain', label: 'ELI5 (Explain Like I\'m 5)', placeholder: 'What topic is confusing you?' },
    ],
    options: [
      {
        id: 'level',
        label: 'Education Level',
        type: 'select',
        options: ['Elementary', 'High School', 'University', 'PhD'],
        defaultValue: 'University'
      }
    ]
  },
  {
    id: 'youtube',
    name: 'YouTube Studio',
    description: 'Generate titles, descriptions, scripts, and hooks.',
    icon: <IconYoutube className="w-6 h-6" />,
    systemPromptPrefix: 'You are a viral YouTube strategist. Focus on high CTR and retention.',
    modes: [
      { id: 'titles', label: 'Video Title Ideas', placeholder: 'What is your video about?' },
      { id: 'description', label: 'Description Generator', placeholder: 'Summarize the video content...' },
      { id: 'hook', label: 'Hook / Intro Script', placeholder: 'What is the video topic?' },
      { id: 'outline', label: 'Video Outline', placeholder: 'Topic and desired length...' },
    ],
    options: [
      {
        id: 'style',
        label: 'Video Style',
        type: 'select',
        options: ['Educational', 'Vlog', 'Tech Review', 'Entertainment', 'Gaming'],
        defaultValue: 'Educational'
      }
    ]
  },
  {
    id: 'resume',
    name: 'Resume Polisher',
    description: 'Optimize bullet points and write cover letters for ATS.',
    icon: <IconResume className="w-6 h-6" />,
    systemPromptPrefix: 'You are a professional career coach and HR expert specialized in ATS optimization.',
    modes: [
      { id: 'bullets', label: 'Improve Bullet Points', placeholder: 'Paste your current resume bullets...' },
      { id: 'summary', label: 'ATS Summary', placeholder: 'Paste your resume text...' },
      { id: 'coverLetter', label: 'Cover Letter', placeholder: 'Paste Job Description and your Resume...' },
    ],
    options: []
  },
  {
    id: 'image',
    name: 'Prompt Engineer',
    description: 'Craft detailed prompts for image generation models.',
    icon: <IconImage className="w-6 h-6" />,
    systemPromptPrefix: 'You are an expert prompt engineer for Midjourney, DALL-E 3, and Stable Diffusion. Output ONLY the prompt code block.',
    modes: [
      { id: 'logo', label: 'Logo Design', placeholder: 'Brand name and industry...' },
      { id: 'mockup', label: 'Product Mockup', placeholder: 'Describe the product...' },
      { id: 'illustration', label: 'Illustration', placeholder: 'Describe the scene...' },
      { id: 'photoreal', label: 'Photorealistic', placeholder: 'Describe the subject...' },
    ],
    options: [
      {
        id: 'mood',
        label: 'Mood/Style',
        type: 'text',
        defaultValue: 'Cinematic, 8k, highly detailed'
      }
    ]
  },
  {
    id: 'writing',
    name: 'Writing Studio',
    description: 'Write blogs, emails, captions, and creative scripts.',
    icon: <IconWriting className="w-6 h-6" />,
    systemPromptPrefix: 'You are a versatile professional writer.',
    modes: [
      { id: 'blog', label: 'Blog Post Outline', placeholder: 'Topic and keywords...' },
      { id: 'caption', label: 'Social Media Caption', placeholder: 'What is the post about?' },
      { id: 'email', label: 'Professional Email', placeholder: 'Who are you emailing and why?' },
      { id: 'script', label: 'Video/Dialogue Script', placeholder: 'Characters and scenario...' },
    ],
    options: [
      {
        id: 'tone',
        label: 'Tone',
        type: 'select',
        options: ['Professional', 'Casual', 'Humorous', 'Urgent', 'Empathetic'],
        defaultValue: 'Professional'
      }
    ]
  },
];