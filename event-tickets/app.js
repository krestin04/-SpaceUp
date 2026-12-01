'use strict';
const free = new URLSearchParams(location.search).get('event') === 'free';
const eventData = free ? { title: 'ОТКРЫТАЯ ВСТРЕЧА', category: 'ОТКРЫТАЯ ВСТРЕЧА', tickets: [{name:'Участие',description:'Один гость на открытой встрече',price:0}] } : { title:'ТОЧКА ВСТРЕЧИ', category:'ВСТРЕЧА', tickets:[{name:'Стандарт',description:'Вход на встречу и участие в программе',price:700},{name:'Поддержка',description:'Билет для тех, кто хочет поддержать идею',price:1200}] };
const $ = s => document.querySelector(s);
const money = n => n ? `${new Intl.NumberFormat('ru-RU').format(n)} ₽` : 'Бесплатно';
let selected = 0, quantity = 1;
const options = $('#ticketOptions');
options.innerHTML = eventData.tickets.map((t,i)=>`<label class="option"><input type="radio" name="ticket" value="${i}" ${i===0?'checked':''}><strong>${t.name}</strong><p>${t.description}</p><span class="option-price">${money(t.price)}</span></label>`).join('');
document.querySelector('[data-demo='+ (free ? 'free' : 'paid') +']').setAttribute('aria-current','page');
if(free){document.body.classList.add('free-event');$('#eventTitle').innerHTML='ОТКРЫТАЯ<br>ВСТРЕЧА';$('.category').textContent=eventData.category;$('.poster-title').innerHTML='ОТКРЫТАЯ<br>ВСТРЕЧА';$('.aside-bottom strong').innerHTML='ОТКРЫТАЯ<br>ВСТРЕЧА';$('#step3').hidden=true;}
function update(){document.querySelectorAll('[data-total]').forEach(el=>el.textContent=money(eventData.tickets[selected].price*quantity));$('#quantityOutput').textContent=quantity;$('#quantity').value=quantity;$('#minus').disabled=quantity===1;$('#plus').disabled=quantity===6;$('#detailsNext').textContent=eventData.tickets[selected].price ? 'К оплате' : 'Получить демо-билет';}
function show(id,step){['selection','details','payment'].forEach(x=>$('#'+x).hidden=x!==id);['step1','step2','step3'].forEach((x,i)=>{const el=$('#'+x);el.classList.toggle('current',i===step);if(i===step)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});const title=$('#'+id+' h3');title.setAttribute('tabindex','-1');title.focus({preventScroll:true});$('#checkout').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}
options.addEventListener('change',e=>{selected=Number(e.target.value);update()});
$('#toDetails').addEventListener('click',()=>show('details',1));
$('#backSelection').addEventListener('click',()=>show('selection',0));
$('#backDetails').addEventListener('click',()=>show('details',1));
$('#minus').addEventListener('click',()=>{quantity=Math.max(1,quantity-1);update()});
$('#plus').addEventListener('click',()=>{quantity=Math.min(6,quantity+1);update()});
$('#details').addEventListener('submit',e=>{e.preventDefault();if(eventData.tickets[selected].price===0)success();else show('payment',2)});
$('#pay').addEventListener('click',success);
function success(){const form=$('#details');$('#successTitle').textContent=eventData.title;$('#successName').textContent=form.elements.name.value.trim();$('#successType').textContent=eventData.tickets[selected].name+' · '+money(eventData.tickets[selected].price);$('#successQuantity').textContent=quantity;$('#checkout').hidden=true;$('#success').hidden=false;$('#success').focus({preventScroll:true});$('#success').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}
$('#printTicket').addEventListener('click',()=>window.print());
$('#restart').addEventListener('click',()=>{$('#details').reset();selected=0;quantity=1;options.querySelector('input').checked=true;$('#success').hidden=true;$('#checkout').hidden=false;update();show('selection',0)});
update();
