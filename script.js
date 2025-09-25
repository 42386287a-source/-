// تفعيل قائمة الموبايل
const toggleButtons = document.querySelectorAll('.menu-toggle');
const navs = document.querySelectorAll('.main-nav');

toggleButtons.forEach(btn => {
  btn.addEventListener('click', ()=>{
    navs.forEach(n=> n.classList.toggle('open'));
  });
});

// Form validation بسيط
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();
    // يمثل العنصر الذي سيعرض رسائل الخطا 
    const msg = document.getElementById('formMsg');

    if(name.length < 3){ msg.textContent = 'الاسم قصير جداً'; return; }
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ msg.textContent = 'أدخل بريدًا إلكترونيًا صحيحًا'; return; }
    if(message.length < 10){ msg.textContent = 'الرسالة قصيرة جدًا'; return; }

    // محاكاة إرسال
    msg.textContent = 'تم إرسال الرسالة — سنتواصل معك قريباً.';
    form.reset();
  });
}

// إضافة تأثيرات بسيطة عند التمرير (يمكن توسيعها لاحقًا)
window.addEventListener('scroll', ()=>{
  const header = document.querySelector('.site-header');
  if(window.scrollY > 30) header.classList.add('scrolled'); else header.classList.remove('scrolled');
});