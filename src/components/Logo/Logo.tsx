import React from 'react'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
  mode?: 'dark' | 'light'
}

const Logo = (props: Props) => {
  const { loading: loadingFromProps, priority: priorityFromProps, mode = 'dark' } = props

  const loading = loadingFromProps || 'lazy'
  const priority = priorityFromProps || 'low'

  return (
    /* eslint-disable @next/next/no-img-element */
    <img
      alt="Rabet Amman Logo"
      width={256}
      height={64}
      loading={loading}
      fetchPriority={priority}
      decoding="async"
      src={`${process.env.NEXT_PUBLIC_SERVER_URL}/images/logo.jpg`}
    />
  )
}

export default Logo
