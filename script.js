'use strict';
const PHONE = '5511999866017';
const menuToggle = document.getElementById('menuToggle');
const siteMenu = document.getElementById('siteMenu');
const menuBackdrop = document.getElementById('menuBackdrop');
const topHeader = document.getElementById('topHeader');
const quoteModal = document.getElementById('quoteModal');
const modalClose = document.getElementById('modalClose');
const modalDialog = quoteModal.querySelector('.modal-dialog');
let modalTrigger = null;
const setMenu = (open) => {
  menuToggle.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  siteMenu.classList.toggle('open', open);
  siteMenu.inert = !open;
  menuBackdrop.hidden = !open;
  if (open) siteMenu.querySelector('a').focus(); else menuToggle.focus();
};
menuToggle.addEventListener('click', () => setMenu(!siteMenu.classList.contains('open')));
menuBackdrop.addEventListener('click', () => setMenu(false));
siteMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
function handleHeader(){topHeader.classList.toggle('is-hidden', window.scrollY > 115)}
window.addEventListener('scroll', handleHeader, {passive:true}); handleHeader();
function openModal(service = '') {
  if (siteMenu.classList.contains('open')) setMenu(false);
  modalTrigger = document.activeElement;
  const form = document.getElementById('modalForm');
  if (service) form.elements.servico.value = service;
  quoteModal.classList.add('open'); quoteModal.setAttribute('aria-hidden','false');
  document.body.classList.add('modal-open');
  modalDialog.focus();
  setTimeout(() => form.elements.nome.focus(), 80);
}
function closeModal(){quoteModal.classList.remove('open');quoteModal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');if(modalTrigger?.focus)modalTrigger.focus()}
document.getElementById('whatsappFloat').addEventListener('click', () => openModal());
modalClose.addEventListener('click', closeModal);
quoteModal.addEventListener('click', e => {if(e.target === quoteModal)closeModal()});
document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => openModal(button.dataset.service)));
document.addEventListener('keydown', e => {if(e.key === 'Escape'){if(quoteModal.classList.contains('open'))closeModal();else if(siteMenu.classList.contains('open'))setMenu(false)}if(e.key === 'Tab' && quoteModal.classList.contains('open')){const focusable=[...modalDialog.querySelectorAll('button, input, select, textarea')].filter(el=>!el.disabled);const first=focusable[0],last=focusable.at(-1);if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus()}}});
function formatMessage(nome, servico, observacao){return `Olá, Rodrigo! Tudo bem? ⚡\n\nMeu nome é *${nome}* e gostaria de solicitar um orçamento.\n\n*Serviço desejado:* ${servico}\n*Observações:* ${observacao || 'Sem observações adicionais.'}\n\nAguardo seu retorno. Obrigado(a)!\n\n_Mensagem enviada pelo site Rodrigo Instalações Elétricas._`}
function submitQuote(event){event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;const nome=form.elements.nome.value.trim(),servico=form.elements.servico.value,observacao=form.elements.observacao.value.trim();if(!nome || !servico)return;const url=`https://wa.me/${PHONE}?text=${encodeURIComponent(formatMessage(nome,servico,observacao))}`;const popup=window.open(url,'_blank','noopener,noreferrer');if(!popup)window.location.assign(url)}
document.querySelectorAll('.quote-form').forEach(form=>form.addEventListener('submit',submitQuote));
document.getElementById('year').textContent=String(new Date().getFullYear());
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}else{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'))}