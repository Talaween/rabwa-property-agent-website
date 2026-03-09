'use client'
import { useLanguage } from '@/contexts/LanguageContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import PropertyGrid from '@/components/PropertyGrid'
import {
  Phone,
  Mail,
  MapPin,
  Building,
  Key,
  Handshake,
  Wrench,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
} from 'lucide-react'
import heroImage from '@/assets/hero-amman.jpg'
import { useState } from 'react'
import { toast } from '@/hooks/use-toast'
import Link from 'next/link'
import Image from 'next/image'
import { Property } from '@/payload-types'

interface HomePageClientProps {
  featuredProperties: Property[]
}

const HomePageClient = ({ featuredProperties }: HomePageClientProps) => {
  const { t, language, dir } = useLanguage()
  const [email, setEmail] = useState('')

  const Arrow = language === 'ar' ? ArrowLeft : ArrowRight

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const result = await fetch('/api/subscribers', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
      }),
    })
    if (result.ok) {
      toast({
        title: t('تم الاشتراك بنجاح!', 'Successfully subscribed!'),
        description: t(
          'شكراً لاشتراكك في نشرتنا الإخبارية.',
          'Thank you for subscribing to our newsletter.',
        ),
      })
      setEmail('')
    } else {
      toast({
        title: t('حدث خطأ!', 'An error occurred!'),
        description: t(
          'حدث خطأ أثناء الاشتراك في نشرتنا الإخبارية.',
          'An error occurred while subscribing to our newsletter.',
        ),
      })
    }
  }

  const services = [
    {
      icon: Building,
      titleAr: 'بيع العقارات',
      titleEn: 'Property Sales',
      descAr: 'نساعدك في بيع عقارك بأفضل سعر',
      descEn: 'We help you sell your property at the best price',
    },
    {
      icon: Key,
      titleAr: 'شراء العقارات',
      titleEn: 'Property Purchase',
      descAr: 'نجد لك العقار المناسب لاحتياجاتك',
      descEn: 'We find the right property for your needs',
    },
    {
      icon: Handshake,
      titleAr: 'تأجير العقارات',
      titleEn: 'Property Rental',
      descAr: 'خدمات تأجير شاملة ومميزة',
      descEn: 'Comprehensive and distinctive rental services',
    },
    {
      icon: Wrench,
      titleAr: 'إدارة العقارات',
      titleEn: 'Property Management',
      descAr: 'إدارة عقارك بأعلى معايير الجودة',
      descEn: 'Managing your property with the highest quality standards',
    },
  ]

  return (
    <div dir={dir}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image src={heroImage} alt="Amman Cityscape" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/50 to-navy/80" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center pt-20">
          <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight text-white">
              <span>{t('خبراء', 'Experts in')}</span>{' '}
              <span className="text-primary">{t('التسويق العقاري', 'Real Estate Marketing')}</span>
              <br />
              <span className="mt-4 block">{t('في الأردن', 'in Jordan')}</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto">
              {t(
                'نقدم لكم أفضل الخدمات العقارية في عمّان: بيع، شراء، إيجار، واستشارات عقارية متخصصة',
                'We offer the best real estate services in Amman: sales, purchase, rental, and specialized consulting',
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link href="/for-sale">
                <Button variant="hero" size="xl">
                  {t('تصفح العقارات', 'Browse Properties')}
                  <Arrow className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="hero-outline"
                  size="xl"
                  className="border-white/50 text-white hover:bg-white/10"
                >
                  {t('تواصل معنا', 'Contact Us')}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-primary rounded-full" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold gold-underline inline-block text-navy">
              {t('من نحن', 'About Us')}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mt-8">
              {t(
                'ربوة عمّان للعقارات هي شركة رائدة في مجال التسويق العقاري في الأردن. نتميز بخبرة واسعة تمتد لسنوات طويلة في سوق العقارات الأردني، ونقدم خدمات شاملة تتضمن البيع والشراء والتأجير والاستشارات العقارية.',
                'Rabwet Amman Real Estate is a leading real estate marketing company in Jordan. We pride ourselves on extensive experience spanning many years in the Jordanian real estate market, offering comprehensive services including sales, purchase, rental, and real estate consulting.',
              )}
            </p>
            <div className="flex flex-wrap justify-center gap-8 pt-8">
              {[
                { num: '500+', labelAr: 'عقار تم بيعه', labelEn: 'Properties Sold' },
                { num: '1000+', labelAr: 'عميل سعيد', labelEn: 'Happy Clients' },
                { num: '15+', labelAr: 'سنة خبرة', labelEn: 'Years Experience' },
              ].map((stat) => (
                <div key={stat.num} className="text-center">
                  <div className="text-4xl font-bold text-primary">{stat.num}</div>
                  <div className="text-muted-foreground">{t(stat.labelAr, stat.labelEn)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center gold-underline inline-block mb-12 text-navy">
            {t('خدماتنا', 'Our Services')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg border border-border hover:border-primary hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">
                  {t(service.titleAr, service.titleEn)}
                </h3>
                <p className="text-muted-foreground text-sm">{t(service.descAr, service.descEn)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold gold-underline inline-block text-navy">
                {t('عقارات مميزة', 'Featured Properties')}
              </h2>
              <p className="text-muted-foreground mt-4">
                {t(
                  'اكتشف أفضل العقارات المختارة لك',
                  'Discover the best properties selected for you',
                )}
              </p>
            </div>
            <Link href="/for-sale">
              <Button variant="outline">
                {t('عرض الكل', 'View All')}
                <Arrow className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <PropertyGrid properties={featuredProperties.slice(0, 3)} />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center gold-underline inline-block mb-12 text-navy">
            {t('لماذا تختارنا؟', 'Why Choose Us?')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {[
              {
                titleAr: 'خبرة واسعة',
                titleEn: 'Extensive Experience',
                descAr: 'أكثر من 15 عاماً في سوق العقارات الأردني',
                descEn: 'Over 15 years in the Jordanian real estate market',
              },
              {
                titleAr: 'فريق متخصص',
                titleEn: 'Specialized Team',
                descAr: 'نخبة من المستشارين العقاريين المحترفين',
                descEn: 'Elite professional real estate consultants',
              },
              {
                titleAr: 'أسعار منافسة',
                titleEn: 'Competitive Prices',
                descAr: 'نضمن لك أفضل الأسعار في السوق',
                descEn: 'We guarantee the best prices in the market',
              },
              {
                titleAr: 'خدمة عملاء متميزة',
                titleEn: 'Excellent Customer Service',
                descAr: 'نحن معك في كل خطوة من خطوات عملية الشراء',
                descEn: 'We are with you every step of the way',
              },
              {
                titleAr: 'شبكة واسعة',
                titleEn: 'Wide Network',
                descAr: 'علاقات قوية مع أفضل المطورين والملاك',
                descEn: 'Strong relationships with top developers and owners',
              },
              {
                titleAr: 'ضمان الجودة',
                titleEn: 'Quality Guarantee',
                descAr: 'جميع عقاراتنا مفحوصة ومضمونة',
                descEn: 'All our properties are inspected and guaranteed',
              },
            ].map((item, index) => (
              <div key={index} className="flex gap-4 p-4 bg-white rounded-lg">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1 text-foreground">
                    {t(item.titleAr, item.titleEn)}
                  </h3>
                  <p className="text-muted-foreground text-sm">{t(item.descAr, item.descEn)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-navy text-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold gold-underline inline-block mb-8">
                {t('تواصل معنا', 'Contact Us')}
              </h2>
              <p className="text-white/70 mb-8">
                {t(
                  'نحن هنا لمساعدتك في جميع احتياجاتك العقارية. لا تتردد في التواصل معنا.',
                  'We are here to help you with all your real estate needs. Do not hesitate to contact us.',
                )}
              </p>
              <div className="space-y-4">
                <a
                  href="tel:+962770424744"
                  className="flex items-center gap-4 text-white hover:text-primary transition-colors group"
                >
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60">{t('اتصل بنا', 'Call Us')}</div>
                    <div className="font-medium" dir="ltr">
                      +962 7 7042 4744
                    </div>
                  </div>
                </a>
                <a
                  href="mailto:info@rabwet-amman.com"
                  className="flex items-center gap-4 text-white hover:text-primary transition-colors group"
                >
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60">{t('راسلنا', 'Email Us')}</div>
                    <div className="font-medium">info@rabwet-amman.com</div>
                  </div>
                </a>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60">{t('موقعنا', 'Our Location')}</div>
                    <div className="font-medium">
                      {t(
                        'عمان، الرابية - شارع عبدالله بن رواحه، عمارة ١٩',
                        'Amman, Rabieh - Abdullah Bin Rawaha St., Building 19',
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg border border-white/20">
              <h3 className="text-2xl font-bold mb-4">
                {t('اشترك في نشرتنا الإخبارية', 'Subscribe to Our Newsletter')}
              </h3>
              <p className="text-white/70 mb-6">
                {t(
                  'احصل على آخر العروض والأخبار العقارية مباشرة في بريدك الإلكتروني.',
                  'Get the latest offers and real estate news directly in your inbox.',
                )}
              </p>
              <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                <Input
                  type="email"
                  placeholder={t('بريدك الإلكتروني', 'Your email')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/50"
                />
                <Button type="submit" className="w-full" size="lg">
                  {t('اشترك الآن', 'Subscribe Now')}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePageClient
