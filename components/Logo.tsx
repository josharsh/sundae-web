export default function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background circle with glass effect */}
      <rect width="32" height="32" rx="8" fill="url(#gradient)" />
      
      {/* Sundae bowl/container - represents foundation */}
      <path 
        d="M8 18 C8 16, 10 14, 16 14 C22 14, 24 16, 24 18 L24 22 C24 24, 22 26, 16 26 C10 26, 8 24, 8 22 Z" 
        fill="white" 
        opacity="0.9"
      />
      
      {/* Cherry on top - represents microphone/input */}
      <circle cx="16" cy="10" r="3" fill="white" opacity="0.95" />
      <circle cx="16" cy="10" r="1.5" fill="url(#cherryGradient)" />
      
      {/* Elegant swirl - represents voice/AI transformation */}
      <path 
        d="M16 14 Q18 16, 16 18 Q14 20, 16 22" 
        stroke="url(#swirl)" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        fill="none"
        opacity="0.8"
      />
      
      {/* Subtle sparkle effect - represents AI magic */}
      <circle cx="12" cy="16" r="0.5" fill="white" opacity="0.7" />
      <circle cx="20" cy="20" r="0.5" fill="white" opacity="0.7" />
      
      {/* Gradient definitions */}
      <defs>
        <linearGradient id="gradient" x1="0" y1="0" x2="32" y2="32">
          <stop offset="0%" stopColor="#FF6B6B" />
          <stop offset="50%" stopColor="#FF8E53" />
          <stop offset="100%" stopColor="#FF6B9D" />
        </linearGradient>
        
        <linearGradient id="cherryGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF4757" />
          <stop offset="100%" stopColor="#C44569" />
        </linearGradient>
        
        <linearGradient id="swirl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.6)" />
        </linearGradient>
      </defs>
    </svg>
  )
}