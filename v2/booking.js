const prices=[1490,990,690,1190,890,990];
const form=document.getElementById('booking'),service=document.getElementById('service'),date=document.getElementById('date'),time=document.getElementById('time'),estimate=document.getElementById('estimate'),confirmation=document.getElementById('confirmation'),details=document.getElementById('details');
const currency=n=>new Intl.NumberFormat('cs-CZ',{style:'currency',currency:'CZK',maximumFractionDigits:0}).format(n);
const today=new Date();date.min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
function render(){estimate.textContent='Orientační cena od '+currency(prices[Number(service.value)]);confirmation.hidden=true;}
form.addEventListener('input',render);form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const [y,m,d]=date.value.split('-');details.textContent=service.selectedOptions[0].text+' · '+d+'. '+m+'. '+y+' · '+time.value+' · od '+currency(prices[Number(service.value)]);confirmation.hidden=false;});render();
