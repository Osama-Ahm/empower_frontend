type BlobPos = 'tl' | 'tr' | 'bl' | 'br' | 'cl' | 'cr'

const posMap: Record<BlobPos, string> = {
  tl: '-top-48 -left-40',
  tr: '-top-48 -right-40',
  bl: '-bottom-48 -left-40',
  br: '-bottom-48 -right-40',
  cl: 'top-1/2 -left-40 -translate-y-1/2',
  cr: 'top-1/2 -right-40 -translate-y-1/2',
}

interface SectionBlobsProps {
  primary?: BlobPos
  secondary?: BlobPos
  thirdDelay?: string
}

export function SectionBlobs({
  primary = 'tl',
  secondary = 'br',
  thirdDelay = '-11s',
}: SectionBlobsProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      <div
        className={`absolute w-[560px] h-[560px] rounded-full animate-blob-drift-1 ${posMap[primary]}`}
        style={{ background: 'radial-gradient(circle, rgba(91,95,239,0.13) 0%, transparent 70%)' }}
      />
      <div
        className={`absolute w-[440px] h-[440px] rounded-full animate-blob-drift-2 ${posMap[secondary]}`}
        style={{
          background: 'radial-gradient(circle, rgba(0,217,165,0.09) 0%, transparent 70%)',
          animationDelay: '-9s',
        }}
      />
      <div
        className="absolute w-[300px] h-[300px] rounded-full animate-blob-drift-3 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
          animationDelay: thirdDelay,
        }}
      />
    </div>
  )
}
