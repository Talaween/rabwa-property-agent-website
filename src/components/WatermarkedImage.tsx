// components/Watermark.tsx
import { useState, useEffect, useRef } from 'react'
import Image, { ImageProps } from 'next/image'
import { cn } from '@/lib/utils'

export type WatermarkPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center'

interface WatermarkProps extends Omit<ImageProps, 'src'> {
  src: string
  watermarkSrc: string
  position?: WatermarkPosition
  opacity?: number
  scale?: number
  padding?: number
}

const positionClasses = {
  'top-left': 'top-0 left-0',
  'top-right': 'top-0 right-0',
  'bottom-left': 'bottom-0 left-0',
  'bottom-right': 'bottom-0 right-0',
  center: 'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2',
}

const Watermark = ({
  src,
  watermarkSrc,
  alt,
  className,
  position = 'bottom-right',
  opacity = 0.4,
  scale = 0.2,
  padding = 8,
  ...props
}: WatermarkProps) => {
  const [isMounted, setIsMounted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    setIsMounted(true)

    const updateDimensions = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect()
        setDimensions({ width, height })
      }
    }

    updateDimensions()
    window.addEventListener('resize', updateDimensions)

    return () => {
      window.removeEventListener('resize', updateDimensions)
    }
  }, [])

  const watermarkSize = Math.min(dimensions.width, dimensions.height) * scale
  const positionStyle = {
    ...(position === 'top-left' && { top: padding, left: padding }),
    ...(position === 'top-right' && { top: padding, right: padding }),
    ...(position === 'bottom-left' && { bottom: padding, left: padding }),
    ...(position === 'bottom-right' && { bottom: padding, right: padding }),
    opacity,
    width: watermarkSize,
    height: 'auto',
  }

  return (
    <div
      ref={containerRef}
      className={cn('relative w-full h-full', className)}
      style={{
        aspectRatio: props.width && props.height ? `${props.width}/${props.height}` : undefined,
      }}
    >
      <Image src={src} alt={alt} fill className="object-cover" {...props} />
      {isMounted && (
        <div
          className={cn('absolute pointer-events-none', positionClasses[position])}
          style={positionStyle}
        >
          <Image
            src={watermarkSrc}
            alt=""
            width={watermarkSize}
            height={watermarkSize}
            className="w-full h-auto"
            style={{ opacity }}
          />
        </div>
      )}
    </div>
  )
}

export default Watermark
