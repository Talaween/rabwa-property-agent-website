'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import { Search } from 'lucide-react'

export interface Filters {
  minPrice: string
  maxPrice: string
  bedrooms: string
  propertyType: string
  minArea: string
  maxArea: string
}

interface PropertyFiltersProps {
  filters: Filters
  onFilterChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
  onSearch: (e: React.FormEvent) => void
  onReset: () => void
  showResultsCount?: boolean
  resultsCount?: number
}

const PropertyFilters = ({
  filters,
  onFilterChange,
  onSearch,
  onReset,
  showResultsCount = true,
  resultsCount = 0,
}: PropertyFiltersProps) => {
  const { t } = useLanguage()

  return (
    <section className="`bg-white">
      <div className="container mx-auto px-4">
        <form onSubmit={onSearch} className="p-6 rounded-lg shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              {t('تصفية النتائج', 'Filter Results')}
            </h2>
            {showResultsCount && (
              <p className="text-gray-600">
                {t('عرض', 'Showing')} <span className="font-semibold">{resultsCount}</span>{' '}
                {t('نتيجة', resultsCount === 1 ? 'result' : 'results')}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('السعر', 'Price')} ({t('د.أ', 'JOD')})
              </label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  name="minPrice"
                  placeholder={t('الحد الأدنى', 'Min')}
                  value={filters.minPrice}
                  onChange={onFilterChange}
                  className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <input
                  type="number"
                  name="maxPrice"
                  placeholder={t('الحد الأقصى', 'Max')}
                  value={filters.maxPrice}
                  onChange={onFilterChange}
                  className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            {/* Bedrooms */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('الغرف', 'Bedrooms')}
              </label>
              <select
                name="bedrooms"
                value={filters.bedrooms}
                onChange={onFilterChange}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">{t('الكل', 'All')}</option>
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? t('غرفة', 'Bedroom') : t('غرف', 'Bedrooms')}
                  </option>
                ))}
              </select>
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('نوع العقار', 'Property Type')}
              </label>
              <select
                name="propertyType"
                value={filters.propertyType}
                onChange={onFilterChange}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">{t('الكل', 'All')}</option>
                <option value="apartment">{t('شقة', 'Apartment')}</option>
                <option value="villa">{t('فيلا', 'Villa')}</option>
                <option value="land">{t('أرض', 'Land')}</option>
                <option value="commercial">{t('تجاري', 'Commercial')}</option>
              </select>
            </div>

            {/* Area */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('المساحة', 'Area')} (m²)
              </label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  name="minArea"
                  placeholder={t('الحد الأدنى', 'Min')}
                  value={filters.minArea}
                  onChange={onFilterChange}
                  className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <input
                  type="number"
                  name="maxArea"
                  placeholder={t('الحد الأقصى', 'Max')}
                  value={filters.maxArea}
                  onChange={onFilterChange}
                  className="w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-between items-center">
            <button
              type="button"
              onClick={onReset}
              className="text-gray-600 hover:text-primary text-sm font-medium"
            >
              {t('مسح الفلاتر', 'Clear filters')}
            </button>
            <button
              type="submit"
              className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center gap-2"
            >
              <Search className="h-4 w-4" />
              {t('بحث', 'Search')}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default PropertyFilters

export type { Filters as FiltersType }
