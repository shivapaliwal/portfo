import {
  Award,
  Briefcase,
  Code2,
  Cpu,
  FileBadge2,
  Gamepad2,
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
      return <Sparkles className={`${className} text-mario-red`} />;
    case 'experience':
      return <Briefcase className={`${className} text-mario-brick`} />;
    case 'skills':
      return <Code2 className={`${className} text-amber-600`} />;
    case 'projects':
      return <Cpu className={`${className} text-mario-green`} />;
    case 'education':
      return <GraduationCap className={`${className} text-blue-700`} />;
    case 'certifications':
      return <FileBadge2 className={`${className} text-mario-red`} />;
    case 'leadership':
      return <Users className={`${className} text-emerald-700`} />;
    case 'awards':
      return <Award className={`${className} text-amber-600`} />;
    case 'contact':
      return <Mail className={`${className} text-mario-green`} />;
    case 'game':
      return <Gamepad2 className={`${className} text-white`} />;
  }
}
