function StarOfDavid() {
  return (
    <svg viewBox="0 0 100 100" className="star-svg">
      <path
        d="M50 5 L90 75 L10 75 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M50 95 L10 25 L90 25 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  )
}

const STARS = [
  { id: 0, left: '5%', delay: '0s', duration: '12s', size: '18px' },
  { id: 1, left: '15%', delay: '2s', duration: '14s', size: '14px' },
  { id: 2, left: '25%', delay: '5s', duration: '10s', size: '22px' },
  { id: 3, left: '35%', delay: '1s', duration: '16s', size: '16px' },
  { id: 4, left: '45%', delay: '8s', duration: '11s', size: '20px' },
  { id: 5, left: '55%', delay: '3s', duration: '13s', size: '15px' },
  { id: 6, left: '65%', delay: '6s', duration: '15s', size: '19px' },
  { id: 7, left: '75%', delay: '4s', duration: '9s', size: '24px' },
  { id: 8, left: '85%', delay: '7s', duration: '14s', size: '17px' },
  { id: 9, left: '95%', delay: '2s', duration: '12s', size: '21px' },
  { id: 10, left: '10%', delay: '10s', duration: '11s', size: '13px' },
  { id: 11, left: '40%', delay: '4s', duration: '13s', size: '18px' },
  { id: 12, left: '70%', delay: '1s', duration: '10s', size: '16px' },
  { id: 13, left: '20%', delay: '6s', duration: '15s', size: '20px' },
  { id: 14, left: '90%', delay: '9s', duration: '12s', size: '14px' },
]

export function FallingStars() {

  return (
    <div className="falling-stars">
      {STARS.map((star) => (
        <div
          key={star.id}
          className="falling-star"
          style={{
            left: star.left,
            animationDelay: star.delay,
            animationDuration: star.duration,
            width: star.size,
            height: star.size,
          }}
        >
          <StarOfDavid />
        </div>
      ))}
    </div>
  )
}
