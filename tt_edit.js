// TikTok 商品编辑页：按 copy_newcat_v2.json 改标题、描述，按规则整组重传图片（不点提交）
// 用法：new AsyncFunction('KEY', code)(KEY)
const textOnly=['ZB-01-8PS-C','ZB-01-8PS-I','ZB-03-8PS-A','ZB-03-12PS-D','ZB-03-12PS-K','ZB-05-12PS-A','ZB-05-12PS-D'];
const S=KEY.replace(/-MX$/,'');
const SEQ=/^GB-/.test(KEY)?['02b','03','04','05','06','07']:(textOnly.includes(KEY)?[]:['02','08','03','04','05','06','07']);
const sl=ms=>new Promise(r=>setTimeout(r,ms));
for(let i=0;i<30&&!document.querySelector('.ProseMirror');i++) await sl(500);
const C=await fetch('https://raw.githubusercontent.com/zhongli622001/golden-bee-img/main/copy_newcat_v2.json').then(r=>r.json());
const x=C.tt[KEY]; if(!x) throw 'no copy '+KEY;
const log=[KEY];
const tiles=()=>[...document.querySelectorAll('[class*=_uploadRender_]')].filter(t=>t.querySelector('[class*=_succeed_] img'));
const delLast=async()=>{const n0=tiles().length; const t=tiles()[n0-1]; const it=t.querySelectorAll('.core-space-item')[2]; const s=it.querySelector('svg'); for(const el of [s,s.firstElementChild,it]){if(!el)continue; for(const ty of ['pointerdown','mousedown','pointerup','mouseup','click']) el.dispatchEvent(new MouseEvent(ty,{bubbles:true,cancelable:true,view:window})); await sl(700); if(tiles().length<n0) return true;} return false;};
log.push('n0='+tiles().length);
if(SEQ.length){
  if(tiles().length!==7) throw log.join(' ')+' unexpected image count';
  while(tiles().length>1){ if(!await delLast()) throw 'delfail'; }
  const grid=document.querySelector('[class*=_dndContainerV2_]');
  for(const s of SEQ){
    const f='NEW_'+S+'_'+s+'.jpg'; const c0=tiles().length;
    const r=await fetch('https://raw.githubusercontent.com/zhongli622001/golden-bee-img/main/'+f); if(!r.ok) throw 'nofile '+f;
    const bl=await r.blob(); const dt=new DataTransfer(); dt.items.add(new File([bl],f,{type:'image/jpeg'}));
    const inp=grid.parentElement.querySelector('input[type=file]')||document.querySelector('input[type=file]');
    inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
    for(let i=0;i<40&&tiles().length<=c0;i++) await sl(500); await sl(1000);
  }
  log.push('n1='+tiles().length); if(tiles().length!==SEQ.length+1) throw log.join(' ')+' count mismatch';
}
const ti=[...document.querySelectorAll('input')].find(i=>/^(Mantel|Funda|\d Fundas|Juego|Cubre)/.test(i.value)); if(!ti) throw 'no title input';
ti.scrollIntoView({block:'center'}); ti.focus(); ti.select(); document.execCommand('insertText',false,x.t); await sl(400); ti.blur();
if(ti.value!==x.t) throw 'T fail';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const html=x.d.split('\n').map(l=>l.trim()?'<p>'+esc(l)+'</p>':'<p><br></p>').join('');
const pm=document.querySelector('.ProseMirror'); pm.scrollIntoView({block:'center'}); pm.focus(); await sl(300);
getSelection().selectAllChildren(pm); document.dispatchEvent(new Event('selectionchange')); await sl(300);
document.execCommand('selectAll'); await sl(300);
const dt=new DataTransfer(); dt.setData('text/html',html); dt.setData('text/plain',x.d);
pm.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true})); await sl(1000);
if(pm.innerText.replace(/\s+/g,'')!==x.d.replace(/\s+/g,'')) throw 'D fail';
window.scrollTo(0,0); await sl(800);
return log.join(' ')+' T D ok';
