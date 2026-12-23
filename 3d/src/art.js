export const crest=`<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="38" fill="#fffdf3" stroke="#c59642" stroke-width="2"/><path fill="#086638" d="M40 16C16 5 1 37 22 48C20 72 57 77 58 49C79 36 65 6 40 16Z"/><g fill="#fff"><path id="petal" d="M40 39C37 35 25 31 30 22Q34 17 40 22Q46 17 50 22C55 31 43 35 40 39Z"/><use href="#petal" transform="rotate(120 40 39)"/><use href="#petal" transform="rotate(240 40 39)"/></g></svg>`
export function portrait(girl){
 const brown=girl?'#9a441c':'#a94313',flip=girl?'':'transform="translate(100 0) scale(-1 1)"'
 return `<svg viewBox="0 0 100 108" aria-hidden="true"><g ${flip} fill="#ffdfa5" stroke="#3d231c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
 <path fill="#763513" d="${girl?'M15 36Q20 77 5 67Q6 80 22 74L19 79L36 72L68 75L74 69Q96 81 94 64Q80 76 84 39Z':'M12 37L10 62L16 59L14 68L29 63L68 70L87 65L83 56L92 58L84 38Z'}"/>
 <path fill="#ffe465" d="M38 70L21 80L24 91L36 88L31 110H69L64 88L76 91L80 80L60 70Z"/>
 <path d="M23 82Q2 87 4 96Q6 101 25 91M78 82Q98 87 96 96Q94 101 75 91"/>
 <path fill="#65954f" d="M37 74L45 70L50 78L55 70L63 74L55 83L45 83Z"/>
 ${girl?'<path fill="#728948" d="M50 82Q29 70 37 91L50 86Q71 98 64 77Z"/><path fill="#f69c2e" d="M48 82L52 83L47 100L41 101Z"/>':'<path fill="#6a834a" d="M48 80L54 84L54 102L49 107L45 101Z"/><path stroke="#ea8f25" d="M48 87L52 84M48 94L52 91M47 101L53 97"/>'}
 <ellipse cx="50" cy="45" rx="36" ry="30"/><circle cx="15" cy="51" r="7"/><circle cx="85" cy="51" r="7"/>
 <path fill="${brown}" d="${girl?'M9 47L15 33Q23 10 42 10L37 4L47 9L54 2L53 10Q84 11 91 43L81 37L82 48L69 31L71 43L55 28L58 46L39 27L43 39L31 30L22 48L21 39Z':'M9 46L16 33L7 33L20 23L12 23L38 12L32 4L46 9L64 3L59 10L83 13L73 17L92 25L83 26L95 45L83 40L84 46L70 31L71 40L55 28L59 44L42 29L43 40L30 33L20 48L18 40Z'}"/>
 <path stroke="#dc7931" stroke-width="3" d="M24 27L29 22M34 19L36 18"/>
 <g fill="#271714" stroke="none">${[34,66].map(x=>`<ellipse cx="${x}" cy="51" rx="6.9" ry="8"/><circle cx="${x+2}" cy="48" r="2.7" fill="white"/><ellipse cx="${x<50?27:73}" cy="61" rx="4.9" ry="2.5" fill="#ff9a79"/>`).join('')}</g>
 <path d="M45 61Q51 67 56 61" fill="none"/>${girl?'<path d="M26 45L30 48M74 45L70 48"/>':''}
 </g></svg>`
}
export function carpic(col){return `<svg viewBox="0 0 100 100"><g stroke="#193e52" stroke-width="3" fill="${col}"><rect x="16" y="63" width="14" height="20" rx="5" fill="#193e52"/><rect x="70" y="63" width="14" height="20" rx="5" fill="#193e52"/><path d="M12 57Q16 46 22 45L30 25Q32 19 41 19H59Q68 19 70 25L78 45Q90 47 90 60V74H12Z"/><path fill="#8bd6ee" d="M28 45L36 26H64L72 45Z"/><circle fill="ivory" cx="26" cy="59" r="6"/><circle fill="ivory" cx="74" cy="59" r="6"/><path d="M40 62Q50 70 60 62" fill="none"/></g></svg>`}
