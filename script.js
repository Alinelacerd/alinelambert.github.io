const here = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav a').forEach(a=>{
  const href = a.getAttribute('href');
  if((here==='index.html' && href==='index.html') || href===here){
    a.classList.add('active');
  }
});
