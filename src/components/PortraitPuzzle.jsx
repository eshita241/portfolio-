import React, { useId } from 'react';

const portrait = `${process.env.PUBLIC_URL}/images/my_image_optimized.jpg`;
const board = 'M96 42 H464 Q474 42 474 52 V416 Q474 426 464 426 H96 Q86 426 86 416 V52 Q86 42 96 42 Z';
const looseEdge = 'M345 298 H380 C393 298 395 293 390 284 C383 270 390 261 403 261 C417 261 425 274 418 286 C413 294 419 298 429 298 H474';
const loosePiece = `${looseEdge} V416 Q474 426 464 426 H346 L346 380 C346 369 355 371 363 374 C374 378 382 370 381 358 C380 344 369 342 360 347 C351 352 344 351 345 339 Z`;
const seams = [
  'M214 42 V75 C214 91 203 83 195 85 C177 88 177 107 193 112 C203 116 215 107 214 122 L214 168 V198 C214 211 219 214 228 209 C242 201 254 209 254 221 C254 233 242 241 230 235 C220 231 214 234 214 246 V298 L214 331 C214 346 209 351 198 346 C182 338 172 347 174 359 C176 374 188 380 201 371 C208 366 214 371 214 384 V426',
  'M344 42 V82 C344 94 350 97 359 92 C370 85 382 91 384 103 C386 117 372 125 361 119 C351 114 344 119 344 130 V168 L344 201 C345 214 339 218 330 215 C316 209 308 217 308 230 C307 242 320 249 331 243 C340 239 345 246 345 258 V298',
  'M86 168 H126 C139 168 144 163 139 154 C131 139 141 130 153 130 C166 130 173 143 167 154 C162 163 167 168 180 168 H214 H250 C262 168 266 174 262 184 C255 197 263 207 275 207 C288 207 296 195 289 183 C285 175 291 168 303 168 H344 H383 C397 168 402 161 396 152 C388 140 396 130 408 130 C422 130 430 141 423 154 C418 163 423 168 437 168 H474',
  'M86 298 H121 C134 298 139 304 134 313 C127 325 136 337 149 337 C161 337 169 325 163 313 C158 303 164 298 178 298 H214 H248 C261 298 265 291 260 282 C252 268 262 259 274 260 C288 261 295 272 288 284 C283 293 289 298 301 298 H345',
];

export default function PortraitPuzzle() {
  const id = useId();

  return (
    <figure className="portrait-puzzle">
      <svg viewBox="73 27 473 461" role="img" aria-labelledby={`${id}-title`}>
        <title id={`${id}-title`}>Portrait of Eshita Chokhani cut into jigsaw pieces</title>
        <defs>
          <image id={`${id}-photo`} href={portrait} x="2" y="-42" width="552" height="552" />
          <mask id={`${id}-board`} maskUnits="userSpaceOnUse" x="85" y="41" width="390" height="386">
            <path d={board} fill="white" />
            <path d={loosePiece} fill="black" />
          </mask>
          <clipPath id={`${id}-piece`}>
            <path d={loosePiece} />
          </clipPath>
        </defs>

        <path className="puzzle-slot" d={loosePiece} />
        <g className="puzzle-board" mask={`url(#${id}-board)`}>
          <use href={`#${id}-photo`} />
          <path className="puzzle-rim" d={board} />
          <g className="puzzle-seams">
            {seams.map((seam) => <path key={seam} d={seam} />)}
          </g>
        </g>
        <g className="puzzle-piece">
          <use href={`#${id}-photo`} clipPath={`url(#${id}-piece)`} />
          <path className="puzzle-piece-rim" d={loosePiece} />
        </g>
      </svg>
    </figure>
  );
}
