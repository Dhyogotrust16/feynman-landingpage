
export interface Step {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface SimulationMessage {
  role: 'user' | 'ai';
  content: string;
}
