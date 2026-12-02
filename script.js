
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.navlinks');
 if(toggle&&nav)toggle.addEventListener('click',()=>{nav.classList.toggle('show');toggle.setAttribute('aria-expanded',nav.classList.contains('show')?'true':'false')});
 document.querySelectorAll('.dropbtn').forEach(btn=>btn.addEventListener('click',e=>{e.preventDefault();const parent=btn.closest('.dropdown');document.querySelectorAll('.dropdown').forEach(d=>{if(d!==parent)d.classList.remove('open')});parent.classList.toggle('open')}));
 document.addEventListener('click',e=>{if(!e.target.closest('.dropdown'))document.querySelectorAll('.dropdown').forEach(d=>d.classList.remove('open'))});
 const form=document.querySelector('#enquiryForm');if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Website enquiry – RCUBE ELITE');const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone')}\nService: ${d.get('service')}\nMessage: ${d.get('message')}`);window.location.href=`mailto:rcubeelite@gmail.com?subject=${subject}&body=${body}`});
});
