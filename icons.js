const paths = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/>',
  book: '<path d="M4 19V5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1 0-4h14M8 7h8m-8 4h6"/>',
  quiz: '<path d="M14 2 4 14h7l-1 8 10-12h-7z"/>',
  practice: '<path d="m14 5 5 5m-15 10 4-1L21 6l-4-4L4 15zM3 22h18"/>',
  flash: '<rect x="3" y="3" width="15" height="15" rx="3"/><path d="M7 21h12a2 2 0 0 0 2-2V7M10.5 7v7m-3.5-3.5h7"/>',
  heart: '<path d="M20.8 8.6c0 4.3-8.8 9.2-8.8 9.2S3.2 12.9 3.2 8.6a4.4 4.4 0 0 1 8.8 0 4.4 4.4 0 0 1 8.8 0z"/>',
  shop: '<path d="M4 9h16l-1 12H5zM9 10V6a3 3 0 0 1 6 0v4"/>',
  game: '<path d="M7 7h10c2 0 4 4 4 8 0 3-2 4-4 2l-2-2H9l-2 2c-2 2-4 1-4-2 0-4 2-8 4-8zM8 10v4m-2-2h4m6 0h.01m2-2h.01"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M8 15c0-4 3-6 8-6 0 4-3 6-8 6Zm0 0 3-3"/>',
  fire: '<path d="M12 2c0 5-5 6-5 10 0 3 2 5 5 5-2-3 2-4 2-7 4 2 6 5 6 8a8 8 0 0 1-16 0C4 12 8 9 12 2z"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="m15 6-6 6 6 6"/>',
  date: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  flag: '<path d="M5 21V4m0 1c5-4 8 4 14 0v10c-6 4-9-4-14 0"/>',
  cache: '<path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  frog: `<g stroke="#30492c" stroke-width="1.1">
    <path fill="#9fce56" d="M4.7 10.4a4 4 0 0 1 7.3-3.3 4 4 0 0 1 7.3 3.3c2.3 1.2 3.2 3.3 2.5 5.4-.7 2.5-4.3 4.4-9.8 4.4s-9.1-1.9-9.8-4.4c-.7-2.1.2-4.2 2.5-5.4Z"/>
    <path fill="#d4ea82" stroke="none" d="M4.1 15.4c1.3 1.8 4.1 3.2 7.9 3.2s6.6-1.4 7.9-3.2c-1.2-.8-4-.7-7.9-.7s-6.7-.1-7.9.7Z"/>
    <circle cx="8.1" cy="9.5" r="1.85" fill="#342642" stroke="none"/><circle cx="15.9" cy="9.5" r="1.85" fill="#342642" stroke="none"/>
    <path d="M8.4 9h.1m7.7 0h.1" stroke="#fff4ca"/><path d="M10 13.7q2 1.8 4 0"/>
    <path d="M5.5 13.2h1.1m10.8 0h1.1" stroke="#dc8876" stroke-width="1.65"/>
  </g>`,
  lily: `<g stroke-width="1.1">
    <path fill="#94bb66" stroke="#304b39" d="M8.9 12.8 3 8.3C1.4 9.5 1 11 1 13c0 3.7 4.8 6.7 11 6.7s11-3 11-6.7-4.8-6.7-11-6.7c-2.1 0-4 .3-5.5.9l4.5 5.2Z"/>
    <path fill="#eca9c5" stroke="#784760" d="M13.3 10.3c-3 .1-5-2-4.6-5 1.4.1 2.4.8 3.1 2.1.1-1.6.7-2.8 1.8-3.7 1 .9 1.5 2.1 1.5 3.7.8-1.3 1.9-1.9 3.2-1.9.2 3-1.8 4.9-5 4.8Z"/>
  </g>`,
  berry: `<path fill="#d8667e" stroke="#823f60" stroke-width="1.15" d="M12 8c-4.7-3-9.7-.2-8.5 4.8 1 4.1 4.9 8.2 8.5 8.2s7.5-4.1 8.5-8.2C21.7 7.8 16.7 5 12 8Z"/>
    <path fill="#91b85e" stroke="#4d7042" stroke-width="1.15" d="M12 9c-3.4-1.4-5.5-2.5-5.3-4.9 2.3.1 3.7 1.1 5.3 2.6 1.4-1.5 3.1-2.5 5.4-2.6.2 2.4-2.1 3.7-5.4 4.9Z"/>
    <path d="M7 12h.1m4.5-.7h.1m4.2 1.1h.1m-6.1 3h.1m4 .1h.1m-2 2.3h.1" stroke="#ffe3ae"/>`,
  cricket: `<g stroke="#4c6036" stroke-width="1.2"><path d="m8 15-3 3H2m12-3 3 3h3M17 8a5 5 0 0 1 2.4-3.6M18.5 8.6 22 7.2"/>
    <path fill="#9db865" d="M7.5 15.6C3.4 15 6.5 8 13 8h3c3.2-3 6.4 1.8 2.5 3.8l-2.1.3c-2.9 2.3-5.5 4.2-8.9 3.5Z"/><path d="m5 16 4-5 3 5m6-7v.1"/></g>`,
  waterlily: `<path fill="#81ac69" stroke="#436340" stroke-width="1" d="M2 15.7c3.5-2.3 7.7-1.3 10-.3 3.3-1.5 7.4-1.7 10 .3-2.4 2.8-7.5 3.4-10 2.6-3.2.8-8.7 0-10-2.6Z"/>
    <g stroke="#9b527c" stroke-width=".8">
      <path fill="#da85b3" d="M12 16c-4.1.3-7.2-3.9-7.4-7.5 2.1.5 3.9 1.3 5 2.9-.4-2.3.7-4.4 2.4-5.9 1.9 1.6 2.7 3.5 2.5 5.9 1.1-1.6 2.8-2.5 4.9-2.9C19.3 12 16.2 16.3 12 16Z"/>
      <path fill="#f0aacb" d="M12 17c-4.2 1-8.2-1.6-9.2-4.9 2.8.2 5.5 1 7.5 3.2-.4-1.7.3-3.2 1.7-4.8 1.4 1.6 2.1 3.1 1.7 4.8 2-2.2 4.7-3 7.5-3.2-1 3.3-5 5.9-9.2 4.9Z"/>
      <path fill="#ffdce7" d="M7 15.4c2.1-.4 3.7 0 5 1.3 1.3-1.3 2.9-1.7 5-1.3-1 1.7-2.8 2.4-5 2.3-2.2.1-4-.6-5-2.3Z"/>
    </g><path d="M11.6 10.1h.8" stroke="#ffe6a0" stroke-width="1.3"/>`,
  bow: `<g stroke="#963f72" stroke-width="1.2"><path fill="#ed90b7" d="M11 10C6.9 6.4 3.4 4.7 2.8 8.1c-.4 2.3 0 5.7 1.6 6.3 1.5.5 4.1-1 6.6-2.2m2-2.2c4.1-3.6 7.6-5.3 8.2-1.9.4 2.3 0 5.7-1.6 6.3-1.5.5-4.1-1-6.6-2.2"/>
    <rect x="9.5" y="8.9" width="5" height="5" rx="1.7" fill="#f4acc6"/></g>`,
  mushroom: `<path fill="#f6d8ad" stroke="#987462" stroke-width="1.2" d="M10 12.7 8.3 20c0 1.5 7.4 1.5 7.4 0L14 12.7Z"/><path fill="#cb687e" stroke="#82475f" stroke-width="1.2" d="M2 12.8C2 9.1 6.3 3 12 3s10 6.1 10 9.8c-4.7 2.2-15.3 2.2-20 0Z"/>
    <path d="M8 8h.8m6.5-2v.1m2.6 4.3h1m-6.4 1h.3" stroke="#ffdfb8" stroke-width="2"/>`,
  crown: `<path fill="#eab765" stroke="#916145" stroke-width="1.25" d="m2.5 7 5.1 3.5L12 4l4.4 6.5L21.5 7l-2 12h-15Z"/><path d="M5 16h14" stroke="#fff0aa" stroke-width="1.2"/>
    <path fill="#a16db2" stroke="#885281" stroke-width=".7" d="m12 9.5 1.7 2.1-1.7 2-1.7-2Z"/>`,
  lantern: `<g stroke="#684668" stroke-width="1.2"><path d="M8.8 7V5a3.2 3.2 0 0 1 6.4 0v2"/><path fill="#eac177" d="M7 8h10l1.5 12h-13Z"/><path fill="#fff0a0" stroke="none" d="M10.7 10.5h2.6l.9 6.6H9.8Z"/><path d="M6.5 8h11M5.2 20h13.6"/></g>`,
  check: '<path d="m5 12 4 4L19 6"/>',
  spark: '<path d="M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z"/>',
}

export function icon(name) {
  return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + paths[name] + '</svg>'
}
