import './style.scss';
import Swiper from 'swiper';
import {Navigation,Pagination,A11y} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {properties,money} from './data.js';
const $=s=>document.querySelector(s);
const filters=$('#filters'),grid=$('#properties'),dialog=$('#details');
let gallery,selected,opener;
function render(){
 const f=new FormData(filters);
 const list=properties.filter(p=>(!f.get('type')||p.type===f.get('type'))&&p.price<=Number(f.get('price'))&&p.area>=Number(f.get('area')));
 $('#count').textContent=list.length+' properties';
 grid.innerHTML=list.map(p=>`<article class="property"><button class="property-image" data-id="${p.id}" aria-label="View ${p.name}"><img loading="lazy" src="${p.images[0]}" alt="Illustrative architecture for ${p.name}"><span>${p.type}</span></button><p class="eyebrow">${p.location}</p><div class="property-title"><h3>${p.name}</h3><strong>${money(p.price)}</strong></div><p>${p.area} m² · ${p.beds} bedrooms</p><button class="text-button" data-id="${p.id}">View property ↗</button></article>`).join('')||'<p>No properties match these filters.</p>';
}
filters.addEventListener('change',render);
filters.addEventListener('submit',e=>e.preventDefault());
filters.addEventListener('reset',()=>queueMicrotask(render));
grid.addEventListener('click',e=>{
 const button=e.target.closest('[data-id]');if(!button)return;
 selected=properties.find(p=>p.id===Number(button.dataset.id));if(!selected)return;
 opener=button;gallery?.destroy(true,true);
 $('.swiper-wrapper').innerHTML=selected.images.map((src,i)=>`<div class="swiper-slide"><img src="${src}" alt="Illustrative property photo ${i+1}"></div>`).join('');
 $('#detail-text').innerHTML=`<p class="eyebrow">${selected.location} / ${selected.type}</p><h2 id="detail-title">${selected.name}</h2><p>${money(selected.price)} · ${selected.area} m² · ${selected.beds} bedrooms</p><p>Explore a curated architectural concept with considered interiors and generous living spaces. Images and listing details are illustrative.</p>`;
 dialog.showModal();
 gallery=new Swiper('.swiper',{modules:[Navigation,Pagination,A11y],navigation:{nextEl:'.swiper-button-next',prevEl:'.swiper-button-prev'},pagination:{el:'.swiper-pagination',clickable:true}});
});
$('#close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{gallery?.destroy(true,true);gallery=undefined;opener?.focus()});
$('#enquire').addEventListener('click',()=>{dialog.close();$('#contact-form textarea').value='I would like to enquire about '+selected.name+'.';$('#contact-form input').focus();});
$('#contact-form').addEventListener('submit',e=>{e.preventDefault();if(!e.target.reportValidity())return;$('#status').textContent='Demo enquiry completed. No information was sent.';e.target.reset()});
const menu=$('#menu'),nav=$('#nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
render();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){gsap.registerPlugin(ScrollTrigger);gsap.from('.hero-content',{opacity:0,y:30,duration:1});document.querySelectorAll('.section h2').forEach(el=>gsap.from(el,{opacity:0,y:24,duration:.7,scrollTrigger:{trigger:el,start:'top 90%',once:true}}))}
