import styles from './FloatingShapes.module.css'

export default function FloatingShapes({ variant = 'default', className = '' }) {
  return (
    <div
      className={`${styles.layer} ${styles[variant] || ''} ${className}`}
      data-decor="floating-shapes"
      data-variant={variant}
      aria-hidden="true"
    >
      <span className={`${styles.shape} ${styles.blobA}`} />
      <span className={`${styles.shape} ${styles.blobB}`} />
      <span className={`${styles.shape} ${styles.blobC}`} />
      <span className={`${styles.shape} ${styles.ringA}`} />
      <span className={`${styles.shape} ${styles.ringB}`} />
      <span className={`${styles.shape} ${styles.spark}`} />
    </div>
  )
}
