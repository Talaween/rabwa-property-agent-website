'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import { MapPin, Bed, Bath, Maximize, Tag } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { Media, Property } from '@/payload-types'
import WatermarkedImage from '@/components/WatermarkedImage'
interface PropertyCardProps {
  property: Property
}

const PropertyCard = ({ property }: PropertyCardProps) => {
  const { t, language } = useLanguage()

  const title = language === 'ar' ? property.titleAr : property.titleEn
  const location = language === 'ar' ? property.locationAr : property.locationEn

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat(language === 'ar' ? 'ar-JO' : 'en-JO').format(price)
  }

  return (
    <Link href={`/property/${property.id}`} className="group block">
      <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-border">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
          <WatermarkedImage
            src={(property?.images?.[0] as Media)?.url || ''}
            alt={title || 'property image'}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            watermarkSrc="/images/logo.jpg"
            position="bottom-right"
            opacity={0.4}
            scale={0.3}
          />
          {/* Badge */}
          <div className="absolute top-3 start-3">
            <Badge variant={property.type === 'sale' ? 'default' : 'secondary'}>
              {property.type === 'sale' ? t('للبيع', 'For Sale') : t('للإيجار', 'For Rent')}
            </Badge>
          </div>
          {property.featured && (
            <div className="absolute top-3 end-3">
              <Badge
                variant="outline"
                className="bg-white/90 backdrop-blur-sm border-primary text-primary"
              >
                {t('مميز', 'Featured')}
              </Badge>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          {/* Price */}
          <div className="flex items-center gap-2 text-primary">
            <Tag className="h-4 w-4" />
            <span className="text-xl font-bold">
              {formatPrice(property?.price || 0)} {property.currency}
            </span>
            {property.type === 'rent' && (
              <span className="text-sm text-muted-foreground">/ {t('شهرياً', 'month')}</span>
            )}
          </div>

          {/* Title */}
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {title}
          </h3>

          {/* Location */}
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span className="line-clamp-1">{location}</span>
          </div>

          {/* Features */}
          <div className="flex items-center gap-4 pt-3 border-t border-border text-muted-foreground text-sm">
            {(property?.bedrooms || 0) > 0 && (
              <div className="flex items-center gap-1">
                <Bed className="h-4 w-4" />
                <span>{property.bedrooms}</span>
              </div>
            )}
            {(property?.bathrooms || 0) > 0 && (
              <div className="flex items-center gap-1">
                <Bath className="h-4 w-4" />
                <span>{property.bathrooms}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Maximize className="h-4 w-4" />
              <span>
                {property.area} {t('م²', 'm²')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default PropertyCard
