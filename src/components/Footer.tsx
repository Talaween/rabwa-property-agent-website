'use client'
import { useLanguage } from '@/contexts/LanguageContext'
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react'
import logo from '@/assets/logo.jpg'
import Image from 'next/image'
import Link from 'next/link'

const Footer = () => {
  const { t, dir } = useLanguage()

  return (
    <footer className="bg-navy text-white" dir={dir}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & About */}
          <div className="space-y-4">
            <Image src={logo} alt="Rabwet Amman" className="h-36 w-auto" />
            <p className="text-white/70 text-sm leading-relaxed">
              {t(
                'خبراء التسويق العقاري في الأردن. نقدم خدمات البيع والشراء والإيجار والاستشارات العقارية بأعلى معايير الجودة والاحترافية.',
                'Real estate marketing experts in Jordan. We provide sales, purchase, rental, and real estate consulting services with the highest standards of quality and professionalism.',
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-primary font-semibold mb-4">{t('روابط سريعة', 'Quick Links')}</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-white/70 hover:text-primary text-sm transition-colors"
                >
                  {t('الرئيسية', 'Home')}
                </Link>
              </li>
              <li>
                <Link
                  href="/for-sale"
                  className="text-white/70 hover:text-primary text-sm transition-colors"
                >
                  {t('عقارات للبيع', 'For Sale')}
                </Link>
              </li>
              <li>
                <Link
                  href="/for-rent"
                  className="text-white/70 hover:text-primary text-sm transition-colors"
                >
                  {t('عقارات للإيجار', 'To Let')}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-white/70 hover:text-primary text-sm transition-colors"
                >
                  {t('من نحن', 'About Us')}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/70 hover:text-primary text-sm transition-colors"
                >
                  {t('تواصل معنا', 'Contact')}
                </Link>
              </li>
              <li>
                <Link
                  href="https://webmail.rabwet-amman.com"
                  className="text-white/70 hover:text-primary text-sm transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('البريد الإلكتروني', 'Email')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-primary font-semibold mb-4">{t('خدماتنا', 'Our Services')}</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li>{t('بيع العقارات', 'Property Sales')}</li>
              <li>{t('شراء العقارات', 'Property Purchase')}</li>
              <li>{t('تأجير العقارات', 'Property Rental')}</li>
              <li>{t('استشارات عقارية', 'Real Estate Consulting')}</li>
              <li>{t('إدارة العقارات', 'Property Management')}</li>
              <li>{t('صيانة عامة', 'General Maintenance')}</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-primary font-semibold mb-4">{t('تواصل معنا', 'Contact Us')}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/70 text-sm">
                <Phone className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                <a
                  href="tel:+962770424744"
                  className="hover:text-primary transition-colors"
                  dir="ltr"
                >
                  +962 7 7042 4744
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70 text-sm">
                <Mail className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                <a
                  href="mailto:info@rabwet-amman.com"
                  className="hover:text-primary transition-colors"
                >
                  info@rabwet-amman.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70 text-sm">
                <MapPin className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                <span>
                  {t(
                    'عمان، الرابية - شارع عبدالله بن رواحه، عمارة ١٩',
                    'Amman, Rabieh - Abdullah Bin Rawaha St., Building 19',
                  )}
                </span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-white/70 hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-white/70 hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-white/70 hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-white/60 text-sm">
            {t(
              '© 2025 ربوة عمّان للعقارات. جميع الحقوق محفوظة.',
              '© 2024 Rabwet Amman Real Estate. All rights reserved.',
            )}
          </p>
          <Link href="https://arabcodecademy.com/" target="_blank">
            <p className="text-white/60 text-sm">
              {t(
                'تم تنفيذ هذا الموقع واستضافته من قبل الأكاديمية العربية للبرمجة',
                'Developed by Arab Code Academy',
              )}
            </p>
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
