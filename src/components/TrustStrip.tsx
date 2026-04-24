import './TrustStrip.css';

const TrustStrip = () => {
  const logos = [
    "ACME Corp", "GlobalTech", "Nexus", "Quantum", 
    "Stark Ind", "Wayne Ent", "Cyberdyne", "Umbrella",
    "Massive Dynamic", "Initech"
  ];

  return (
    <div className="trust-strip">
      <div className="trust-marquee">
        <div className="trust-track">
          {[...logos, ...logos].map((logo, index) => (
            <div key={index} className="trust-logo">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustStrip;
