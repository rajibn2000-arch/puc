import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAdmin } from "@/contexts/AdminContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Settings, LogOut, User, Shield } from "lucide-react";

interface HeaderProps {
  currentView: 'user' | 'admin';
  onViewChange: (view: 'user' | 'admin') => void;
}

export const Header = ({ currentView, onViewChange }: HeaderProps) => {
  const { t } = useLanguage();
  const { isLoggedIn, logout } = useAdmin();

  return (
    <header className="bg-gradient-primary shadow-custom-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-white">
              {t('app.title')}
            </h1>
            
            <div className="flex items-center gap-2">
              <Button
                variant={currentView === 'user' ? 'secondary' : 'ghost'}
                onClick={() => onViewChange('user')}
                className={currentView === 'user' ? '' : 'text-white hover:bg-white/20'}
                size="sm"
              >
                <User className="h-4 w-4 mr-2" />
                {t('user.panel')}
              </Button>
              
              <Button
                variant={currentView === 'admin' ? 'secondary' : 'ghost'}
                onClick={() => onViewChange('admin')}
                className={currentView === 'admin' ? '' : 'text-white hover:bg-white/20'}
                size="sm"
              >
                <Shield className="h-4 w-4 mr-2" />
                {t('admin.panel')}
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            
            {isLoggedIn && currentView === 'admin' && (
              <Button
                variant="ghost"
                onClick={logout}
                className="text-white hover:bg-white/20"
                size="sm"
              >
                <LogOut className="h-4 w-4 mr-2" />
                {t('admin.logout')}
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};