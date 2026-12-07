/** Tibbe Loop with the original logo path. The stroke draws itself once; static with reduced motion. */
export const LOOP_PATH = 'M22 8V46C22 53 28 56 35 56C47 56 55 48 55 38C55 28 48 22 38 22H12'

export function Mark({ size = 165, tone = 'deepwater', className = '' }: { size?: number; tone?: 'deepwater' | 'lightwater'; className?: string }) {
  return (
    <svg className={`art-mark art-mark--${tone} ${className}`} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <path d={LOOP_PATH} pathLength={100} fill="none" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
