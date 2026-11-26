/** Original vector illustration shown before WebGL initializes, and if it is unavailable. */
export function ArmorPoster() {
  return (
    <svg
      viewBox="0 0 400 620"
      className="armor-poster"
      role="img"
      aria-label="Stylized red and gold Iron Man armor with a glowing arc reactor"
    >
      <defs>
        <linearGradient id="suit-red">
          <stop stopColor="#6d111c" />
          <stop offset=".5" stopColor="#df4a3b" />
          <stop offset="1" stopColor="#8b2025" />
        </linearGradient>
        <linearGradient id="suit-gold">
          <stop stopColor="#a77132" />
          <stop offset=".5" stopColor="#f2d79a" />
          <stop offset="1" stopColor="#b78442" />
        </linearGradient>
        <radialGradient id="suit-light">
          <stop stopColor="#d7ffff" />
          <stop offset=".45" stopColor="#72edff" />
          <stop offset="1" stopColor="#72edff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        cx="200"
        cy="578"
        rx="118"
        ry="18"
        fill="#08151d"
        stroke="#64c8da"
        strokeOpacity=".5"
      />
      <g stroke="#241d25" strokeWidth="3" strokeLinejoin="round">
        <path
          d="m154 311-17 110 8 102-12 41 48 1 10-48 8-96 1-93m4 0 7 92 8 97 10 48 48-1-12-41 8-102-17-110"
          fill="url(#suit-gold)"
        />
        <path d="m141 361-6 59 10 27 37-4 12-80m12 0 12 80 37 4 10-27-6-59" fill="url(#suit-red)" />
        <path
          d="m143 433 4 82-14 49 48 1 9-51-7-80m34 0-7 80 9 51 48-1-14-49 4-82"
          fill="url(#suit-red)"
        />
        <path d="m154 456 8 45 7-47m62 0 8 47 8-45" fill="url(#suit-gold)" />
        <path
          d="m116 162-27 10-17 78-15 65 24 17 28-69 29-68m146-33 27 10 17 78 15 65-24 17-28-69-29-68"
          fill="url(#suit-gold)"
        />
        <path
          d="m101 215-22 20-22 80 24 17 26-64 6-37m174 0 6 37 26 64 24-17-22-80-22-20"
          fill="url(#suit-red)"
        />
        <path d="m57 315-9 25 19 15 17-25m232 0 17 25 19-15-9-25" fill="url(#suit-red)" />
        <path
          d="m113 151-24 19 3 40 33 4 20-49m110 0 20 49 33-4 3-40-24-19"
          fill="url(#suit-red)"
        />
        <path
          d="m147 151 30-12h46l30 12 26 60-24 62-3 55-31 23h-42l-31-23-3-55-24-62z"
          fill="#252c33"
        />
        <path d="m147 151 30-12h46l30 12 17 45-19 42-51-11-51 11-19-42z" fill="url(#suit-red)" />
        <path d="m145 156 39 15-7 24-37-12m115-27-39 15 7 24 37-12" fill="url(#suit-gold)" />
        <path
          d="m161 240 39 9 39-9-3 23-36 9-36-9zm5 31 34 8 34-8-3 21-31 9-31-9z"
          fill="url(#suit-red)"
        />
        <path d="m156 301 44 10 44-10 7 26-30 24h-42l-30-24z" fill="url(#suit-red)" />
        <path d="M177 139v-24h46v24" fill="#323b43" />
        <path d="m167 53 20-12h26l20 12 9 40-13 37-29 14-29-14-13-37z" fill="url(#suit-red)" />
        <path
          d="m174 57 14 7h24l14-7 6 35-11 12 4 18-25 10-25-10 4-18-11-12z"
          fill="url(#suit-gold)"
        />
        <path
          d="m175 88 18 5-2 7-15-5m49-7-18 5 2 7 15-5"
          fill="#c6fcff"
          stroke="#53dcf3"
          strokeWidth="1"
        />
        <path d="m187 116 13-3 13 3" fill="none" strokeWidth="2" />
        <circle cx="200" cy="205" r="23" fill="#142e39" stroke="#d5b67e" />
        <circle cx="200" cy="205" r="15" fill="#d0ffff" stroke="#7beaff" />
      </g>
      <circle cx="200" cy="205" r="49" fill="url(#suit-light)" opacity=".45" />
    </svg>
  );
}
