'use client'
import { useLanguage } from '@/contexts/LanguageContext'
import { CheckCircle, Target, Eye, Award, Users, Building } from 'lucide-react'

const AboutPage = () => {
  const { t, dir } = useLanguage()

  const values = [
    {
      icon: Award,
      titleAr: 'الاحترافية',
      titleEn: 'Professionalism',
      descAr: 'نلتزم بأعلى معايير الجودة والاحترافية في جميع تعاملاتنا',
      descEn:
        'We adhere to the highest standards of quality and professionalism in all our dealings',
    },
    {
      icon: Users,
      titleAr: 'العميل أولاً',
      titleEn: 'Client First',
      descAr: 'رضا عملائنا هو أولويتنا القصوى ونسعى دائماً لتجاوز توقعاتهم',
      descEn:
        'Our clients satisfaction is our top priority and we always strive to exceed their expectations',
    },
    {
      icon: Building,
      titleAr: 'الشفافية',
      titleEn: 'Transparency',
      descAr: 'نؤمن بالشفافية الكاملة في جميع تعاملاتنا ونقدم معلومات دقيقة وموثوقة',
      descEn:
        'We believe in complete transparency in all our dealings and provide accurate and reliable information',
    },
  ]

  return (
    <div className="min-h-screen pt-20" dir={dir}>
      {/* Header */}
      <section className="bg-navy py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold gold-underline inline-block text-white">
            {t('من نحن', 'About Us')}
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mt-6">
            {t(
              'تعرف على ربوة عمّان للعقارات - شريكك الموثوق في عالم العقارات الأردنية.',
              'Learn about Rabwet Amman Real Estate - your trusted partner in Jordanian real estate.',
            )}
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-primary">{t('قصتنا', 'Our Story')}</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {t(
                  'تأسست ربوة عمّان للعقارات بهدف تقديم خدمات عقارية متميزة في السوق الأردني. نحن نفخر بخبرتنا الواسعة التي تمتد لأكثر من 15 عاماً في مجال التسويق العقاري، حيث نقدم خدمات شاملة تتضمن البيع والشراء والتأجير والاستشارات العقارية.',
                  'Rabwet Amman Real Estate was established with the aim of providing distinguished real estate services in the Jordanian market. We are proud of our extensive experience spanning over 15 years in real estate marketing, offering comprehensive services including sales, purchase, rental, and real estate consulting.',
                )}
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {t(
                  'يقع مقرنا الرئيسي في منطقة الرابية الراقية في عمّان، ونعمل على تغطية جميع مناطق العاصمة والمملكة. فريقنا المتخصص من المستشارين العقاريين ملتزم بتقديم أفضل الخدمات لعملائنا الكرام.',
                  'Our headquarters is located in the upscale Rabieh area in Amman, and we work to cover all areas of the capital and the kingdom. Our specialized team of real estate consultants is committed to providing the best services to our valued clients.',
                )}
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8">
              <div className="bg-secondary p-8 rounded-lg">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="h-8 w-8 text-primary" />
                  <h3 className="text-xl font-bold text-foreground">
                    {t('رسالتنا', 'Our Mission')}
                  </h3>
                </div>
                <p className="text-muted-foreground">
                  {t(
                    'تقديم خدمات عقارية متميزة ومتكاملة تلبي احتياجات عملائنا وتتجاوز توقعاتهم، مع الحفاظ على أعلى معايير النزاهة والشفافية.',
                    'To provide distinguished and comprehensive real estate services that meet the needs of our clients and exceed their expectations, while maintaining the highest standards of integrity and transparency.',
                  )}
                </p>
              </div>
              <div className="bg-secondary p-8 rounded-lg">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="h-8 w-8 text-primary" />
                  <h3 className="text-xl font-bold text-foreground">{t('رؤيتنا', 'Our Vision')}</h3>
                </div>
                <p className="text-muted-foreground">
                  {t(
                    'أن نكون الخيار الأول والأكثر ثقة في مجال التسويق العقاري في الأردن، من خلال الابتكار المستمر وتقديم قيمة استثنائية لعملائنا.',
                    'To be the first and most trusted choice in real estate marketing in Jordan, through continuous innovation and delivering exceptional value to our clients.',
                  )}
                </p>
              </div>
            </div>

            {/* Services */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-primary">{t('خدماتنا', 'Our Services')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { ar: 'بيع العقارات', en: 'Property Sales' },
                  { ar: 'شراء العقارات', en: 'Property Purchase' },
                  { ar: 'تأجير العقارات', en: 'Property Rental' },
                  { ar: 'استشارات عقارية', en: 'Real Estate Consulting' },
                  { ar: 'إدارة العقارات', en: 'Property Management' },
                  {
                    ar: 'صيانة عامة للشقق والفلل',
                    en: 'General Maintenance for Apartments and Villas',
                  },
                ].map((service, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-secondary rounded-lg">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="font-medium text-foreground">{t(service.ar, service.en)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Values */}
            <div className="space-y-6 pt-8">
              <h2 className="text-2xl font-bold text-primary">{t('قيمنا', 'Our Values')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {values.map((value, index) => (
                  <div key={index} className="bg-secondary p-6 rounded-lg text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-foreground">
                      {t(value.titleAr, value.titleEn)}
                    </h3>
                    <p className="text-muted-foreground text-sm">{t(value.descAr, value.descEn)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
