function l(t,e=34){const o=String(t??0).match(/(\d)/),c=o?Number(o[1]):0,f=[{c1:"#f9eff7",c2:"#d7e4e4"},{c1:"#bae6fd",c2:"#3b82f6"},{c1:"#f3e8ff",c2:"#c084fc"},{c1:"#bbf7d0",c2:"#16a34a"},{c1:"#fed7aa",c2:"#f97316"},{c1:"#e0f2fe",c2:"#0284c7"},{c1:"#fef08a",c2:"#eab308"},{c1:"#fde68a",c2:"#d97706"},{c1:"#a7f3d0",c2:"#059669"}][c]||{c1:"#f9eff7",c2:"#d7e4e4"},r='<path d="M24 14v18M19 18h10M16 26c0 5 16 5 16 0" fill="none" stroke="#8c6b30" stroke-width="2.1" stroke-linecap="round"/><circle cx="24" cy="13" r="2.2" fill="none" stroke="#8c6b30" stroke-width="1.8"/>',s=`<circle cx="24" cy="24" r="8.2" fill="none" stroke="#8c6b30" stroke-width="1.9"/><path d="M24 11.5v25M11.5 24h25M15.2 15.2l17.6 17.6M32.8 15.2l-17.6 17.6" stroke="#8c6b30" stroke-width="1.6" stroke-linecap="round"/><circle cx="24" cy="24" r="5.2" fill="url(#gem_${c})" stroke="#8c6b30" stroke-width="1.3"/><circle cx="24" cy="24" r="1.6" fill="#fffdf7"/>`;return`<svg viewBox="0 0 48 48" width="${e}" height="${e}" style="display:block; filter:drop-shadow(0 2px 5px rgba(59,51,58,0.16));">
    <defs>
      <radialGradient id="pearlBase_${c}" cx="30%" cy="25%" r="75%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="52%" stop-color="#f9eff7"/>
        <stop offset="85%" stop-color="#e8eff0"/>
        <stop offset="100%" stop-color="#d5dce0"/>
      </radialGradient>
      <radialGradient id="gem_${c}" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="45%" stop-color="${f.c1}"/>
        <stop offset="100%" stop-color="${f.c2}"/>
      </radialGradient>
    </defs>
    <circle cx="24" cy="24" r="21.5" fill="url(#pearlBase_${c})" stroke="#c5a059" stroke-width="1.8"/>
    <circle cx="24" cy="24" r="18.2" fill="none" stroke="#c5a059" stroke-width="0.75" stroke-opacity="0.75"/>
    ${c===0?r:s}
  </svg>`}export{l as getPearlBadgeSVG};
