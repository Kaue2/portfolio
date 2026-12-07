/* Logo: arco e flecha em linha. */
const BOW = (cls = "") => `<svg class="${cls}" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M68 22 C118 62 118 138 68 178" stroke="currentColor" stroke-width="10"/>
  <path d="M68 22 L32 100 L68 178" stroke="currentColor" stroke-width="3" opacity=".55"/>
  <path d="M32 100 H176" stroke="var(--brand-red,#a22a26)" stroke-width="7"/>
  <path d="M160 86 L182 100 L160 114 Z" fill="var(--brand-red,#a22a26)" stroke="var(--brand-red,#a22a26)" stroke-width="4"/>
  <path d="M44 100 L32 86 M44 100 L32 114 M56 100 L44 86 M56 100 L44 114" stroke="var(--brand-red,#a22a26)" stroke-width="4"/>
</svg>`;
