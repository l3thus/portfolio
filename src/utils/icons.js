/* portfolioData.js içinde string olarak yazılan ikon adlarını pixelarticons
 * bileşenlerine eşler. Tüm ikonlar tek renk, 24×24 piksel ızgarasında uyumludur. */
import { createElement } from 'react';
import {
  Apple,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Camera,
  Card,
  Check,
  ChevronLeft,
  ChevronRight,
  Close,
  Code,
  Copy,
  Crown,
  Download,
  Expand,
  ExternalLink,
  Folder,
  Gamepad,
  Github,
  Heart,
  Image,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Monitor,
  Moon,
  Music,
  Phone,
  Play,
  Refresh,
  Sliders,
  Sofa,
  Sparkles,
  Star,
  Target,
  Terminal,
  Trash,
  Trophy,
  Video,
  Volume2,
  VolumeX,
} from 'pixelarticons/react';

function wrap(IconComponent) {
  return function PixelIcon({ size = 20, className = '', ...rest }) {
    return createElement(IconComponent, {
      width: size,
      height: size,
      className: `shrink-0 ${className}`,
      'aria-hidden': 'true',
      ...rest,
    });
  };
}

export const icons = {
  // portfolioData.js eşleşmeleri
  Code2: wrap(Code),
  Camera: wrap(Camera),
  Gamepad2: wrap(Gamepad),
  Sofa: wrap(Sofa),
  Mail: wrap(Mail),
  Phone: wrap(Phone),
  Spade: wrap(Card),
  Crosshair: wrap(Target),
  Sparkles: wrap(Sparkles),
  Github: wrap(Github),
  Linkedin: wrap(Linkedin),
  Instagram: wrap(Instagram),

  // Arayüz & konsol ikonları
  Apple: wrap(Apple),
  ArrowLeft: wrap(ArrowLeft),
  ArrowRight: wrap(ArrowRight),
  Check: wrap(Check),
  ChevronLeft: wrap(ChevronLeft),
  ChevronRight: wrap(ChevronRight),
  Close: wrap(Close),
  Copy: wrap(Copy),
  Crown: wrap(Crown),
  Download: wrap(Download),
  Expand: wrap(Expand),
  ExternalLink: wrap(ExternalLink),
  Folder: wrap(Folder),
  GraduationCap: wrap(BookOpen),
  Heart: wrap(Heart),
  Image: wrap(Image),
  MapPin: wrap(MapPin),
  Monitor: wrap(Monitor),
  Moon: wrap(Moon),
  Music: wrap(Music),
  Play: wrap(Play),
  Refresh: wrap(Refresh),
  Sliders: wrap(Sliders),
  Star: wrap(Star),
  Terminal: wrap(Terminal),
  Trash: wrap(Trash),
  Trophy: wrap(Trophy),
  Video: wrap(Video),
  Volume2: wrap(Volume2),
  VolumeX: wrap(VolumeX),
};

export function getIcon(name) {
  return icons[name] || icons.Sparkles;
}
