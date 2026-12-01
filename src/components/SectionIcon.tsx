import {
  Award,
  Briefcase,
  Code2,
  Cpu,
  FileBadge2,
  GraduationCap,
  Mail,
  Sparkles,
  Users,
} from 'lucide-react';
import { SectionId } from '../types/portfolio';

interface SectionIconProps {
  id: SectionId;
  className?: string;
}

export function SectionIcon({ id, className = 'w-4 h-4' }: SectionIconProps) {
  switch (id) {
    case 'about':
      return <Sparkles className={`${className} text-cyber-cyan`} />;
    case 'experience':
      return <Briefcase className={`${className} text-cyber-pink`} />;
    case 'skills':
      return <Code2 className={`${className} text-cyber-yellow`} />;
    case 'projects':
      return <Cpu className={`${className} text-cyber-lime`} />;
    case 'education':
      return <GraduationCap className={`${className} text-purple-400`} />;
    case 'certifications':
      return <FileBadge2 className={`${className} text-cyber-cyan`} />;
    case 'leadership':
      return <Users className={`${className} text-cyber-pink`} />;
    case 'awards':
      return <Award className={`${className} text-cyber-yellow`} />;
    case 'contact':
      return <Mail className={`${className} text-cyber-cyan`} />;
  }
}
