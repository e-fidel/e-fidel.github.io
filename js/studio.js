(function(){const{store:k,esc:u,toast:f}=App;let a=null,g=1,c=0,b=null;const q=()=>App.allMaterials().filter(t=>t.m.type==="video"&&t.m.subs),$=t=>t==null||isNaN(t)?"—":Math.floor(t/60)+":"+(t%60).toFixed(1).padStart(4,"0"),m=()=>k.set("studio:"+a.id,a),z=/^([A-ZÇĞİÖŞÜ][\wçğıöşüÇĞİÖŞÜ .'-]{0,24}):\s+(.+)$/;function E(t){const n=k.get("studio:"+t,null);if(n&&n.lines){a=n;return}const s=Player.getSubs(t),e=(s.cues||[]).map(i=>({speaker:i.speaker||"",en:i.en,tr:i.tr||"",start:i.start,end:i.end}));a={id:t,lines:e,glossary:{...s.glossary||{}},enText:e.map(i=>(i.speaker?i.speaker+": ":"")+i.en).join(`
`),trText:e.map(i=>i.tr).join(`
`)}}function A(t){const n=q();if(!n.length)return'<div class="card"><h1>Altyazı Stüdyosu</h1><div class="empty">Sitede henüz video materyali yok.</div></div>';const s=t&&n.some(l=>l.m.subs===t)?t:n[0].m.subs;(!a||a.id!==s)&&(E(s),g=a.lines.length?3:1,c=0);const e=n.find(l=>l.m.subs===s).m,i=["Metni yapıştır","Zamanla (eşle)","Kontrol & düzelt","Sözlük","Kaydet / indir"];return`<div class="card">
      <div class="kicker">Öğretmen Araçları</div>
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
        <h1>Altyazı Stüdyosu</h1>
        <div style="min-width:260px"><label class="f" style="margin-top:0">Video</label>
          <select id="stVid">${n.map(l=>`<option value="${u(l.m.subs)}" ${l.m.subs===s?"selected":""}>${u(l.course.code)} · ${u(l.m.title)}</option>`).join("")}</select></div>
      </div>
      <div class="steps">${i.map((l,r)=>`<button data-step="${r+1}" class="${g===r+1?"on":""}"><b>Adım ${r+1}</b>${l}</button>`).join("")}</div>
      <div id="stBody" data-src="${u(e.src)}" data-poster="${u(e.poster||"")}"></div>
    </div>`}function M(){const t=document.getElementById("stVid");t&&(t.onchange=()=>{location.hash="#studio--"+t.value},document.querySelectorAll("[data-step]").forEach(n=>n.onclick=()=>h(+n.dataset.step)),h(g))}function h(t){g=t,b&&(removeEventListener("keydown",b),b=null),document.querySelectorAll("[data-step]").forEach(s=>s.classList.toggle("on",+s.dataset.step===t));const n=document.getElementById("stBody");({1:B,2:j,3:T,4:S,5:H})[t](n)}const w=(t,n="stV")=>`<video id="${n}" src="${u(t.dataset.src)}" ${t.dataset.poster?`poster="${u(t.dataset.poster)}"`:""} controls preload="metadata" playsinline></video>`;function B(t){t.innerHTML=`<div class="helpbox"><b>Nasıl?</b> Videodaki konuşmaları <b>her satıra bir altyazı</b> gelecek şekilde yapıştırın.
      Konuşmacı adı yazmak isterseniz satıra <code>Ali: Hi, I'm new here.</code> şeklinde başlayın.
      Türkçe kutuda da <b>aynı sayıda satır</b> olmalı (satır satır çeviri). Senaryo metni öğretmen kılavuz kitabının "Digital Story Scripts" bölümünde olabilir.</div>
      <div class="two">
        <div><label class="f">🇬🇧 English (bir satır = bir altyazı)</label><textarea id="enT" style="min-height:300px" placeholder="Ali: Hi! Are you new here?
Elif: Yes, it's my first day.">${u(a.enText)}</textarea><div class="muted" id="enC" style="font-size:13px"></div></div>
        <div><label class="f">🇹🇷 Türkçe (aynı sırada)</label><textarea id="trT" style="min-height:300px" placeholder="Selam! Burada yeni misin?
Evet, bugün ilk günüm.">${u(a.trText)}</textarea><div class="muted" id="trC" style="font-size:13px"></div></div>
      </div>
      <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;align-items:center">
        <button class="btn primary" id="build">Satırları oluştur ve eşlemeye geç →</button>
        <label class="btn" style="cursor:pointer">📄 SRT / VTT içe aktar<input type="file" id="imp" accept=".srt,.vtt,.txt" hidden></label>
        <span class="muted" style="font-size:13px">Zamanlı bir altyazı dosyanız varsa (ör. YouTube'dan) içe aktarabilirsiniz.</span>
      </div>`;const n=t.querySelector("#enT"),s=t.querySelector("#trT"),e=()=>{const i=n.value.split(`
`).filter(r=>r.trim()).length,l=s.value.split(`
`).filter(r=>r.trim()).length;t.querySelector("#enC").textContent=i+" satır",t.querySelector("#trC").innerHTML=l+" satır"+(l&&i!==l?' · <span style="color:#ff8a80">İngilizce ile satır sayısı farklı!</span>':""),a.enText=n.value,a.trText=s.value,m()};n.oninput=s.oninput=e,e(),t.querySelector("#build").onclick=()=>{const i=n.value.split(`
`).map(d=>d.trim()).filter(Boolean),l=s.value.split(`
`).map(d=>d.trim()).filter(Boolean);if(!i.length)return f("Önce İngilizce metni yapıştırın");const r=a.lines;a.lines=i.map((d,y)=>{const o=d.match(z),p=(l[y]||"").replace(z,"$2"),v=r[y]&&r[y].en===(o?o[2]:d)?r[y]:{};return{speaker:o?o[1]:"",en:o?o[2]:d,tr:p,start:v.start??null,end:v.end??null}}),c=0,m(),h(a.lines.some(d=>d.start==null)?2:3)},t.querySelector("#imp").onchange=async i=>{const l=i.target.files[0];if(!l)return;const r=L(await l.text());if(!r.length)return f("Dosyada altyazı bulunamadı");a.lines=r.map((d,y)=>({speaker:"",en:d.text,tr:a.lines[y]&&a.lines[y].tr||"",start:d.start,end:d.end})),a.enText=a.lines.map(d=>d.en).join(`
`),m(),f(r.length+" satır içe aktarıldı"),h(3)}}function L(t){const n=s=>{const e=s.trim().replace(",",".").match(/(?:(\d+):)?(\d+):(\d+(?:\.\d+)?)/);return e?+(e[1]||0)*3600+ +e[2]*60+ +e[3]:null};return t.replace(/\r/g,"").split(/\n\n+/).map(s=>{const e=s.split(`
`),i=e.findIndex(d=>d.includes("-->"));if(i<0)return null;const[l,r]=e[i].split("-->");return{start:n(l),end:n(r.split(" ").filter(Boolean)[0]),text:e.slice(i+1).join(" ").replace(/<[^>]+>/g,"").trim()}}).filter(s=>s&&s.text&&s.start!=null)}function j(t){if(!a.lines.length){t.innerHTML=`<div class="empty">Önce Adım 1'de metni girin.</div>`;return}c=Math.min(c,a.lines.length),t.innerHTML=`<div class="helpbox"><b>Eşleme:</b> Videoyu oynatın. Her satırın <b>konuşması başladığı anda</b> <kbd>Boşluk</kbd> (veya büyük düğme) tuşuna basın — önceki satır otomatik biter.
      Konuşmasız bir ara varsa <kbd>E</kbd> ile satırı bitirin. Yanlış bastıysanız <kbd>⌫ Backspace</kbd> ile bir satır geri alın. Yavaş hız işinizi kolaylaştırır.</div>
      <div class="sync">
        <div>${w(t)}
          <div style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap">
            <span class="muted" style="font-size:13px">Hız:</span>
            ${[.5,.75,1].map(o=>`<button class="chip ${o===.75?"on":""}" data-rate="${o}">${o}x</button>`).join("")}
            <button class="btn sm" id="restart">⟲ Baştan başla</button>
            <button class="btn sm" id="endBtn">E · Satırı bitir</button>
            <button class="btn sm" id="undoBtn">⌫ Geri al</button>
          </div>
          <button class="bigtap" id="tap"></button>
        </div>
        <div><div class="cuelist" id="cl"></div>
          <button class="btn primary" style="margin-top:12px;width:100%" id="toEdit">Kontrol & düzelt →</button></div>
      </div>`;const n=t.querySelector("#stV");n.playbackRate=.75,t.querySelectorAll("[data-rate]").forEach(o=>o.onclick=()=>{n.playbackRate=+o.dataset.rate,t.querySelectorAll("[data-rate]").forEach(p=>p.classList.toggle("on",p===o))});const s=t.querySelector("#cl"),e=t.querySelector("#tap"),i=()=>{s.innerHTML=a.lines.map((p,v)=>`<div class="q ${v===c?"cur":v<c?"done":""}" data-i="${v}"><span class="tm">${$(p.start)} → ${$(p.end)}</span><span>${p.speaker?"<b>"+u(p.speaker)+":</b> ":""}${u(p.en)}</span></div>`).join("");const o=s.querySelector(".q.cur");o&&s.scrollTo({top:o.offsetTop-120,behavior:"smooth"}),e.textContent=c<a.lines.length?`⏎ Boşluk: “${a.lines[c].en.slice(0,48)}${a.lines[c].en.length>48?"…":""}” başladı`:"✓ Tüm satırlar başlatıldı — son satırı bitirmek için bas"},l=()=>Math.max(0,n.currentTime-.15),r=()=>{const o=l();if(c>0){const p=a.lines[c-1];(p.end==null||p.end>o||p.end<p.start)&&(p.end=o)}c<a.lines.length&&(a.lines[c].start=o,a.lines[c].end=null,c++),n.paused&&n.play(),m(),i()},d=()=>{c>0&&(a.lines[c-1].end=l(),m(),i())},y=()=>{c&&(c--,a.lines[c].start=null,a.lines[c].end=null,c>0&&(a.lines[c-1].end=null),n.currentTime=Math.max(0,c>0?a.lines[c-1].start:0),m(),i())};e.onclick=r,t.querySelector("#endBtn").onclick=d,t.querySelector("#undoBtn").onclick=y,t.querySelector("#restart").onclick=()=>{c=0,a.lines.forEach(o=>{o.start=null,o.end=null}),n.currentTime=0,m(),i()},s.onclick=o=>{const p=o.target.closest(".q");if(!p)return;const v=+p.dataset.i;c=v,a.lines[v].start!=null&&(n.currentTime=Math.max(0,a.lines[v].start-1)),i()},t.querySelector("#toEdit").onclick=()=>{x(),h(3)},b=o=>{/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||(o.code==="Space"?(o.preventDefault(),r()):o.code==="KeyE"?(o.preventDefault(),d()):o.code==="Backspace"&&(o.preventDefault(),y()))},addEventListener("keydown",b),i()}function x(){const t=a.lines;t.forEach((n,s)=>{if(n.start==null)return;const e=t.slice(s+1).find(l=>l.start!=null),i=n.start+.8+Player.tokens(n.en).length*.42;(n.end==null||n.end<=n.start)&&(n.end=e?Math.min(e.start,i+1.5):i),e&&n.end>e.start&&(n.end=e.start),n.start=Math.round(n.start*100)/100,n.end=Math.round(n.end*100)/100}),m()}function T(t){if(!a.lines.length){t.innerHTML=`<div class="empty">Önce Adım 1'de metni girin.</div>`;return}x();const n=a.lines.filter(l=>l.start==null).length;t.innerHTML=`<div class="sync sync-check">
        <div>${w(t)}</div>
        <div class="helpbox" style="margin:0">Zamanları saniye cinsinden düzeltebilirsiniz (<b>±</b> düğmeleri 0.1 sn kaydırır). <b>▶</b> o satırı oynatır.
          Metinleri de burada düzeltebilirsiniz.<br><br>${n?`<span style="color:#ff8a80">${n} satırın zamanı yok.</span> Adım 2'ye dönün.`:"✓ Tüm satırlar zamanlanmış."}
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn sm" id="shiftM">Hepsini −0.2 sn</button><button class="btn sm" id="shiftP">Hepsini +0.2 sn</button>
            <button class="btn primary sm" id="toSave">Kaydet / indir →</button></div></div>
      </div>
      <div style="overflow:auto"><table class="t edtable"><tr><th></th><th>Başla</th><th>Bitir</th><th>Konuşmacı</th><th>English</th><th>Türkçe</th></tr>
      ${a.lines.map((l,r)=>`<tr data-i="${r}">
        <td><button class="btn sm" data-play="${r}">▶</button></td>
        <td><div style="display:flex;gap:2px"><button class="btn sm" data-n="${r}|start|-0.1">−</button><input type="number" step="0.1" data-f="start" value="${l.start??""}"><button class="btn sm" data-n="${r}|start|0.1">+</button></div></td>
        <td><div style="display:flex;gap:2px"><button class="btn sm" data-n="${r}|end|-0.1">−</button><input type="number" step="0.1" data-f="end" value="${l.end??""}"><button class="btn sm" data-n="${r}|end|0.1">+</button></div></td>
        <td><input type="text" data-f="speaker" value="${u(l.speaker)}" style="width:90px"></td>
        <td><input type="text" data-f="en" value="${u(l.en)}" style="min-width:260px"></td>
        <td><input type="text" data-f="tr" value="${u(l.tr)}" style="min-width:240px"></td></tr>`).join("")}</table></div>`;const s=t.querySelector("#stV");let e=null;s.ontimeupdate=()=>{e!=null&&s.currentTime>=e&&(s.pause(),e=null)},t.querySelectorAll("[data-play]").forEach(l=>l.onclick=()=>{const r=a.lines[+l.dataset.play];r.start!=null&&(s.currentTime=r.start,e=r.end,s.play())}),t.querySelectorAll("tr[data-i] input").forEach(l=>l.onchange=()=>{const r=a.lines[+l.closest("tr").dataset.i],d=l.dataset.f;r[d]=d==="start"||d==="end"?l.value===""?null:+l.value:l.value,m()}),t.querySelectorAll("[data-n]").forEach(l=>l.onclick=()=>{const[r,d,y]=l.dataset.n.split("|"),o=a.lines[+r];o[d]!=null&&(o[d]=Math.max(0,Math.round((o[d]+ +y)*10)/10),l.parentNode.querySelector("input").value=o[d],m())});const i=l=>{a.lines.forEach(r=>{r.start!=null&&(r.start=Math.max(0,+(r.start+l).toFixed(2)),r.end=Math.max(0,+(r.end+l).toFixed(2)))}),m(),T(t)};t.querySelector("#shiftM").onclick=()=>i(-.2),t.querySelector("#shiftP").onclick=()=>i(.2),t.querySelector("#toSave").onclick=()=>h(5)}function S(t){const n=new Map;a.lines.forEach(e=>Player.tokens(e.en).forEach(i=>{const l=Player.lookup(i,a.glossary);!l.entry&&!l.contr&&l.word&&!/^\d+$/.test(l.word)&&n.set(l.word,(n.get(l.word)||0)+1)}));const s=a.glossary;t.innerHTML=`<div class="helpbox">Öğrenciler altyazıda bir kelimeye tıkladığında bu sözlük kullanılır. Genel sözlükte olmayan kelimeleri buradan bu videoya özel ekleyebilirsiniz.</div>
      <div class="two">
        <div>
          <h3>Sözlükte olmayan kelimeler (${n.size})</h3>
          <div style="display:flex;flex-wrap:wrap;gap:6px">${[...n.keys()].sort().map(e=>`<button class="chip" data-w="${u(e)}">${u(e)}</button>`).join("")||'<span class="muted">Hepsi sözlükte 🎉</span>'}</div>
          <h3 style="margin-top:20px">Bu videonun sözlüğü (${Object.keys(s).length})</h3>
          ${Object.keys(s).length?`<table class="t">${Object.entries(s).map(([e,i])=>`<tr><td><b>${u(e)}</b><div class="muted" style="font-size:12px">${u(i[0])}</div></td><td>${u(i[1])}<div class="muted" style="font-size:12px">${u(i[2]||"")}</div></td><td><button class="btn sm danger" data-gdel="${u(e)}">Sil</button></td></tr>`).join("")}</table>`:'<p class="muted">Henüz kelime eklenmedi.</p>'}
        </div>
        <div style="background:var(--panel2);border-radius:16px;padding:16px;border:1px solid var(--line)">
          <h3>Kelime ekle</h3>
          <label class="f">Kelime (yalın hâli)</label><input type="text" id="gw" placeholder="locker">
          <label class="f">Tür</label><input type="text" id="gp" placeholder="noun / verb / adjective…">
          <label class="f">Türkçe anlamı</label><input type="text" id="gt" placeholder="dolap">
          <label class="f">Farklı bir örnek cümle (EN)</label><input type="text" id="ge" placeholder="I keep my books in my locker.">
          <label class="f">Örneğin Türkçesi</label><input type="text" id="get" placeholder="Kitaplarımı dolabımda tutarım.">
          <button class="btn primary" style="margin-top:14px" id="gadd">Ekle</button>
        </div>
      </div>`,t.querySelectorAll("[data-w]").forEach(e=>e.onclick=()=>{t.querySelector("#gw").value=e.dataset.w,t.querySelector("#gt").focus()}),t.querySelectorAll("[data-gdel]").forEach(e=>e.onclick=()=>{delete a.glossary[e.dataset.gdel],m(),S(t)}),t.querySelector("#gadd").onclick=()=>{const e=t.querySelector("#gw").value.trim().toLowerCase(),i=t.querySelector("#gt").value.trim();if(!e||!i)return f("Kelime ve Türkçe anlam gerekli");a.glossary[e]=[t.querySelector("#gp").value.trim()||"—",i,t.querySelector("#ge").value.trim(),t.querySelector("#get").value.trim()],m(),S(t),f("“"+e+"” eklendi")}}function K(){x();const t=a.lines.filter(s=>s.start!=null).map(s=>{const e={start:s.start,end:s.end};return s.speaker&&(e.speaker=s.speaker),e.en=s.en,s.tr&&(e.tr=s.tr),e}),n=`{
  cues: [
`+t.map(s=>"    "+JSON.stringify(s)).join(`,
`)+`
  ],
  glossary: `+JSON.stringify(a.glossary,null,2).replace(/\n/g,`
  `)+`
}`;return{cues:t,text:`/* e-Fidel altyazı dosyası — ${a.id} (Altyazı Stüdyosu ile oluşturuldu) */
window.EFIDEL_SUBS = window.EFIDEL_SUBS || {};
window.EFIDEL_SUBS[${JSON.stringify(a.id)}] = ${n};
`}}function H(t){const n=K(),s=App.allMaterials().find(e=>e.m.subs===a.id);t.innerHTML=`<div class="two">
      <div>
        <h3>1) Bu tarayıcıda önizle</h3>
        <p class="muted" style="font-size:14px">Altyazıyı hemen videoda deneyin. (Sadece sizin tarayıcınızda görünür.)</p>
        <button class="btn primary" id="sv">💾 Kaydet ve videoda aç</button>
        <button class="btn danger" id="clr" style="margin-left:6px">Taslağı sil</button>
        <h3 style="margin-top:24px">2) Herkes için yayınla</h3>
        <ol style="font-size:14px;padding-left:18px;margin:0">
          <li>“Dosyayı indir” (veya “Kopyala”) deyin.</li>
          <li>İnen <b>${u(a.id)}.js</b> dosyasını sitenin <b>subtitles/</b> klasöründeki aynı adlı dosyanın yerine koyun.</li>
          <li>Siteyi yeniden yükleyin/yayınlayın.</li></ol>
        <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn green" id="dl">⬇ Dosyayı indir</button><button class="btn" id="cp">📋 Kopyala</button></div>
        <p class="muted" style="font-size:13px">İndirme düğmesi bazı önizleme sayfalarında kapalıdır. Öyleyse “Kopyala” deyip içeriği <b>subtitles/${u(a.id)}.js</b> dosyasına yapıştırın.</p>
        <p class="muted" style="font-size:13px">${n.cues.length} satır · ${Object.keys(a.glossary).length} özel sözlük kelimesi</p>
      </div>
      <div><label class="f" style="margin-top:0">Dosya içeriği</label><textarea id="out" style="min-height:340px;font-family:ui-monospace,Consolas,monospace;font-size:12px" readonly>${u(n.text)}</textarea></div>
    </div>`,t.querySelector("#sv").onclick=()=>{if(!n.cues.length)return f("Zamanlanmış satır yok");k.set("subs:"+a.id,{cues:n.cues,glossary:a.glossary}),f("Kaydedildi"),s&&(location.hash="#m--"+s.course.code+"--"+s.m.id)},t.querySelector("#clr").onclick=()=>{k.del("subs:"+a.id),k.del("studio:"+a.id),a=null,App.route(),f("Taslak silindi")},t.querySelector("#dl").onclick=()=>{try{const e=document.createElement("a");e.href=URL.createObjectURL(new Blob([n.text],{type:"text/javascript"})),e.download=a.id+".js",document.body.appendChild(e),e.click(),e.remove()}catch{f("İndirme engellendi — içeriği kopyalayın")}},t.querySelector("#cp").onclick=async()=>{const e=t.querySelector("#out");try{await navigator.clipboard.writeText(e.value),f("Kopyalandı")}catch{e.select(),document.execCommand("copy"),f("Kopyalandı")}}}function C(){b&&(removeEventListener("keydown",b),b=null)}window.Studio={render:A,after:M,cleanup:C}})();
