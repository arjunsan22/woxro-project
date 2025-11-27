export default function HeroSection() {
  return (
    <section className="hero-section">
      <svg 
        className="hero-logo" 
        viewBox="0 0 100 60" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="35" y="0" width="15" height="15" fill="#f5e6d3"/>
        <rect x="20" y="15" width="15" height="15" fill="#f5e6d3"/>
        <rect x="50" y="15" width="15" height="15" fill="#f5e6d3"/>
        <path 
          d="M 25 30 Q 35 45 50 30" 
          stroke="#f5e6d3" 
          strokeWidth="3" 
          fill="none"
        />
        <rect x="10" y="30" width="15" height="15" fill="#f5e6d3"/>
        <rect x="30" y="30" width="15" height="15" fill="#f5e6d3"/>
        <rect x="60" y="30" width="15" height="15" fill="#f5e6d3"/>
      </svg>
      
      <h1 className="hero-title">
        The first media company crafted for the digital first generation.
      </h1>
    </section>
  );
}