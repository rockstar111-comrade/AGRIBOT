import { Globe } from "lucide-react";

interface LanguageSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  return (
    <div className="relative inline-flex items-center group">
      <Globe className="absolute left-3 w-4 h-4 text-gray-500 group-hover:text-primary transition-colors" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-9 pr-4 py-2 rounded-lg bg-white border border-gray-200 text-sm font-medium text-gray-700 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 shadow-sm appearance-none cursor-pointer hover:border-gray-300 transition-all"
      >
        <option value="en">English (English)</option>
        <option value="te">తెలుగు (Telugu)</option>
        <option value="hi">हिंदी (Hindi)</option>
      </select>
    </div>
  );
}
