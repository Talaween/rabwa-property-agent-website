'use client'
import { useEffect } from 'react'
import { useState, useMemo, useCallback } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import PropertyGrid from '@/components/PropertyGrid'
import PropertyFilters from '@/components/PropertyFilters'
import Pagination from '@/components/Pagination'
import type { Filters } from '@/components/PropertyFilters'
import { Building } from 'lucide-react'
import { Property } from '@/payload-types'
import { Loader2 } from 'lucide-react'
import { stringify } from 'qs-esm'
import type { Where } from 'payload'

const ITEMS_PER_PAGE = 12

const ForSalePage = () => {
  const { t, dir } = useLanguage()

  const [currentPage, setCurrentPage] = useState(1)
  const [allProperties, setAllProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(false)

  const [filters, setFilters] = useState<Filters>({
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    propertyType: '',
    minArea: '',
    maxArea: '',
  })

  useEffect(() => {
    const fetchProperties = async () => {
      const query: Where = {
        and: [
          {
            type: {
              equals: 'sale',
            },
          },
          {
            status: {
              equals: 'published',
            },
          },
        ],
      }
      const stringifiedQuery = stringify(
        {
          where: query,
        },
        { addQueryPrefix: true },
      )
      setLoading(true)
      const properties = await fetch(`/api/properties${stringifiedQuery}`).then((res) => res.json())
      setAllProperties(properties.docs)
      setLoading(false)
    }

    fetchProperties()
  }, [filters])

  const filteredProperties = useMemo(() => {
    return allProperties?.filter((property) => {
      if (filters.minPrice && property?.price && property?.price < Number(filters.minPrice))
        return false
      if (filters.maxPrice && property?.price && property?.price > Number(filters.maxPrice))
        return false
      if (filters.bedrooms && property?.bedrooms && property?.bedrooms !== Number(filters.bedrooms))
        return false
      if (
        filters.propertyType &&
        property?.propertyType &&
        property?.propertyType !== filters.propertyType
      )
        return false
      if (filters.minArea && property?.area && property?.area < Number(filters.minArea))
        return false
      if (filters.maxArea && property?.area && property?.area > Number(filters.maxArea))
        return false
      return true
    })
  }, [allProperties, filters])

  // Get current properties for the current page
  const currentProperties = useMemo(() => {
    const indexOfLastItem = currentPage * ITEMS_PER_PAGE
    const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE
    return filteredProperties?.slice(indexOfFirstItem, indexOfLastItem)
  }, [currentPage, filteredProperties])

  // Change page
  const paginate = useCallback((pageNumber: number) => {
    setCurrentPage(pageNumber)
    // Scroll to top of the properties grid
    window.scrollTo({
      top: 600, // Adjust this value based on your header/filter height
      behavior: 'smooth',
    })
  }, [])

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Reset to first page when filters change
    setCurrentPage(1)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Reset to first page when search is submitted
    setCurrentPage(1)
    // The filtering is handled by the useMemo hook
  }

  const resetFilters = () => {
    setFilters({
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      propertyType: '',
      minArea: '',
      maxArea: '',
    })
    setCurrentPage(1) // Reset to first page when filters are reset
  }

  return (
    <div className="min-h-screen pt-20" dir={dir}>
      {/* Header */}
      <section className="bg-navy py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
              <Building className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              {t('عقارات للبيع', 'Properties For Sale')}
            </h1>
          </div>
          <p className="text-white/70 text-lg max-w-2xl">
            {t(
              'اكتشف مجموعتنا المتنوعة من العقارات المعروضة للبيع في أرقى مناطق عمّان.',
              'Discover our diverse collection of properties for sale in the finest areas of Amman.',
            )}
          </p>
        </div>
      </section>

      {/* Filters */}
      <PropertyFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        onReset={resetFilters}
        showResultsCount={false}
      />

      {/* Properties Grid */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-12 w-12 animate-spin" />
        </div>
      ) : (
        <section className="section-padding bg-secondary">
          <div className="container mx-auto px-4">
            {filteredProperties?.length > 0 ? (
              <>
                <PropertyGrid properties={currentProperties} />
                {Math.ceil(filteredProperties?.length / ITEMS_PER_PAGE) > 1 && (
                  <div className="mt-8 bg-white p-4 rounded-lg shadow-sm">
                    <Pagination
                      currentPage={currentPage}
                      totalItems={filteredProperties?.length}
                      itemsPerPage={ITEMS_PER_PAGE}
                      onPageChange={paginate}
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12 bg-white rounded-lg shadow-sm">
                <p className="text-gray-500 text-lg">
                  {t(
                    'لا توجد عقارات تطابق معايير البحث',
                    'No properties match your search criteria',
                  )}
                </p>
                <button onClick={resetFilters} className="mt-4 text-primary hover:underline">
                  {t('مسح جميع الفلاتر', 'Clear all filters')}
                </button>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  )
}

export default ForSalePage
