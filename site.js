
(function(){

 const themeButton=document.querySelector('.theme-toggle');
 const brandLogo=document.querySelector('.brand img');
 function applyTheme(theme){document.body.setAttribute('data-theme',theme);if(brandLogo)brandLogo.src=theme==='dark'?'/assets/logo-dark.png':'/assets/logo-light.png';if(themeButton){themeButton.textContent=theme==='dark'?'☀':'☾';themeButton.setAttribute('aria-label',theme==='dark'?'Switch to light theme':'Switch to dark theme');}}
 let savedTheme='light';try{savedTheme=localStorage.getItem('rcube-theme')||'light';}catch(e){}
 applyTheme(savedTheme);
 if(themeButton){themeButton.addEventListener('click',()=>{const next=document.body.getAttribute('data-theme')==='dark'?'light':'dark';applyTheme(next);try{localStorage.setItem('rcube-theme',next);}catch(e){}});}

 const toggle=document.querySelector('.menu-toggle');
 const nav=document.querySelector('.main-nav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));}
 const year=document.getElementById('year'); if(year) year.textContent=new Date().getFullYear();
 const form=document.getElementById('inquiry-form');
 if(form){form.addEventListener('submit',function(e){
   e.preventDefault();
   if(!form.reportValidity()) return;
   const data=new FormData(form);
   const name=(data.get('name')||'').toString().trim();
   const email=(data.get('email')||'').toString().trim();
   const phone=(data.get('phone')||'').toString().trim();
   const service=(data.get('service')||'').toString().trim();
   const message=(data.get('message')||'').toString().trim();
   const text=`Hello RCUBE ELITE, I would like to make an inquiry.\\n\\nName: ${name}\\nEmail: ${email}\\nPhone: ${phone || 'Not provided'}\\nService: ${service}\\nProject Details: ${message}`;
   const url='https://wa.me/919328510981?text='+encodeURIComponent(text);
   const status=document.getElementById('form-status');
   if(status) status.textContent='Opening WhatsApp with your inquiry details…';
   const win=window.open(url,'_blank');
   if(win){win.opener=null;}else{window.location.href=url;}
 });}
})();
