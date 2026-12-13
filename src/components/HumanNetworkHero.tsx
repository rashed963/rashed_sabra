const HumanNetworkHero = () => (
  <div className="portrait-plate" aria-hidden="true">
    <svg viewBox="0 0 400 400" fill="none" focusable="false">
      <circle cx="200" cy="200" r="172" />
      <ellipse cx="200" cy="200" rx="194" ry="89" transform="rotate(-32 200 200)" />
      <path d="M12 200h376M200 12v376" strokeDasharray="2 7" />
      <circle className="orbit-point" cx="54" cy="291" r="4" />
      <circle className="orbit-point" cx="350" cy="116" r="3" />
    </svg>
    <img src="/profile/portrait-temporary.jpg" alt="" width="400" height="400" fetchPriority="high" />
  </div>
);
export default HumanNetworkHero;
