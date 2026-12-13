'use strict';
let entry='0', left=null, op='', replace=true;
let history=read('history',[]);
const keys=['AC','±','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','⌫','='];
function renderHistory(){
  $('history').innerHTML=history.map(([exp,v],i)=>'<button data-i="'+i+'"><small>'+escapeText(exp)+'</small>'+escapeText(v)+'</button>').join('') || '<div class="empty">Your results will appear here.</div>';
  $('clear').disabled=!history.length;
}
function press(key){
  const n=Number(entry);
  if(key==='AC'){ entry='0'; left=null; op=''; replace=true; $('equation').textContent='Ready'; }
  else if(/^[0-9.]$/.test(key)){
    if(replace){entry='0';replace=false;}
    if(key==='.' && entry.includes('.')) return;
    if(entry.length<15) entry=entry==='0' && key!=='.' ? key : entry+key;
  } else if(key==='⌫'){entry=entry.slice(0,-1).replace(/^-$|^$/,'0');replace=false;}
  else if(key==='±'||key==='%'){entry=String(key==='±'?-n:n/100);replace=false;}
  else {
    if(op && (!replace || key==='=')){
      if(op==='÷' && !n){notify('Cannot divide by zero');replace=true;return;}
      const v={'+':left+n,'−':left-n,'×':left*n,'÷':left/n}[op];
      if(!Number.isFinite(v)){notify('Result out of range');return press('AC');}
      const exp=left+' '+op+' '+n+' =';
      entry=String(Number(v.toPrecision(12)));
      history=[[exp,entry],...history].slice(0,30);
      save('history',history);renderHistory();$('equation').textContent=exp;
    }
    op=key==='='?'':key; left=op?Number(entry):null;replace=true;
    if(op) $('equation').textContent=left+' '+op;
  }
  $('display').textContent=entry;
}
keys.forEach((k,i)=>{
  const button=document.createElement('button');
  button.textContent=k;
  if(i%4===3 || i<3)button.className=k==='='?'primary':'subtle';
  button.onclick=()=>press(k);
  $('keys').append(button);
});
$('history').onclick=e=>{
  const b=e.target.closest('button');
  if(b){press('AC');entry=history[b.dataset.i][1];$('display').textContent=entry;}
};
$('clear').onclick=()=>{history=[];save('history',history);renderHistory();};
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey|| (e.key==='Enter' && e.target.tagName==='BUTTON' && e.target.matches(':focus-visible')))return;
  const k=({Enter:'=',Escape:'AC',Backspace:'⌫','/':'÷','*':'×','-':'−'})[e.key]||e.key;
  if(keys.includes(k)){e.preventDefault();press(k);}
});
renderHistory();
