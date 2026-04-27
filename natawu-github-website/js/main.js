
const currentPage=document.documentElement.dataset.page;
document.querySelectorAll('.nav a').forEach(a=>{if(a.dataset.page===currentPage)a.classList.add('active')});
const mobileBtn=document.querySelector('.mobile-toggle');
const nav=document.querySelector('.nav');
mobileBtn?.addEventListener('click',()=>nav.classList.toggle('open'));
const moreWrap=document.querySelector('.more-wrap');
document.querySelector('.more-btn')?.addEventListener('click',()=>moreWrap.classList.toggle('open'));
document.addEventListener('click',(e)=>{if(moreWrap&&!moreWrap.contains(e.target))moreWrap.classList.remove('open')});
document.querySelectorAll('.gallery-card').forEach(btn=>btn.addEventListener('click',()=>{const box=document.getElementById('lightbox');box.querySelector('img').src=btn.dataset.img;box.classList.add('open')}));
document.getElementById('closeLightbox')?.addEventListener('click',()=>document.getElementById('lightbox').classList.remove('open'));
document.getElementById('contactForm')?.addEventListener('submit',(e)=>{e.preventDefault();const f=e.target;const email=f.branch.value;const subject=`Contact Form Submission from ${f.firstName.value} ${f.lastName.value}`;const body=`Name: ${f.firstName.value} ${f.lastName.value}\nEmail: ${f.email.value}\nPhone: ${f.phone.value}\n\nMessage:\n${f.message.value}`;window.location.href=`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;});
