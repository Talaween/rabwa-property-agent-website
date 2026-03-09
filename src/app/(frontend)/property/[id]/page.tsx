'use client'
import { useEffect, useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import InquiryModal from '@/components/InquiryModal'
import {
  MapPin,
  Bed,
  Bath,
  Maximize,
  Tag,
  Phone,
  MessageCircle,
  Printer,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Property, Media } from '@/payload-types'
import { Loader2 } from 'lucide-react'
import RichText from '@/components/RichText'
import Carousel from '@/components/Media/Carousel'

const PropertyDetailsPage = () => {
  const { id } = useParams<{ id: string }>()
  const { t, language, dir } = useLanguage()
  const [isInquiryOpen, setIsInquiryOpen] = useState(false)

  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProperty = async () => {
      setLoading(true)
      const response = await fetch(`/api/properties/${id}`)
      const data = await response.json()
      setProperty(data)
      setLoading(false)
    }

    fetchProperty()
  }, [id])

  const BackArrow = language === 'ar' ? ArrowRight : ArrowLeft

  if (!property && !loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary" dir={dir}>
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">{t('العقار غير موجود', 'Property not found')}</h1>
          <Link href="/">
            <Button>{t('العودة للرئيسية', 'Back to Home')}</Button>
          </Link>
        </div>
      </div>
    )
  }

  const title = language === 'ar' ? property?.titleAr : property?.titleEn
  const description = language === 'ar' ? property?.descriptionAr : property?.descriptionEn
  const location = language === 'ar' ? property?.locationAr : property?.locationEn

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat(language === 'ar' ? 'ar-JO' : 'en-JO').format(price)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-secondary pt-20" dir={dir}>
      {/* Back Button */}
      <div className="container mx-auto px-4 py-4">
        <Link href={property?.type === 'sale' ? '/for-sale' : '/for-rent'}>
          <Button variant="ghost" className="gap-2">
            <BackArrow className="h-4 w-4" />
            {t('العودة للقائمة', 'Back to List')}
          </Button>
        </Link>
      </div>

      {/* Property Content */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-12 w-12 animate-spin" />
        </div>
      ) : (
        <div className="container mx-auto px-4 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Image Gallery */}
              <Carousel
                slides={
                  property?.images?.map((image) => {
                    return {
                      image: (image as Media)?.url || '',
                      title: '',
                      description: '',
                    }
                  }) || []
                }
                autoPlay={true}
                showThumbnails={true}
              />

              {/* Title & Location */}
              <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant={property?.type === 'sale' ? 'default' : 'secondary'}>
                    {property?.type === 'sale' ? t('للبيع', 'For Sale') : t('للإيجار', 'For Rent')}
                  </Badge>
                  {property?.featured && (
                    <Badge variant="outline" className="border-primary text-primary">
                      {t('مميز', 'Featured')}
                    </Badge>
                  )}
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">{title}</h1>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span className="text-lg">{location}</span>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 p-6 bg-white rounded-lg shadow-sm">
                {property?.bedrooms && property.bedrooms > 0 && (
                  <div className="text-center">
                    <Bed className="h-6 w-6 mx-auto text-primary mb-2" />
                    <div className="text-2xl font-bold text-foreground">{property.bedrooms}</div>
                    <div className="text-muted-foreground text-sm">{t('غرف نوم', 'Bedrooms')}</div>
                  </div>
                )}
                {property?.bathrooms && property.bathrooms > 0 && (
                  <div className="text-center">
                    <Bath className="h-6 w-6 mx-auto text-primary mb-2" />
                    <div className="text-2xl font-bold text-foreground">{property.bathrooms}</div>
                    <div className="text-muted-foreground text-sm">{t('حمامات', 'Bathrooms')}</div>
                  </div>
                )}
                <div className="text-center">
                  <Maximize className="h-6 w-6 mx-auto text-primary mb-2" />
                  <div className="text-2xl font-bold text-foreground">{property?.area}</div>
                  <div className="text-muted-foreground text-sm">{t('م²', 'm²')}</div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
                <h2 className="text-2xl font-bold text-foreground">
                  {t('وصف العقار', 'Property Description')}
                </h2>
                {description ? (
                  <RichText
                    className="max-w-[48rem] mx-auto"
                    data={description}
                    enableGutter={false}
                  />
                ) : (
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {t('لا يوجد وصف', 'No description available')}
                  </p>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Price Card */}
              <div className="bg-white p-6 rounded-lg shadow-sm sticky top-24">
                <div className="flex items-center gap-2 text-primary mb-4">
                  <Tag className="h-5 w-5" />
                  <span className="text-3xl font-bold">
                    {formatPrice(property?.price || 0)} {property?.currency}
                  </span>
                  {property?.type === 'rent' && (
                    <span className="text-muted-foreground">/ {t('شهرياً', 'month')}</span>
                  )}
                </div>

                <div className="space-y-3 mt-6">
                  <Button className="w-full" size="lg" onClick={() => setIsInquiryOpen(true)}>
                    <MessageCircle className={`h-5 w-5 text-${dir === 'rtl' ? 'right' : 'left'}`} />
                    {t('استفسار عن العقار', 'Inquire About Property')}
                  </Button>
                  <a href="tel:+962770424744" className="block">
                    <Button variant="outline" className="w-full" size="lg">
                      <Phone className="h-5 w-5" />
                      {t('اتصل بنا', 'Call Us')}
                    </Button>
                  </a>
                  <Button variant="secondary" className="w-full" size="lg" onClick={handlePrint}>
                    <Printer className="h-5 w-5" />
                    {t('طباعة', 'Print')}
                  </Button>
                </div>

                {/* Agent Info */}
                <div className="mt-6 pt-6 border-t border-border space-y-2">
                  <h4 className="font-semibold mb-2 text-foreground">
                    {t('تواصل معنا', 'Contact Us')}
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    {t('ربوة عمّان للعقارات', 'Rabwet Amman Real Estate')}
                  </p>
                  <p className={`text-sm mt-2 text-${dir === 'rtl' ? 'right' : 'left'}`} dir="ltr">
                    <Link href="tel:+962770424744">+962 7 7042 4744</Link>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <Link href="mailto:info@rabwet-amman.com">info@rabwet-amman.com</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Inquiry Modal */}
      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        propertyTitle={title || ''}
      />

      {/* Print Styles */}
      <style>{`
        @media print {
          header, footer, nav {
            display: none !important;
          }
          button {
            display: none !important;
          }
          .sticky {
            position: static !important;
          }
          .pt-20 {
            padding-top: 0 !important;
          }
        }
      `}</style>
    </div>
  )
}

export default PropertyDetailsPage
