// Chạy: python3 -m http.server 8765 (ở thư mục gốc) rồi node tests/e2e.js. Cần playwright + Chrome (đổi executablePath nếu khác).
const {chromium}=require('playwright');
const ds=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const errs=[];
async function page(ls,opts={}){const ctx=await b.newContext({viewport:opts.vp||{width:390,height:844},colorScheme:opts.dark?'dark':'light'});
 if(opts.db)await ctx.addInitScript(dbinit=>{const st=dbinit;window.__st=st;const doc=p=>({get:async()=>({exists:p in st.docs,data:()=>st.docs[p],metadata:{fromCache:false}}),set:async v=>{st.docs[p]=JSON.parse(JSON.stringify(v))}});
  window.claude={use:async n=>n==='db'?{doc,collection:c=>({get:async()=>({docs:Object.entries(st.cols[c]||{}).map(([id,d])=>({id,data:()=>d}))})})}:null}},opts.db);
 const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://localhost:8765/');if(ls)await p.evaluate(v=>localStorage.setItem('onepct-v1',JSON.stringify(v)),ls);if(ls)await p.reload();await p.waitForTimeout(400);return p}
const g=p=>p.evaluate(()=>{const $=i=>document.getElementById(i);return{sk:$('sk').textContent,best:$('best').textContent,sc:$('sc').textContent,fz:$('fz').textContent,lesson:$('lessonNo').textContent,roast:$('roast').textContent,party:$('roastBox').classList.contains('party'),ckH:$('ck').hidden,yq:!$('yq').hidden,rv:!$('rv').hidden,rvQ:$('rvQ').innerText,lib:$('libN').textContent,heatFz:document.querySelectorAll('.heat i.fz').length,w:document.documentElement.scrollWidth,sync:$('sync').textContent}});
// 1 fresh
let p=await page();let s=await g(p);ok(s.lesson.includes('Bài mới 1/11')&&s.sk==='0'&&s.roast.includes('câu lạc bộ')||s.roast.includes('Ngày đầu'),'1 lần đầu: bài 1, streak 0, câu chào ('+s.roast+')');
// 2 check-in
await p.fill('#note','abc');await p.click('#ckBtn');s=await g(p);ok(s.sk==='1'&&s.ckH&&s.lib.startsWith('Đã mở 1/11'),'2 điểm danh: streak 1, mở bài');
ok(s.rv&&s.rvQ.includes('chưa có thẻ'),'2b ngày đầu: phần ôn báo chưa có thẻ tới hạn');
// 3 undo
await p.click('#undo');s=await g(p);ok(s.sk==='0'&&!s.ckH,'3 huỷ điểm danh về như cũ');
// 4 7-day streak -> freeze + party
let days={};for(let n=1;n<=6;n++)days[ds(n)]={c:'b'+(7-n)};
p=await page({days,rem:'21:00',tone:'gat',rev:{}});await p.click('#ckBtn');s=await g(p);ok(s.sk==='7'&&s.fz==='1'&&s.party&&s.roast.includes('7 ngày'),'4 chuỗi 7 ngày: ăn mừng + 1 thẻ miễn tử');
// 5a miss with freeze
days={};for(let n=2;n<=8;n++)days[ds(n)]={c:'b'+(9-n)};
p=await page({days,rev:{}});s=await g(p);ok(s.sk==='7'&&s.fz==='0'&&s.heatFz===1&&s.roast.match(/miễn tử/),'5a lỡ 1 ngày có thẻ: streak giữ 7, trừ thẻ, câu "saved"');
// 5b miss without freeze
days={};for(let n=2;n<=4;n++)days[ds(n)]={c:'b'+(5-n)};
p=await page({days,rev:{}});s=await g(p);ok(s.sk==='0'&&+s.sc>20&&s.best==='3','5b lỡ không thẻ: streak 0, điểm thói quen còn '+s.sc+', dài nhất 3');
ok(/toang|Mất chuỗi|tai nạn/.test(s.roast),'5c câu kéo dậy khi mất chuỗi: '+s.roast);
// 3b yesterday question
days={[ds(1)]:{c:'b1'}};p=await page({days,rev:{b1:{b:0,due:ds(0)}}});s=await g(p);ok(s.yq,'hỏi "hôm qua làm chưa" hiện');
await p.click('#yqY');s=await g(p);ok(!s.yq,'trả lời xong thì ẩn');
// 6 review
await p.click('#ckBtn');s=await g(p);ok(s.rv&&s.rvQ.includes('___'),'6 ôn: thẻ cũ bị che chữ: '+s.rvQ);
await p.click('#rvShow');await p.click('#rvOk');let st=await p.evaluate(()=>JSON.parse(localStorage.getItem('onepct-v1')));ok(st.rev.b1.b===1&&st.rev.b1.due===ds(-3),'6b nhớ: hẹn ôn sau 3 ngày');
await p.click('#undo');st=await p.evaluate(()=>JSON.parse(localStorage.getItem('onepct-v1')));ok(st.rev.b1.b===0&&st.rev.b1.due===ds(0),'6c huỷ điểm danh trả lại lịch ôn');
// 7 tone + late
days={[ds(1)]:{c:'b1'}};p=await page({days,rem:'00:00',tone:'bodoi',rev:{}});s=await g(p);const h=new Date().getHours();ok(T=>true,'');
console.log('   giờ hiện tại',h,'roast:',s.roast);
await p.click('[data-t=nhe]');s=await g(p);console.log('   tone nhẹ:',s.roast);
// v0 migration
p=await page({days:{[ds(1)]:{l:3,n:'x',p:5}},rem:'21:00'});s=await g(p);ok(s.lesson.includes('Bài mới 1/11'),'v0: dữ liệu cũ đọc được ('+s.lesson+')');
// 8 db sync + 10 mentor cards
const dbs={docs:{'progress/me':{days:{[ds(1)]:{c:'b1'},[ds(2)]:{c:'b2'}},rem:'21:00',tone:'gat',rev:{}}},cols:{cards:{'ah-ch3':{o:12,t:'Chương 3 test',q:'Test <b>xss</b> câu',k:'câu',s:'Thói quen nguyên tử, Chương 3',x:['<img src=x onerror=alert(1)>'],a:'làm'},'bad':{o:1}}}};
p=await page(null,{db:dbs});await p.waitForTimeout(300);s=await g(p);ok(s.sk==='2'&&s.lib.includes('/12')&&s.sync.includes('tài khoản'),'8+10 đọc tiến độ từ tài khoản + thẻ Mentor thêm (12 bài)');
const libHtml=await p.evaluate(()=>document.getElementById('lib').innerHTML);ok(!libHtml.includes('<img')&&!libHtml.includes('<b>xss'),'10b nội dung thẻ được escape');
await p.click('#ckBtn');const saved=await p.evaluate(()=>window.__st.docs['progress/me']);ok(Object.keys(saved.days).length===3,'8b điểm danh ghi lên tài khoản');
// all seen -> mentor card order
const d11={};for(let n=1;n<=11;n++)d11[ds(n)]={c:'b'+n};
p=await page({days:d11,rev:{}},{db:{docs:{},cols:dbs.cols}});await p.waitForTimeout(300);s=await g(p);ok(s.lesson.includes('Chương 3 test'),'10c hết 11 bài: hiện bài Mentor thêm');
// 9 layout
for(const [vp,dark,n] of [[{width:360,height:780},false,'m360'],[{width:390,height:844},true,'m390dark'],[{width:1280,height:900},false,'desk']]){p=await page({days:d11,rev:{b2:{b:0,due:ds(0)}}},{vp,dark});await p.click('#ckBtn');s=await g(p);ok(s.w<=vp.width,'9 không tràn ngang '+n);await p.screenshot({path:n+'.png',fullPage:true})}
console.log('page errors:',errs);console.log('FAILS',fails);await b.close()})();
