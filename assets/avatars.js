/* Emma and Sofia: original illustrated avatars, shared by the website and the ad images.
   avatarSVG('emma' | 'sofia') returns an <svg> string. The mouth (class "mouth") and eyes (class "eyes")
   can be animated with CSS. */
(function () {
  const LOOK = {
    emma: {
      bg: ['#dbeafe', '#93c5fd'], skin: '#f6d2b8', shade: '#e2a988', lip: '#c4555a', iris: '#3d7a5c',
      hair: ['#c86a3a', '#8f3f1c'], hairHi: '#e59a66', brow: '#7a3517',
      back: 'M57 102C53 64 74 44 100 44c27 0 49 20 44 60-2 14 2 26 8 36-12 8-28 6-36-2H84c-8 8-24 10-36 2 6-10 10-24 9-38Z',
      front: 'M63 100c-4-30 14-52 40-52 25 0 39 18 37 46-8-14-22-24-42-26-8 12-20 24-35 32Z',
      shine: 'M78 62c10-8 26-10 38-4',
      outfit: (c) => `
        <path d="M22 200c4-30 30-48 78-48s74 18 78 48Z" fill="#1e3a8a"/>
        <path d="M84 152 100 184l16-32Z" fill="#fff"/>
        <path d="M80 153 100 186l-9 14H64l8-38Z" fill="#172f73"/>
        <path d="M120 153 100 186l9 14h27l-8-38Z" fill="#172f73"/>
        <circle cx="62" cy="114" r="3.2" fill="#f8fafc"/><circle cx="138" cy="114" r="3.2" fill="#f8fafc"/>`,
    },
    sofia: {
      bg: ['#ccfbf1', '#5eead4'], skin: '#d9a07a', shade: '#bb7d58', lip: '#b04e48', iris: '#5b3a22',
      hair: ['#4a2e1f', '#21130b'], hairHi: '#7b5038', brow: '#2a1a10',
      back: 'M60 98C58 62 78 42 100 42c24 0 44 20 41 56-1 34 6 64 13 88-14 8-32 4-40-8H86c-8 12-26 16-40 8 8-24 15-54 14-88Z',
      front: 'M100 50c-22 0-38 16-37 46 6-14 18-28 36-34Zm0 0c22 0 38 16 37 46-6-14-18-28-36-34Z',
      shine: 'M76 64c6-8 14-12 22-13',
      outfit: (c) => `
        <path d="M22 200c4-30 30-48 78-48s74 18 78 48Z" fill="#0f766e"/>
        <path d="M84 152c6 16 26 16 32 0Z" fill="${c.skin}"/>
        <path d="M86 156c6 14 22 14 28 0" stroke="#e7b84a" stroke-width="1.6" fill="none"/>
        <circle cx="100" cy="167" r="2.6" fill="#e7b84a"/>
        <circle cx="63" cy="117" r="5" stroke="#e7b84a" stroke-width="1.8" fill="none"/>
        <circle cx="137" cy="117" r="5" stroke="#e7b84a" stroke-width="1.8" fill="none"/>`,
    },
  };
  let n = 0;
  window.avatarSVG = function (who) {
    const a = LOOK[who], id = who + (++n);
    const c = { id, skin: a.skin };
    return `<svg viewBox="22 26 156 156" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
  <radialGradient id="bg-${id}" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="${a.bg[0]}"/><stop offset="1" stop-color="${a.bg[1]}"/></radialGradient>
  <linearGradient id="h-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a.hair[0]}"/><stop offset="1" stop-color="${a.hair[1]}"/></linearGradient>
  <radialGradient id="ch-${id}"><stop offset="0" stop-color="#f43f5e" stop-opacity=".28"/><stop offset="1" stop-color="#f43f5e" stop-opacity="0"/></radialGradient>
</defs>
<rect width="200" height="200" fill="url(#bg-${id})"/>
<path d="${a.back}" fill="url(#h-${id})"/>
<path d="M87 124h26v28c0 10-26 10-26 0Z" fill="${a.shade}"/>
${a.outfit(c)}
<ellipse cx="64" cy="103" rx="6" ry="9" fill="${a.shade}"/><ellipse cx="136" cy="103" rx="6" ry="9" fill="${a.shade}"/>
<path d="M100 56c22 0 36 18 36 43 0 25-16 43-36 43s-36-18-36-43c0-25 14-43 36-43Z" fill="${a.skin}"/>
<path d="M88 138c8 6 16 6 24 0-3 5-7 8-12 8s-9-3-12-8Z" fill="${a.shade}" opacity=".5"/>
<circle cx="79" cy="116" r="9" fill="url(#ch-${id})"/><circle cx="121" cy="116" r="9" fill="url(#ch-${id})"/>
<path d="M77 89q8-5 17-1" stroke="${a.brow}" stroke-width="2.8" stroke-linecap="round" fill="none"/>
<path d="M106 88q9-4 17 1" stroke="${a.brow}" stroke-width="2.8" stroke-linecap="round" fill="none"/>
<g class="eyes">
  <path d="M78 101q8-8 16 0q-8 5-16 0Z" fill="#fff"/><path d="M106 101q8-8 16 0q-8 5-16 0Z" fill="#fff"/>
  <circle cx="86" cy="100.6" r="3.9" fill="${a.iris}"/><circle cx="114" cy="100.6" r="3.9" fill="${a.iris}"/>
  <circle cx="86" cy="100.6" r="1.9" fill="#111827"/><circle cx="114" cy="100.6" r="1.9" fill="#111827"/>
  <circle cx="87.3" cy="99.3" r="1.1" fill="#fff"/><circle cx="115.3" cy="99.3" r="1.1" fill="#fff"/>
  <path d="M77 101.5q9-10 18-.5M105 101q9-9.5 18 .5" stroke="#2a1a12" stroke-width="2" stroke-linecap="round" fill="none"/>
</g>
<path d="M100 104q-3.5 8-.5 11.5q2.5 1.5 5-.5" stroke="${a.shade}" stroke-width="2" stroke-linecap="round" fill="none"/>
<g class="mouth">
  <path d="M90 123.5q10 3 20 0q-4 9.5-10 9.5t-10-9.5Z" fill="${a.lip}"/>
  <path d="M90 123.5q5-3.2 10-1.2q5-2 10 1.2q-10 3-20 0Z" fill="${a.lip}" opacity=".85"/>
  <path d="M93 125.6q7 2 14 0q-2 3-7 3t-7-3Z" fill="#fff" opacity=".9"/>
</g>
<path d="${a.front}" fill="url(#h-${id})"/>
<path d="${a.shine}" stroke="${a.hairHi}" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>
</svg>`;
  };
})();
