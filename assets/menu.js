// Closes the menu on a click elsewhere and on Escape. Without this file it still opens and closes by its button.
const m=document.querySelector('.menu');
document.addEventListener('click',e=>{if(m.open&&!m.contains(e.target))m.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;m.querySelector('summary').focus()}});
