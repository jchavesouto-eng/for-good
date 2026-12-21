import "./WelcomeArt.css";

function WelcomeArt() {
  return (
    <div className="welcome-art" aria-hidden="true">
      <svg className="welcome-art__drawing" viewBox="0 0 480 460" fill="none">
        <path
          d="M77 392V201C77 109 146 48 240 48C334 48 403 109 403 201V392H77Z"
          fill="#EDF0E5"
        />
        <path d="M102 392H378" stroke="#D5DCC9" strokeWidth="1.5" />

        <g stroke="#ACB58E" strokeWidth="1.5" strokeLinecap="round">
          <circle cx="352" cy="96" r="18" fill="#EAE6C9" stroke="none" />
          <path d="M352 67V60M352 132V125M381 96H388M316 96H323M373 75L378 70M326 122L331 117M373 117L378 122M326 70L331 75" />
        </g>

        <g stroke="#73865E" strokeWidth="2.5" strokeLinecap="round">
          <path d="M245 325C242 263 261 199 289 134" />
          <path d="M242 325C237 271 218 228 177 180" />
          <path d="M243 302C274 276 303 255 323 214" />
          <path d="M247 267C229 227 218 190 217 150" />
        </g>

        <path
          d="M252 242C248 214 222 196 197 198C200 222 220 245 252 242Z"
          fill="#B5C99C"
        />
        <path d="M252 242L211 208" stroke="#899F73" strokeWidth="1.2" strokeLinecap="round" />
        <path
          d="M258 218C263 189 287 176 316 180C311 206 290 223 258 218Z"
          fill="#A5BB8F"
        />
        <path d="M258 218L301 188" stroke="#7F9769" strokeWidth="1.2" strokeLinecap="round" />
        <path
          d="M232 278C206 278 181 263 175 238C204 236 227 248 232 278Z"
          fill="#A7BD90"
        />
        <path d="M232 278L188 247" stroke="#7F9769" strokeWidth="1.2" strokeLinecap="round" />
        <path
          d="M274 278C302 284 324 270 336 245C306 239 282 250 274 278Z"
          fill="#C0D0A8"
        />
        <path d="M274 278L323 255" stroke="#8FA47B" strokeWidth="1.2" strokeLinecap="round" />
        <path
          d="M215 213C195 208 180 193 183 173C204 175 218 190 215 213Z"
          fill="#C4D4AF"
        />
        <path
          d="M221 188C242 175 249 160 243 142C222 150 216 168 221 188Z"
          fill="#B4C89B"
        />

        <g transform="translate(290 128)">
          <ellipse cy="-22" rx="15" ry="24" fill="#BCA8D4" />
          <ellipse cy="-22" rx="15" ry="24" transform="rotate(60)" fill="#C7B4DC" />
          <ellipse cy="-22" rx="15" ry="24" transform="rotate(120)" fill="#BCA8D4" />
          <ellipse cy="-22" rx="15" ry="24" transform="rotate(180)" fill="#CBBADF" />
          <ellipse cy="-22" rx="15" ry="24" transform="rotate(240)" fill="#BCA8D4" />
          <ellipse cy="-22" rx="15" ry="24" transform="rotate(300)" fill="#CBBADF" />
          <circle r="14" fill="#F4EBC5" />
          <circle r="7" fill="#D2C89E" />
        </g>

        <g transform="translate(175 173) rotate(-18)">
          <ellipse cy="-15" rx="10" ry="17" fill="#D6C9E6" />
          <ellipse cy="-15" rx="10" ry="17" transform="rotate(72)" fill="#C7B4DC" />
          <ellipse cy="-15" rx="10" ry="17" transform="rotate(144)" fill="#D6C9E6" />
          <ellipse cy="-15" rx="10" ry="17" transform="rotate(216)" fill="#C7B4DC" />
          <ellipse cy="-15" rx="10" ry="17" transform="rotate(288)" fill="#D6C9E6" />
          <circle r="10" fill="#F4EBC5" />
        </g>

        <g transform="translate(217 140) rotate(-9)">
          <path d="M0 16C-18 5-20-16-9-20C-5-21-1-16 0-12C4-24 15-24 18-14C22-2 11 11 0 16Z" fill="#BBA7D2" />
          <path d="M-11 10C-7 9-3 11 0 16C4 11 8 10 12 10" stroke="#73865E" strokeWidth="2" strokeLinecap="round" />
        </g>

        <g transform="translate(326 207) rotate(25)">
          <path d="M0 14C-16 3-18-13-9-17C-4-19-1-13 0-10C4-20 13-20 16-12C20-1 9 10 0 14Z" fill="#CBBADF" />
          <path d="M-9 9C-5 9-2 10 0 14C3 10 6 9 10 9" stroke="#73865E" strokeWidth="2" strokeLinecap="round" />
        </g>

        <ellipse cx="243" cy="391" rx="80" ry="8" fill="#DCE2D0" />
        <path
          d="M194 307H292L281 370C279 383 268 391 255 391H231C218 391 207 383 205 370L194 307Z"
          fill="#C4B4D8"
        />
        <path d="M216 318L224 376M243 318V378M270 318L262 376" stroke="#B5A1CC" strokeWidth="2" strokeLinecap="round" />
        <rect x="190" y="301" width="106" height="15" rx="6" fill="#D4C6E4" />

        <g stroke="#A597B7" strokeWidth="1.5" strokeLinecap="round">
          <path d="M112 137V153M104 145H120" />
          <path d="M370 283V295M364 289H376" />
        </g>
        <circle cx="136" cy="281" r="3" fill="#BBC6A7" />
        <circle cx="381" cy="190" r="3" fill="#C4B4D8" />
        <path d="M104 367C112 360 119 360 125 366" stroke="#B9C7A5" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      <div className="welcome-art__note">
        <span className="welcome-art__note-icon">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M7 12.5L10.5 16L17 9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span>um dia de cada vez.</span>
      </div>
      <span className="welcome-art__caption">crescer também é ir devagar</span>
    </div>
  );
}

export default WelcomeArt;
