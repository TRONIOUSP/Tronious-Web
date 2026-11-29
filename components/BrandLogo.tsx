import Image from 'next/image'
import darkModeLogo from '@/public/tronious-logo-dark-mode.png'
import lightModeLogo from '@/public/tronious-logo-light-mode.png'
import styles from './BrandLogo.module.css'

type BrandLogoProps = {
  alt?: string
  className?: string
  fetchPriority?: 'high' | 'low' | 'auto'
  onDarkBackground?: boolean
  sizes?: string
}

export default function BrandLogo({
  alt = '',
  className,
  fetchPriority,
  onDarkBackground = false,
  sizes,
}: BrandLogoProps) {
  const logoClassName = className ? `${styles.logo} ${className}` : styles.logo

  if (onDarkBackground) {
    return (
      <Image
        src={darkModeLogo}
        alt={alt}
        className={logoClassName}
        fetchPriority={fetchPriority}
        sizes={sizes}
      />
    )
  }

  return (
    <>
      <Image
        src={lightModeLogo}
        alt={alt}
        className={`${logoClassName} ${styles.lightThemeLogo}`}
        fetchPriority={fetchPriority}
        sizes={sizes}
      />
      <Image
        src={darkModeLogo}
        alt={alt}
        className={`${logoClassName} ${styles.darkThemeLogo}`}
        fetchPriority={fetchPriority}
        sizes={sizes}
      />
    </>
  )
}
