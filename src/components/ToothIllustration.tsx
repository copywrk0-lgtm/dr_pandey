type Props = { stage?: "decayed" | "filled" | "crowned"; compact?: boolean };

export default function ToothIllustration({ stage = "decayed", compact = false }: Props) {
  const fill = stage === "crowned" ? "#C9BDA9" : "#F8F4EB";
  return (
    <svg viewBox="0 0 520 570" role="img" aria-labelledby="tooth-title tooth-desc" className="tooth-svg">
      <title id="tooth-title">Illustration of a tooth cross-section</title>
      <desc id="tooth-desc">A simplified anatomical tooth drawing with enamel, dentin, pulp chamber and root canal annotations.</desc>
      <defs>
        <pattern id="dentin-hatch" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 7L7 0" stroke="#CFC6B4" strokeWidth=".7"/></pattern>
        <clipPath id="tooth-clip"><path d="M139 119 C143 65 191 47 246 68 C273 79 288 79 315 68 C370 47 417 65 421 119 C427 192 390 231 372 284 C354 337 359 449 322 477 C294 498 287 408 260 358 C233 408 226 498 198 477 C161 449 166 337 148 284 C130 231 133 192 139 119Z"/></clipPath>
      </defs>
      <g fill="none" stroke="#14201C" strokeWidth="1.5">
        <path d="M139 119 C143 65 191 47 246 68 C273 79 288 79 315 68 C370 47 417 65 421 119 C427 192 390 231 372 284 C354 337 359 449 322 477 C294 498 287 408 260 358 C233 408 226 498 198 477 C161 449 166 337 148 284 C130 231 133 192 139 119Z" fill={fill}/>
        <path d="M161 124 C166 88 204 78 246 94 C270 103 291 103 315 94 C356 78 394 88 399 124 C405 184 370 227 354 282 C338 336 345 418 319 451 C294 474 284 362 260 321 C236 362 226 474 201 451 C175 418 182 336 166 282 C150 227 155 184 161 124Z" fill="url(#dentin-hatch)" stroke="#8D887C"/>
        <path d="M212 150 C222 123 247 117 260 132 C273 117 298 123 308 150 C319 180 293 206 282 237 C271 267 271 306 260 326 C249 306 249 267 238 237 C227 206 201 180 212 150Z" fill="#D8A18C" stroke="#A85A48"/>
        <path d="M260 326 C245 365 239 414 226 455 M260 326 C275 365 281 414 294 455" stroke="#A85A48" strokeWidth="4" strokeLinecap="round"/>
      </g>
      {stage === "decayed" && <g><path d="M213 73 Q252 91 290 76 L279 105 Q257 115 236 103Z" fill="#80634D" stroke="#14201C" strokeWidth="1.2"/><path d="M246 105L252 140" stroke="#80634D" strokeWidth="5" strokeLinecap="round"/></g>}
      {stage === "filled" && <path d="M214 77 Q258 91 292 76 L282 101 Q256 111 233 99Z" fill="#A9A394" stroke="#14201C" strokeWidth="1.2"/>}
      {stage === "crowned" && <path d="M139 119 C143 65 191 47 246 68 C273 79 288 79 315 68 C370 47 417 65 421 119 L399 124 C394 88 356 78 315 94 C291 103 270 103 246 94 C204 78 166 88 161 124Z" fill="#D6CBB7" stroke="#14201C" strokeWidth="1.6"/>}
      {!compact && <g fontFamily="Arial, sans-serif" fontSize="10" letterSpacing="1.6" fill="#696B61" stroke="none">
        <text x="24" y="115">ENAMEL</text><path d="M85 111H147" stroke="#C8553D" strokeWidth="1"/>
        <text x="24" y="221">DENTIN</text><path d="M78 217H170" stroke="#C8553D" strokeWidth="1"/>
        <text x="356" y="220">PULP</text><path d="M328 216H348" stroke="#C8553D" strokeWidth="1"/>
        <text x="354" y="431">ROOT CANAL</text><path d="M302 427H346" stroke="#C8553D" strokeWidth="1"/>
        <text x="24" y="520">SCHEMATIC / NOT TO SCALE</text>
      </g>}
    </svg>
  );
}
