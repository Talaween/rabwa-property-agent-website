'use client'
import { useLanguage } from '@/contexts/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'
import { Menu, X, Phone } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import logo from '@/assets/logo.jpg'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/utilities/ui'

interface HeaderProps {
  top: number
}
const Header = ({ top }: HeaderProps) => {
  const { t, dir } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = usePathname()

  const navItems = [
    { href: '/', labelAr: 'الرئيسية', labelEn: 'Home' },
    { href: '/for-sale', labelAr: 'عقارات للبيع', labelEn: 'For Sale' },
    { href: '/for-rent', labelAr: 'عقارات للإيجار', labelEn: 'To Let' },
    { href: '/about', labelAr: 'من نحن', labelEn: 'About Us' },
    { href: '/contact', labelAr: 'تواصل معنا', labelEn: 'Contact' },
  ]

  const isActive = (href: string) => location === href

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-navy text-white shadow-lg top-${Math.round(top / 4)}`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image src={logo} alt="Rabwet Amman" className="h-[80px] w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" dir={dir}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 text-sm font-medium transition-colors rounded-md ${
                  isActive(item.href)
                    ? 'text-primary bg-white/10'
                    : 'text-white/90 hover:text-primary hover:bg-white/5'
                }`}
              >
                {t(item.labelAr, item.labelEn)}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher />
            <a href="tel:+962770424744">
              <Button variant="default" className="gap-2">
                <Phone className="h-4 w-4" />
                <span>{t('اتصل بنا', 'Call Us')}</span>
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2 text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white/10" dir={dir}>
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-3 text-sm font-medium rounded-md ${
                    isActive(item.href)
                      ? 'text-primary bg-white/10'
                      : 'text-white/90 hover:text-primary hover:bg-white/5'
                  }`}
                >
                  {t(item.labelAr, item.labelEn)}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-4 mt-4 px-4">
              <LanguageSwitcher />
              <a href="tel:+962770424744" className="flex-1">
                <Button variant="default" className="w-full gap-2">
                  <Phone className="h-4 w-4" />
                  <span>{t('اتصل بنا', 'Call Us')}</span>
                </Button>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
