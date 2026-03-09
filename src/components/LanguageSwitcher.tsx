import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="text-white/90 hover:text-primary hover:bg-white/10 gap-2"
    >
      <Globe className="h-4 w-4" />
      <span className="font-medium">{language === 'ar' ? 'EN' : 'عربي'}</span>
    </Button>
  );
};

export default LanguageSwitcher;
