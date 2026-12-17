/* رسومات SVG أصلية لقطع الكمبيوتر ومراحل التاريخ — بدون شعارات تجارية */
(function(){
let uid=0;
const U=()=>'a'+(++uid);

function cpu(){const g=U();let pins='';for(let i=0;i<14;i++){const p=40+i*12;pins+=`<rect x="${p}" y="18" width="4" height="12" rx="1" fill="url(#${g}p)"/><rect x="${p}" y="210" width="4" height="12" rx="1" fill="url(#${g}p)"/><rect x="18" y="${p}" width="12" height="4" rx="1" fill="url(#${g}p)"/><rect x="210" y="${p}" width="12" height="4" rx="1" fill="url(#${g}p)"/>`}
return `<svg viewBox="0 0 240 240" class="art art-cpu"><defs>
<linearGradient id="${g}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c3a2c"/><stop offset="1" stop-color="#0b1f17"/></linearGradient>
<linearGradient id="${g}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6fb"/><stop offset=".45" stop-color="#b9c0cf"/><stop offset=".55" stop-color="#d9dee8"/><stop offset="1" stop-color="#8d95a6"/></linearGradient>
<linearGradient id="${g}p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#b8841f"/></linearGradient>
<linearGradient id="${g}sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="${g}c"><rect x="52" y="52" width="136" height="136" rx="10"/></clipPath></defs>
${pins}<rect x="28" y="28" width="184" height="184" rx="14" fill="url(#${g}s)" stroke="#2e6b4f" stroke-width="2"/>
<g stroke="#3fae7c" stroke-opacity=".35" fill="none">${[0,1,2,3,4,5].map(i=>`<path d="M36 ${44+i*30} h10 l6 6"/><path d="M204 ${44+i*30} h-10 l-6 6"/>`).join('')}</g>
<g fill="#c8a24a">${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${40+i*20}" y="196" width="10" height="5" rx="1"/>`).join('')}</g>
<rect x="52" y="52" width="136" height="136" rx="10" fill="url(#${g}m)" stroke="#6c7486"/>
<g clip-path="url(#${g}c)"><rect class="shine" x="-60" y="40" width="50" height="200" fill="url(#${g}sh)" transform="rotate(25 120 120)"/></g>
<text x="120" y="112" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="15" font-weight="700" fill="#4b5263">CORE</text>
<text x="120" y="132" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="10" fill="#6b7385">8C · 16T · 5.6GHz</text>
<circle cx="66" cy="174" r="4" fill="none" stroke="#6b7385"/><path d="M60 180 l12 -12" stroke="#6b7385"/>
</svg>`}

function gpu(){const g=U();const fan=(cx)=>`<g class="fan" style="transform-origin:${cx}px 95px"><circle cx="${cx}" cy="95" r="50" fill="#0d1117" stroke="#2b3240" stroke-width="3"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M${cx} 95 q 14 -30 4 -46 q -16 8 -8 46z" fill="url(#${g}b)" transform="rotate(${i*40} ${cx} 95)"/>`).join('')}<circle cx="${cx}" cy="95" r="13" fill="#1a1f29" stroke="#7c5cff" stroke-width="2"/><circle cx="${cx}" cy="95" r="4" fill="#7c5cff"/></g>`;
return `<svg viewBox="0 0 420 200" class="art art-gpu"><defs>
<linearGradient id="${g}sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4252"/><stop offset=".5" stop-color="#1b2029"/><stop offset="1" stop-color="#0e1117"/></linearGradient>
<linearGradient id="${g}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b4456"/><stop offset="1" stop-color="#151a22"/></linearGradient>
<linearGradient id="${g}rgb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#00e5ff"/><stop offset=".5" stop-color="#7c5cff"/><stop offset="1" stop-color="#ff3d9a"/></linearGradient></defs>
<rect x="30" y="168" width="250" height="14" fill="#1f6b46"/><g fill="#e6b54a">${Array.from({length:30},(_,i)=>`<rect x="${36+i*8}" y="170" width="5" height="12"/>`).join('')}</g>
<rect x="10" y="20" width="400" height="150" rx="16" fill="url(#${g}sh)" stroke="#4a5366" stroke-width="2"/>
<path d="M20 30 L150 30 L170 48 L400 48" stroke="url(#${g}rgb)" stroke-width="3" fill="none" class="rgb-line"/>
${fan(85)}${fan(210)}${fan(335)}
<rect x="0" y="16" width="14" height="160" rx="3" fill="#9aa3b5"/><g fill="#2b3240">${[0,1,2,3,4,5,6].map(i=>`<rect x="3" y="${28+i*20}" width="8" height="12" rx="2"/>`).join('')}</g>
</svg>`}

function ram(){const g=U();let chips='';for(let i=0;i<8;i++)chips+=`<rect x="${34+i*44}" y="42" width="34" height="40" rx="3" fill="#13161d" stroke="#3b4254"/>`;
return `<svg viewBox="0 0 420 150" class="art art-ram"><defs>
<linearGradient id="${g}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9ecf3"/><stop offset="1" stop-color="#7d8597"/></linearGradient>
<linearGradient id="${g}rgb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#00e5ff"/><stop offset=".5" stop-color="#7c5cff"/><stop offset="1" stop-color="#ff3d9a"/></linearGradient></defs>
<rect x="14" y="10" width="392" height="14" rx="5" fill="url(#${g}rgb)" class="rgb-bar"/>
<rect x="14" y="22" width="392" height="96" rx="6" fill="#1d6a47"/>${chips}
<path d="M14 30 h392 v50 l-14 10 h-364 l-14 -10z" fill="url(#${g}h)" opacity=".92"/>
<path d="M40 40 l40 30 M120 40 l40 30 M200 40 l40 30 M280 40 l40 30" stroke="#fff" stroke-opacity=".35" stroke-width="6"/>
<text x="210" y="66" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="15" font-weight="800" fill="#2b3140">DDR5 · 6000MT/s</text>
<g fill="#e6b54a">${Array.from({length:44},(_,i)=>i===21?'':`<rect x="${20+i*8.9}" y="118" width="5.5" height="16" rx="1"/>`).join('')}</g>
<rect x="14" y="118" width="392" height="2" fill="#1d6a47"/></svg>`}

function mobo(){const g=U();
return `<svg viewBox="0 0 320 360" class="art art-mobo"><defs>
<linearGradient id="${g}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a2130"/><stop offset="1" stop-color="#0c1018"/></linearGradient>
<linearGradient id="${g}hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b6478"/><stop offset="1" stop-color="#262c38"/></linearGradient></defs>
<rect x="6" y="6" width="308" height="348" rx="10" fill="url(#${g}b)" stroke="#2c3446" stroke-width="2"/>
<g class="traces" stroke="#00e5ff" stroke-opacity=".35" fill="none" stroke-width="1.5">
<path d="M150 120 V170 H60 V250"/><path d="M180 120 V150 H250 V95"/><path d="M120 92 H70 V60"/><path d="M200 210 H290 V300"/><path d="M150 180 V230 H110 V320"/></g>
<rect x="14" y="16" width="60" height="120" rx="6" fill="url(#${g}hs)"/><g stroke="#1b2029" stroke-width="3">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M20 ${28+i*13} h48"/>`).join('')}</g>
<rect x="95" y="40" width="110" height="110" rx="6" fill="#0a0d13" stroke="#7c5cff" stroke-width="2"/><rect x="113" y="58" width="74" height="74" rx="4" fill="none" stroke="#3b4254" stroke-dasharray="3 3"/>
<text x="150" y="100" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#7c5cff">SOCKET</text>
<rect x="85" y="28" width="130" height="8" rx="3" fill="url(#${g}hs)"/><rect x="85" y="154" width="130" height="8" rx="3" fill="url(#${g}hs)"/>
${[0,1,2,3].map(i=>`<rect x="${232+i*18}" y="26" width="10" height="150" rx="2" fill="#2a3142" stroke="${i%2?'#ff3d9a':'#00e5ff'}" stroke-opacity=".6"/>`).join('')}
<rect x="24" y="196" width="250" height="14" rx="3" fill="#2a3142" stroke="#c7ccd8" stroke-opacity=".6"/><rect x="24" y="250" width="250" height="10" rx="3" fill="#2a3142"/>
<rect x="40" y="220" width="130" height="18" rx="4" fill="url(#${g}hs)"/><text x="105" y="233" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9" fill="#cfd5e2">M.2 NVMe</text>
<rect x="210" y="280" width="70" height="60" rx="8" fill="url(#${g}hs)"/><circle cx="245" cy="310" r="12" fill="#0a0d13" stroke="#ff3d9a"/>
${[0,1,2,3,4,5].map(i=>`<circle cx="${30+i*14}" cy="${300+(i%2)*14}" r="5" fill="#363e50" stroke="#6b7385"/>`).join('')}
<rect x="296" y="200" width="10" height="70" rx="2" fill="#2a3142"/></svg>`}

function ssd(){const g=U();
return `<svg viewBox="0 0 420 110" class="art art-ssd"><defs><linearGradient id="${g}l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#11151c"/><stop offset="1" stop-color="#262d3b"/></linearGradient></defs>
<rect x="10" y="18" width="390" height="74" rx="5" fill="#1d6a47"/>
<g fill="#e6b54a">${Array.from({length:22},(_,i)=>i===5?'':`<rect x="${12+i*0}" y="${24+i*3}" width="0" height="0"/>`).join('')}</g>
<g fill="#e6b54a">${Array.from({length:9},(_,i)=>`<rect x="398" y="${26+i*7}" width="12" height="4"/>`).join('')}</g>
<path d="M22 55 a10 10 0 1 1 0 .1" fill="#0b0e13"/>
<rect x="60" y="28" width="70" height="54" rx="3" fill="#0d1016" stroke="#3b4254"/><text x="95" y="60" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9" fill="#7c5cff">CTRL</text>
<rect x="148" y="28" width="104" height="54" rx="3" fill="url(#${g}l)" stroke="#3b4254"/><rect x="266" y="28" width="104" height="54" rx="3" fill="url(#${g}l)" stroke="#3b4254"/>
<text x="200" y="60" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9" fill="#9aa3b5">NAND</text><text x="318" y="60" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9" fill="#9aa3b5">NAND</text>
<g class="flow" fill="#00e5ff">${[0,1,2,3,4].map(i=>`<circle cx="${140+i*50}" cy="96" r="2.5" style="animation-delay:${i*.2}s"/>`).join('')}</g></svg>`}

function psu(){const g=U();
return `<svg viewBox="0 0 300 200" class="art art-psu"><defs><linearGradient id="${g}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2e3442"/><stop offset="1" stop-color="#11151c"/></linearGradient></defs>
<rect x="10" y="20" width="280" height="160" rx="10" fill="url(#${g}c)" stroke="#4a5366" stroke-width="2"/>
<g class="fan" style="transform-origin:110px 100px"><circle cx="110" cy="100" r="62" fill="#0b0e13" stroke="#2b3240" stroke-width="3"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M110 100 q 18 -36 6 -56 q -20 10 -10 56z" fill="#232a36" transform="rotate(${i*51} 110 100)"/>`).join('')}</g>
<g stroke="#4a5366" stroke-width="2" fill="none"><circle cx="110" cy="100" r="40"/><circle cx="110" cy="100" r="62"/><path d="M48 100 h124 M110 38 v124"/></g>
<circle cx="110" cy="100" r="10" fill="#ffb020"/>
<rect x="196" y="44" width="78" height="40" rx="6" fill="#0b0e13" stroke="#ffb020"/><text x="235" y="69" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="800" fill="#ffb020">850W</text>
<rect x="196" y="96" width="78" height="22" rx="4" fill="#ffd27a"/><text x="235" y="111" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" font-weight="800" fill="#3a2a05">80+ GOLD</text>
<g fill="#0b0e13">${[0,1,2].map(i=>`<rect x="${200+i*24}" y="132" width="18" height="30" rx="3" stroke="#4a5366"/>`).join('')}</g></svg>`}

function cooler(){const g=U();
return `<svg viewBox="0 0 320 220" class="art art-cooler"><defs><linearGradient id="${g}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b5366"/><stop offset="1" stop-color="#1b2029"/></linearGradient>
<linearGradient id="${g}rgb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00e5ff"/><stop offset="1" stop-color="#ff3d9a"/></linearGradient></defs>
<rect x="10" y="14" width="300" height="70" rx="8" fill="url(#${g}r)"/><g stroke="#11151c" stroke-width="2">${Array.from({length:36},(_,i)=>`<path d="M${18+i*8} 20 v58"/>`).join('')}</g>
${[0,1,2].map(i=>{const cx=60+i*100;return `<g class="fan" style="transform-origin:${cx}px 49px"><circle cx="${cx}" cy="49" r="30" fill="#0b0e13" fill-opacity=".85" stroke="url(#${g}rgb)" stroke-width="2.5"/>${[0,1,2,3,4,5,6].map(k=>`<path d="M${cx} 49 q 9 -18 3 -28 q -10 5 -5 28z" fill="#2a3142" transform="rotate(${k*51} ${cx} 49)"/>`).join('')}</g>`}).join('')}
<path d="M70 84 C 70 140, 140 120, 140 160" stroke="#1b2029" stroke-width="10" fill="none"/><path d="M110 84 C 110 130, 180 120, 180 160" stroke="#1b2029" stroke-width="10" fill="none"/>
<circle cx="160" cy="178" r="34" fill="#0b0e13" stroke="url(#${g}rgb)" stroke-width="4" class="pump"/><circle cx="160" cy="178" r="20" fill="none" stroke="#7c5cff" stroke-dasharray="6 6" class="spin"/></svg>`}

function pcCase(){const g=U();
return `<svg viewBox="0 0 300 380" class="art art-case"><defs><linearGradient id="${g}gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fd8ff" stop-opacity=".18"/><stop offset=".5" stop-color="#9fd8ff" stop-opacity=".04"/><stop offset="1" stop-color="#9fd8ff" stop-opacity=".14"/></linearGradient>
<linearGradient id="${g}rgb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00e5ff"/><stop offset=".5" stop-color="#7c5cff"/><stop offset="1" stop-color="#ff3d9a"/></linearGradient></defs>
<rect x="10" y="10" width="280" height="350" rx="14" fill="#0d1118" stroke="#3a4252" stroke-width="3"/>
${[0,1,2].map(i=>`<g class="fan" style="transform-origin:258px ${70+i*100}px"><circle cx="258" cy="${70+i*100}" r="26" fill="none" stroke="url(#${g}rgb)" stroke-width="3"/>${[0,1,2,3,4].map(k=>`<path d="M258 ${70+i*100} q 8 -16 2 -24 q -9 4 -4 24z" fill="#2a3142" transform="rotate(${k*72} 258 ${70+i*100})"/>`).join('')}</g>`).join('')}
<rect x="30" y="40" width="190" height="230" rx="6" fill="#141a25" stroke="#273041"/><rect x="90" y="70" width="54" height="54" rx="4" fill="#232b3a" stroke="#7c5cff"/>
<rect x="160" y="60" width="6" height="80" fill="#00e5ff" opacity=".7"/><rect x="172" y="60" width="6" height="80" fill="#ff3d9a" opacity=".7"/>
<rect x="40" y="170" width="170" height="38" rx="5" fill="#222a38" stroke="#4a5366"/><path d="M45 208 h160" stroke="url(#${g}rgb)" stroke-width="2"/>
<rect x="30" y="290" width="190" height="56" rx="6" fill="#111620" stroke="#273041"/><text x="125" y="323" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" fill="#6b7385">PSU</text>
<rect x="10" y="10" width="280" height="350" rx="14" fill="url(#${g}gl)"/><path d="M40 20 l60 340" stroke="#fff" stroke-opacity=".06" stroke-width="30"/></svg>`}

function monitor(){return `<svg viewBox="0 0 320 240" class="art"><rect x="10" y="10" width="300" height="180" rx="12" fill="#0b0e13" stroke="#3a4252" stroke-width="3"/><rect x="22" y="22" width="276" height="156" rx="4" fill="#101826"/><path d="M22 150 C 80 90, 140 170, 200 110 S 280 80, 298 100 V178 H22Z" fill="#7c5cff" opacity=".35"/><circle cx="240" cy="60" r="18" fill="#ffb020" opacity=".8"/><rect x="140" y="190" width="40" height="26" fill="#2a3142"/><rect x="100" y="214" width="120" height="10" rx="5" fill="#3a4252"/></svg>`}

/* ---------- رسومات التاريخ ---------- */
const H={
abacus:()=>`<svg viewBox="0 0 200 140" class="art"><rect x="10" y="10" width="180" height="120" rx="8" fill="none" stroke="#c8a24a" stroke-width="6"/>${[0,1,2,3,4].map(r=>`<path d="M14 ${32+r*20} h172" stroke="#8a6d2a" stroke-width="2"/>${[0,1,2,3,4,5].map(b=>`<ellipse cx="${(b<(r%3+2)?28+b*16:110+b*14)}" cy="${32+r*20}" rx="8" ry="7" fill="${r%2?'#ff7a45':'#ffb020'}"/>`).join('')}`).join('')}</svg>`,
khwarizmi:()=>`<svg viewBox="0 0 200 140" class="art"><rect x="30" y="10" width="140" height="120" rx="6" fill="#f3e6c4"/><rect x="30" y="10" width="140" height="120" rx="6" fill="none" stroke="#b58a3c" stroke-width="3"/><text x="100" y="52" text-anchor="middle" font-size="26" font-weight="800" fill="#6b4a12">x² + 10x</text><text x="100" y="86" text-anchor="middle" font-size="26" font-weight="800" fill="#6b4a12">= 39</text><path d="M50 104 h100" stroke="#b58a3c" stroke-width="2" stroke-dasharray="4 4"/></svg>`,
pascal:()=>`<svg viewBox="0 0 200 140" class="art"><rect x="14" y="30" width="172" height="90" rx="8" fill="#a8743a" stroke="#6b4a12" stroke-width="3"/>${[0,1,2,3,4].map(i=>`<g class="spin-slow" style="transform-origin:${38+i*31}px 75px"><circle cx="${38+i*31}" cy="75" r="13" fill="#f0d9a0" stroke="#6b4a12" stroke-width="2"/>${[0,1,2,3,4,5,6,7,8,9].map(k=>`<circle cx="${38+i*31+9*Math.cos(k*.628)}" cy="${75+9*Math.sin(k*.628)}" r="1.5" fill="#6b4a12"/>`).join('')}</g>`).join('')}<rect x="30" y="40" width="140" height="12" rx="3" fill="#f0d9a0"/></svg>`,
babbage:()=>`<svg viewBox="0 0 200 140" class="art">${[[60,70,40],[125,55,28],[140,105,22],[90,115,18]].map(([x,y,r],i)=>`<g class="${i%2?'spin-slow-r':'spin-slow'}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="#c8a24a" stroke="#6b4a12" stroke-width="2"/>${Array.from({length:12},(_,k)=>`<rect x="${x-3}" y="${y-r-6}" width="6" height="8" fill="#c8a24a" stroke="#6b4a12" transform="rotate(${k*30} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r*.35}" fill="#6b4a12"/></g>`).join('')}</svg>`,
punch:()=>`<svg viewBox="0 0 200 140" class="art"><path d="M14 22 h160 l14 14 v86 h-174z" fill="#f2e3b6" stroke="#b58a3c" stroke-width="2"/>${Array.from({length:12},(_,c)=>Array.from({length:7},(_,r)=>((c*7+r*3)%5===0)?`<rect x="${24+c*13}" y="${34+r*12}" width="6" height="8" fill="#3a2a05"/>`:'').join('')).join('')}</svg>`,
turing:()=>`<svg viewBox="0 0 200 140" class="art"><g class="tape">${Array.from({length:14},(_,i)=>`<rect x="${-20+i*30}" y="70" width="28" height="34" fill="#11151c" stroke="#00e5ff" stroke-opacity=".6"/><text x="${-6+i*30}" y="93" text-anchor="middle" font-family="ui-monospace,monospace" font-size="16" fill="#00e5ff">${(i*7)%3?1:0}</text>`).join('')}</g><path d="M86 30 h28 v22 l-14 14 l-14 -14z" fill="#ff3d9a"/><text x="100" y="47" text-anchor="middle" font-size="11" fill="#fff" font-family="ui-monospace,monospace">q₁</text></svg>`,
eniac:()=>`<svg viewBox="0 0 200 140" class="art"><rect x="8" y="14" width="184" height="114" fill="#1d222c" stroke="#3a4252" stroke-width="2"/>${[0,1,2,3].map(p=>`<rect x="${14+p*45}" y="20" width="40" height="102" fill="#262d39"/>${Array.from({length:12},(_,k)=>`<circle class="blink" style="animation-delay:${(p*12+k)*.13%1.7}s" cx="${22+p*45+(k%3)*12}" cy="${30+Math.floor(k/3)*22}" r="4" fill="#ffb020"/>`).join('')}`).join('')}</svg>`,
tube:()=>`<svg viewBox="0 0 200 140" class="art"><path d="M80 120 V60 a20 20 0 0 1 40 0 V120z" fill="#9fd8ff" fill-opacity=".18" stroke="#9fd8ff" stroke-width="2"/><rect x="74" y="118" width="52" height="14" rx="3" fill="#3a4252"/><path d="M92 112 V78 h16 V112" stroke="#ff7a45" stroke-width="3" fill="none" class="glow"/><circle cx="100" cy="66" r="6" fill="#ffb020" class="glow"/></svg>`,
transistor:()=>`<svg viewBox="0 0 200 140" class="art"><path d="M70 30 h60 v40 a30 12 0 0 1 -60 0z" fill="#2a3142" stroke="#6b7385" stroke-width="2"/><ellipse cx="100" cy="30" rx="30" ry="8" fill="#3a4252"/>${[80,100,120].map(x=>`<path d="M${x} 80 V130" stroke="#c7ccd8" stroke-width="4"/>`).join('')}<text x="100" y="58" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#c7ccd8">NPN</text></svg>`,
ic:()=>`<svg viewBox="0 0 200 140" class="art"><rect x="40" y="35" width="120" height="70" rx="4" fill="#15191f" stroke="#3a4252" stroke-width="2"/>${Array.from({length:8},(_,i)=>`<rect x="${48+i*14}" y="22" width="6" height="14" fill="#c7ccd8"/><rect x="${48+i*14}" y="104" width="6" height="14" fill="#c7ccd8"/>`).join('')}<circle cx="54" cy="50" r="4" fill="#3a4252"/><text x="100" y="76" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" font-weight="800" fill="#c8a24a">4004</text></svg>`,
pc:()=>`<svg viewBox="0 0 200 140" class="art"><rect x="34" y="10" width="110" height="84" rx="8" fill="#e8e1cf" stroke="#9c9480" stroke-width="2"/><rect x="44" y="20" width="90" height="62" rx="4" fill="#0f1a12"/><text x="52" y="40" font-family="ui-monospace,monospace" font-size="10" fill="#3dff7a">C:\\&gt; _</text><rect x="20" y="96" width="160" height="22" rx="3" fill="#ddd5c0" stroke="#9c9480"/><rect x="40" y="122" width="120" height="12" rx="3" fill="#cfc7b1" stroke="#9c9480"/><rect x="128" y="102" width="40" height="5" fill="#2b2b2b"/></svg>`,
gui:()=>`<svg viewBox="0 0 200 140" class="art"><rect x="20" y="14" width="160" height="108" rx="6" fill="#dfe6f2" stroke="#6b7385" stroke-width="2"/><rect x="20" y="14" width="160" height="14" rx="6" fill="#7c5cff"/><rect x="36" y="40" width="70" height="50" fill="#fff" stroke="#6b7385"/><rect x="36" y="40" width="70" height="9" fill="#9aa3b5"/><rect x="96" y="60" width="70" height="50" fill="#fff" stroke="#6b7385"/><rect x="96" y="60" width="70" height="9" fill="#00b8d4"/><path class="cursor" d="M120 88 l0 18 l5 -5 l4 9 l3 -1 l-4 -9 l7 0z" fill="#000" stroke="#fff"/></svg>`,
web:()=>`<svg viewBox="0 0 200 140" class="art"><g class="spin-slow" style="transform-origin:100px 70px"><circle cx="100" cy="70" r="52" fill="none" stroke="#00e5ff" stroke-width="2"/><ellipse cx="100" cy="70" rx="22" ry="52" fill="none" stroke="#00e5ff" stroke-width="1.5"/><ellipse cx="100" cy="70" rx="42" ry="52" fill="none" stroke="#00e5ff" stroke-opacity=".5"/><path d="M48 70 h104 M56 44 h88 M56 96 h88" stroke="#00e5ff" stroke-opacity=".7"/></g><text x="100" y="134" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#7c5cff">www</text></svg>`,
gpuh:()=>gpu(),
phone:()=>`<svg viewBox="0 0 200 140" class="art"><rect x="72" y="6" width="56" height="128" rx="12" fill="#0b0e13" stroke="#6b7385" stroke-width="2"/><rect x="77" y="16" width="46" height="108" rx="6" fill="#1b2440"/>${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${82+(i%3)*14}" y="${24+Math.floor(i/3)*16}" width="10" height="10" rx="3" fill="${['#ff3d9a','#00e5ff','#ffb020','#7c5cff'][i%4]}"/>`).join('')}</svg>`,
ai:()=>`<svg viewBox="0 0 200 140" class="art">${(()=>{let s='';const L=[[40,[30,70,110]],[100,[20,55,90,125]],[160,[45,95]]];for(let a=0;a<2;a++)for(const y1 of L[a][1])for(const y2 of L[a+1][1])s+=`<path d="M${L[a][0]} ${y1} L${L[a+1][0]} ${y2}" stroke="#7c5cff" stroke-opacity=".45"/>`;for(const [x,ys] of L)for(const y of ys)s+=`<circle class="blink" style="animation-delay:${(x+y)%9/10}s" cx="${x}" cy="${y}" r="7" fill="#00e5ff"/>`;return s})()}</svg>`,
cache3d:()=>`<svg viewBox="0 0 200 140" class="art"><path d="M40 90 l60 -25 l60 25 l-60 25z" fill="#1d6a47"/><path d="M60 78 l40 -17 l40 17 l-40 17z" fill="#7c5cff" class="float"/><path d="M60 62 l40 -17 l40 17 l-40 17z" fill="#00e5ff" fill-opacity=".8" class="float2"/><text x="100" y="132" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#00e5ff">3D V-Cache</text></svg>`
};

window.ART={cpu,gpu,ram,mobo,ssd,psu,cooler,pcCase,monitor,H};
})();
