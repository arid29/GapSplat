const tabs=document.querySelector('.quant-tabs');
const table=document.getElementById('metrics-table');
const expanded=document.getElementById('all-metrics');
let activeDataset=0;
function renderMetrics(index){
  activeDataset=index;
  const data=PAPER_TABLES[index],depth=index===4;
  [...tabs.children].forEach((button,i)=>{button.setAttribute('aria-selected',String(i===index));button.tabIndex=i===index?0:-1;});
  document.getElementById('quant-panel').setAttribute('aria-labelledby','quant-tab-'+index);
  expanded.parentElement.hidden=depth;
  document.getElementById('quant-description').textContent=depth?'Rendered novel-view depth · δ₁ in percent, RMSE in meters':data.name+' · '+(index<2?'in-domain reconstruction':'zero-shot evaluation');
  const indices=data.headers.map((_,i)=>i).filter(i=>depth||expanded.checked||i<6);
  const best=data.headers.map((h,i)=>Math[h[1]==='↑'?'max':'min'](...data.rows.map(r=>Number(r.values[i]))));
  table.innerHTML='<caption class="sr-only">'+data.name+' results from Table '+data.table+' of the paper</caption><thead><tr><th scope="col">Method</th>'+indices.map(i=>'<th scope="col">'+data.headers[i][0]+' <span aria-label="'+(data.headers[i][1]==='↑'?'higher is better':'lower is better')+'">'+data.headers[i][1]+'</span></th>').join('')+'</tr></thead><tbody>'+data.rows.map(row=>'<tr'+(row.method==='GapSplat'?' class="ours-row"':'')+'><th scope="row">'+(row.method==='GapSplat'?'<span class="wordmark">GapSplat</span>':row.method)+'</th>'+indices.map(i=>'<td>'+(Number(row.values[i])===best[i]?'<strong>'+row.values[i]+'</strong>':row.values[i])+'</td>').join('')+'</tr>').join('')+'</tbody>';
}
PAPER_TABLES.forEach((data,i)=>{
  const button=document.createElement('button');button.type='button';button.id='quant-tab-'+i;button.role='tab';button.setAttribute('aria-controls','quant-panel');button.textContent=data.name;
  button.addEventListener('click',()=>renderMetrics(i));
  button.addEventListener('keydown',event=>{
    const delta=event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0;
    if(delta){event.preventDefault();const next=(i+delta+PAPER_TABLES.length)%PAPER_TABLES.length;renderMetrics(next);tabs.children[next].focus();}
    if(event.key==='Home'||event.key==='End'){event.preventDefault();const next=event.key==='Home'?0:PAPER_TABLES.length-1;renderMetrics(next);tabs.children[next].focus();}
  });tabs.appendChild(button);
});
expanded.addEventListener('change',()=>renderMetrics(activeDataset));
renderMetrics(0);
