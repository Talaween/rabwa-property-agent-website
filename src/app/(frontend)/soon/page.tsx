'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import { Wrench, Clock, Mail, Phone } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const SoonPage = () => {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8 text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Wrench className="h-10 w-10 text-primary" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t('جاري الصيانة', 'Under Maintenance')}
          </h1>

          <p className="text-muted-foreground text-lg mb-8">
            {t(
              'نحن نقوم حاليًا بإجراء بعض التحديثات على الموقع. نعتذر عن الإزعاج وسنعود قريبًا!',
              "We are currently performing some updates on our website. Sorry for the inconvenience. We'll be back soon!",
            )}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <div className="flex items-center justify-center gap-2 bg-secondary p-3 rounded-lg">
              <Clock className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                {t('متاحون 24/7', 'Available 24/7')}
              </span>
            </div>

            <div className="flex items-center justify-center gap-2 bg-secondary p-3 rounded-lg">
              <Mail className="h-5 w-5 text-primary" />
              <a
                href="mailto:info@rabwet-amman.com"
                className="text-sm text-muted-foreground hover:text-primary"
              >
                info@rabwet-amman.com
              </a>
            </div>

            <div className="flex items-center justify-center gap-2 bg-secondary p-3 rounded-lg">
              <Phone className="h-5 w-5 text-primary" />
              <a
                href="tel:+962770424744"
                className="text-sm text-muted-foreground hover:text-primary"
                dir="ltr"
              >
                +962 7 7042 4744
              </a>
            </div>
          </div>
        </div>

        <div className="bg-secondary p-6 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {t('ربوة عمان للعقارات', 'Rabwet Amman Real Estate')}.{' '}
            {t('جميع الحقوق محفوظة', 'All rights reserved')}.
          </p>
        </div>
      </div>
    </div>
  )
}

export default SoonPage
