const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<input id="total" type="number" value="120" step="0.01" placeholder="Total" /><input id="people" type="number" value="3" min="1" /><input id="tip" type="number" value="15" min="0" />';
function run(){const t=Number(document.getElementById('total').value||0),p=Math.max(1,Number(document.getElementById('people').value||1)),tip=Number(document.getElementById('tip').value||0);const final=t*(1+tip/100);out.textContent=`Subtotal: $${t.toFixed(2)}\nTip: ${tip}%\nFinal: $${final.toFixed(2)}\nPer person: $${(final/p).toFixed(2)}`}
ui.addEventListener('input',run);run();
