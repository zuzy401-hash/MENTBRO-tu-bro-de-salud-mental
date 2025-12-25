export enum ViewState {
  LANDING = 'LANDING',
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  DASHBOARD = 'DASHBOARD',
  AI_THERAPIST = 'AI_THERAPIST',
  EMERGENCY = 'EMERGENCY',
  SPECIALISTS = 'SPECIALISTS',
  LIBRARY = 'LIBRARY', 
  TESTS = 'TESTS', // New View
  PRICING = 'PRICING'
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface Specialist {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  image: string;
  price: number;
  available: boolean;
}

export interface Resource {
  id: string;
  title: string;
  author: string;
  category: string;
  abstract: string;
}

export interface Test {
  id: string;
  title: string;
  description: string;
  questions: { text: string; options: string[] }[];
}

export const TOPICS = [
  "Autismo", 
  "Adicciones", 
  "Depresión", 
  "Ansiedad", 
  "Duelo", 
  "Psicosomática",
  "Terapia de Pareja",
  "Terapia Familiar",
  "Salud Mental Empresas"
];