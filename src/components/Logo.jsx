const Logo = ({ className = "h-9 w-9", testid = "atithi-brand-logo" }) => (
    <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        data-testid={testid}
        aria-label="Atithi logo"
    >
        <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.4" />
        <path
            d="M50 16 C42.5 25 36 32 36 43.5 C36 54.5 42.5 61 50 67.5 C57.5 61 64 54.5 64 43.5 C64 32 57.5 25 50 16 Z"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
        />
        <circle cx="50" cy="38" r="3.5" fill="currentColor" />
        <path d="M30 70 C39 65.5 61 65.5 70 70" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M34 77 C42 73.5 58 73.5 66 77" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="50" cy="86" r="2" fill="currentColor" />
    </svg>
);

export default Logo;
