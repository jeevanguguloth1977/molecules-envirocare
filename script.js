const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// menu
$('#burger').onclick=e=>e.target.setAttribute('aria-expanded',$('#menu').classList.toggle('open'));
$$('#menu a').forEach(a=>a.onclick=()=>{$('#menu').classList.remove('open');$('#burger').setAttribute('aria-expanded',false)});
// read more
$('#rm').onclick=()=>{const g=$('#goal');g.hidden=!g.hidden;$('#rm').textContent=g.hidden?'Read more':'Show less';$('#rm').setAttribute('aria-expanded',!g.hidden)};
$$('[data-open]').forEach(b=>b.onclick=()=>$('#'+b.dataset.open).showModal());
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
// gallery
let cat='all',all=false;const figs=$$('#grid figure');
function paint(){let n=0,m=0;figs.forEach(f=>{const hit=cat==='all'||f.dataset.c===cat;if(hit)m++;f.hidden=!(hit&&(all||n++<9))});
$('#all').hidden=m<=9;$('#all').textContent=all?'Show fewer photos':'Show all '+m+' photos'}
$$('.filters button').forEach(b=>b.onclick=()=>{cat=b.dataset.f;all=false;$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));paint()});
$('#all').onclick=()=>{all=!all;paint()};paint();
figs.forEach(f=>f.querySelector('button').onclick=()=>{const i=f.querySelector('img');$('#light img').src=i.src;$('#light img').alt=i.alt;$('#light p').textContent=i.alt;$('#light').showModal()});
// enquiry: opens WhatsApp or the visitor's email app with the message filled in
$('#enq').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);
const t=`Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nService: ${d.get('service')}\n${d.get('msg')}`;
if(e.submitter&&e.submitter.value==='mail')location.href='mailto:moleculesenvirocare@gmail.com?subject='+encodeURIComponent('Website enquiry')+'&body='+encodeURIComponent(t);
else window.open('https://wa.me/919188349394?text='+encodeURIComponent(t),'_blank','noopener')};
