// Change this value to rename the brand across the page.
const BRAND_NAME = 'Naadan Quiz';
document.querySelectorAll('[data-brand]').forEach(el => el.textContent = BRAND_NAME);
document.title = `${BRAND_NAME} — Think beyond the obvious`;
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav-links');
const services = document.querySelector('#services');
const menu = document.querySelector('#service-menu');
function closeDropdown(){menu.hidden=true;services.setAttribute('aria-expanded','false');}
function closeNav(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');closeDropdown();}
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');if(!open)closeDropdown();});
services.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;services.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('click',e=>{if(!e.target.closest('.dropdown'))closeDropdown();if(!e.target.closest('.nav'))closeNav();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!menu.hidden){closeDropdown();services.focus();}else if(nav.classList.contains('open')){closeNav();toggle.focus();}}});
window.addEventListener('resize',()=>{if(window.innerWidth>640)closeNav();});
// Fixed illustrative answers; no live rarity or database is used.
const answers = {'periyar':10,'bharathapuzha':15,'bharathapuzha river':15,'pamba':30,'chaliyar':60,'chalakudy':85,'chalakudy river':85,'achankovil':85,'kallada':85,'kabani':60,'valapattanam':85,'karamana':60,'meenachil':60,'pamba river':30,'periyar river':10,'chaliyar river':60};
document.querySelector('#quiz-form').addEventListener('submit',e=>{e.preventDefault();const answer=document.querySelector('#answer').value.trim().toLowerCase().replace(/\s+/g,' ');const result=document.querySelector('#result');if(Object.hasOwn(answers,answer)){result.textContent=`Correct! ${answers[answer]} / 100 sample points. Try another river.`;}else{result.textContent='Not in this small demo list. Try Periyar, Pamba, Chaliyar or Achankovil.';}});
const dialog=document.querySelector('#info-dialog');
const info={privacy:['Privacy Policy','This demo does not store or send your quiz answers. External fonts and icons may be loaded from third-party services.'],terms:['Terms','This is a demonstration of a Kerala-themed trivia concept. Scores are illustrative and do not represent a live competition.']};
document.querySelectorAll('[data-dialog]').forEach(button=>button.addEventListener('click',()=>{const [title,text]=info[button.dataset.dialog];document.querySelector('#dialog-title').textContent=title;document.querySelector('#dialog-text').textContent=text;dialog.showModal();}));
document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
