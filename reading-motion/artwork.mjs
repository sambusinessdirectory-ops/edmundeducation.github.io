// Original vector illustrations. All movement runs on the reader's pause / replay clock.
// The outer group positions each object, leaving its inner transform free for motion.
const group=(pose,content)=>`<g transform="${pose}">${content}</g>`;
const svg=(w,h,content,cls='')=>`<svg aria-hidden="true" class="art ${cls}" viewBox="0 0 ${w} ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
export const mushroom=(k=1)=>group(`translate(0 0) scale(${k})`,`
 <path fill="#fff2c9" stroke="#ad6c40" stroke-width="2" d="M-13 0Q-1 19-20 48Q-29 69 1 68Q26 68 19 46Q6 18 13 0Z"/>
 <path fill="#913d27" d="M-65 2Q0-42 65 2Q29 39-65 2Z"/>
 <path d="M-53 3L-14 12M-36 1L-12 9M29 6L13 11M53 2L17 13" stroke="#fbaf66" stroke-width="3"/>
 <path fill="#ea7541" d="M-67 4C-59-32-32-56 2-56Q52-56 67 4Q0-7-67 4"/>
 <path d="M-46-22Q-31-46-7-46" stroke="#ffc172" stroke-width="6"/>
 <path d="M-63-1Q5-15 64-1" stroke="#ffc076" stroke-width="3"/>`);
// Small objects used as visual anchors for the statements, never as answer keys.
const drawings={
 mushroom:mushroom(.53),
 book:'<path fill="#d68e37" d="M-34-25H34V25H-34Z"/><path fill="#fff9da" stroke="#305d57" stroke-width="2" d="M0-19Q-18-30-30-27V19Q-15 16 0 23Q17 16 30 19V-27Q14-29 0-19V23M-23-12L-7-8M7-8L23-12M7 1L23-3M-23-3L-7 1"/>',
 clock:'<circle r="31" fill="#fffcef" stroke="#347567" stroke-width="5"/><path stroke="#d76936" stroke-width="4" d="M0-21V0L15 10"/><circle fill="#295545" r="4"/>',
 glass:'<path stroke="#9c5c29" stroke-width="12" d="M9 12L28 32"/><circle cx="-8" cy="-7" r="22" fill="#c5efed" stroke="#1b675f" stroke-width="6"/><path stroke="white" stroke-width="5" d="M-19-8Q-19-16-10-18"/>',
 pot:'<path d="M-29-10H29V15Q29 25 20 25H-20Q-29 25-29 15Z" fill="#dc7142"/><path stroke="#18483e" stroke-width="5" d="M-35-10H35M-8-14Q0-28 8-14M-34-2H-29M34-2H29"/>',
};
export const object=key=>svg(80,80,group('translate(40 40)',drawings[key]),'object');
