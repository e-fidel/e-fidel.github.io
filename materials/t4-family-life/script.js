const units=[{number:1,title:"School Life",description:"School, lessons and education."},{number:2,title:"Classroom Life",description:"Classroom language and activities."},{number:3,title:"Personal Life",description:"Personal information and interests."},{number:4,title:"Family Life",description:"Family relationships and daily routines.",active:!0},{number:5,title:"Life in the House",description:"Home and household activities."},{number:6,title:"Life in the Neighbourhood",description:"Places and people around us."},{number:7,title:"Life in the World",description:"Different places and cultures."},{number:8,title:"Life in Nature",description:"Nature and the environment."},{number:9,title:"Life in the Universe",description:"Space and the universe."},{number:10,title:"Life in the Future",description:"Future plans and possibilities."}],STORAGE_KEY="linguaLearnProgress";function getSavedProgress(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||{}}catch(e){return console.error("Could not read saved progress:",e),{}}}function saveUnitProgress(e,t){const s=getSavedProgress();s[e]=t;try{localStorage.setItem(STORAGE_KEY,JSON.stringify(s))}catch(p){console.error("Could not save progress:",p)}renderProgress()}const pages=document.querySelectorAll(".page"),navButtons=document.querySelectorAll(".nav-button");function showPage(e){pages.forEach(s=>s.classList.remove("active"));const t=document.getElementById(`${e}-page`);t&&t.classList.add("active"),navButtons.forEach(s=>{s.classList.toggle("active",s.dataset.page===e)}),e==="progress"&&renderProgress(),window.scrollTo({top:0,behavior:"smooth"})}document.querySelectorAll("[data-page]").forEach(e=>{e.addEventListener("click",()=>{showPage(e.dataset.page)})});function createUnitCard(e){const t=document.createElement("button");return t.className=`unit-card ${e.active?"available":"locked"}`,t.type="button",t.innerHTML=`
    <span class="unit-small">UNIT ${String(e.number).padStart(2,"0")}</span>
    <h3>${e.title}</h3>
    <p>${e.active?e.description:"Coming soon"}</p>
  `,e.active&&t.addEventListener("click",()=>showPage("unit")),t}function renderUnits(){const e=document.getElementById("home-unit-grid"),t=document.getElementById("all-unit-grid");e&&(e.innerHTML="",units.slice(0,6).forEach(s=>{e.appendChild(createUnitCard(s))})),t&&(t.innerHTML="",units.forEach(s=>{t.appendChild(createUnitCard(s))}))}renderUnits(),document.querySelectorAll("[data-open-unit]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.openUnit==="4"&&showPage("unit")})});function renderProgress(){const e=document.getElementById("progress-page");if(!e)return;let t=document.getElementById("progress-dashboard");t||(t=document.createElement("div"),t.id="progress-dashboard",e.appendChild(t));const s=getSavedProgress(),p=Object.values(s).filter(c=>c&&c.completed),y=p.length,f=p.reduce((c,h)=>c+Number(h.total||0),0),g=y*17,m=g>0?Math.round(f/g*100):0;let v="";y===0?v=`
      <div class="progress-empty">
        <div class="progress-empty-icon">📚</div>
        <h3>No completed lessons yet</h3>
        <p>Complete a lesson to see your learning progress here.</p>
      </div>
    `:v=p.map(c=>{const h=Math.round(c.total/17*100);return`
        <div class="progress-unit-card">
          <div class="progress-unit-heading">
            <div>
              <span class="progress-unit-label">UNIT ${String(c.unit).padStart(2,"0")}</span>
              <h3>${c.title}</h3>
            </div>
            <span class="progress-completed">✓ Completed</span>
          </div>

          <div class="progress-score">
            <strong>${h}%</strong>
            <span>${c.total}/17 points</span>
          </div>

          <div class="progress-track">
            <div class="progress-fill" style="width: ${h}%"></div>
          </div>

          <div class="progress-breakdown">
            <div>
              <span>Listening</span>
              <strong>${c.listening}/6</strong>
            </div>
            <div>
              <span>Vocabulary</span>
              <strong>${c.vocabulary}/6</strong>
            </div>
            <div>
              <span>Writing</span>
              <strong>${c.writing}/5</strong>
            </div>
          </div>

          <p class="progress-date">Completed: ${c.date||"Date unavailable"}</p>
        </div>
      `}).join(""),t.innerHTML=`
    <div class="progress-dashboard-heading">
      <h2>My Learning Progress</h2>
      <p>Track your achievements and learning journey.</p>
    </div>

    <div class="progress-summary">
      <div class="progress-summary-card">
        <span class="progress-summary-icon">🏆</span>
        <strong>${m}%</strong>
        <span>Overall Success</span>
      </div>

      <div class="progress-summary-card">
        <span class="progress-summary-icon">⭐</span>
        <strong>${f}/${g}</strong>
        <span>Total Points</span>
      </div>

      <div class="progress-summary-card">
        <span class="progress-summary-icon">📖</span>
        <strong>${y}/10</strong>
        <span>Completed Units</span>
      </div>
    </div>

    <div class="progress-lessons-heading">
      <h2>My Completed Lessons</h2>
    </div>

    <div class="progress-unit-list">
      ${v}
    </div>
  `}renderProgress();const video=document.getElementById("family-video"),playButton=document.getElementById("play-button"),bigPlayButton=document.getElementById("big-play"),progressBar=document.getElementById("video-progress"),currentTimeLabel=document.getElementById("current-time"),durationLabel=document.getElementById("duration"),volumeControl=document.getElementById("volume-control"),speedControl=document.getElementById("speed-control"),fullscreenButton=document.getElementById("fullscreen-button"),zoomButton=document.getElementById("zoom-button"),videoContainer=document.querySelector(".video-container"),videoMessage=document.getElementById("video-message");function formatTime(e){if(!Number.isFinite(e))return"0:00";const t=Math.floor(e/60),s=Math.floor(e%60);return`${t}:${String(s).padStart(2,"0")}`}function updatePlayButtons(){if(!video||!playButton||!bigPlayButton)return;const e=!video.paused;playButton.textContent=e?"Ⅱ":"▶",bigPlayButton.classList.toggle("hidden",e)}async function togglePlayback(){if(video){if(videoMessage&&(videoMessage.textContent=""),video.paused)try{await video.play()}catch{videoMessage&&(videoMessage.textContent="The video could not be played. Please check your internet connection or try again.")}else video.pause();updatePlayButtons()}}video&&(video.volume=1,video.playbackRate=1,video.addEventListener("play",updatePlayButtons),video.addEventListener("pause",updatePlayButtons),video.addEventListener("ended",updatePlayButtons),video.addEventListener("loadedmetadata",()=>{durationLabel&&(durationLabel.textContent=formatTime(video.duration)),videoMessage&&(videoMessage.textContent="")}),video.addEventListener("timeupdate",()=>{currentTimeLabel&&(currentTimeLabel.textContent=formatTime(video.currentTime)),progressBar&&Number.isFinite(video.duration)&&video.duration>0&&(progressBar.value=video.currentTime/video.duration*100)}),video.addEventListener("error",()=>{videoMessage&&(videoMessage.textContent="Video loading failed. Check the video address or your internet connection.")})),playButton&&playButton.addEventListener("click",togglePlayback),bigPlayButton&&bigPlayButton.addEventListener("click",togglePlayback),progressBar&&video&&progressBar.addEventListener("input",()=>{Number.isFinite(video.duration)&&video.duration>0&&(video.currentTime=Number(progressBar.value)/100*video.duration)}),volumeControl&&video&&volumeControl.addEventListener("input",()=>{video.volume=Number(volumeControl.value),video.muted=video.volume===0}),speedControl&&video&&speedControl.addEventListener("change",()=>{video.playbackRate=Number(speedControl.value)}),fullscreenButton&&videoContainer&&fullscreenButton.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await videoContainer.requestFullscreen()}catch{videoMessage&&(videoMessage.textContent="Fullscreen is not available in this browser.")}}),zoomButton&&videoContainer&&zoomButton.addEventListener("click",()=>{videoContainer.classList.toggle("zoomed"),zoomButton.textContent=videoContainer.classList.contains("zoomed")?"↙":"⤢"}),updatePlayButtons(),(()=>{let e=null,t=null,s=null;const p={l1:"Henry lives in Edinburgh.",l2:"Henry is an architect. He works on policies to protect historical sites.",l3:"Miranda works as a psychologist in a clinic with adults.",l4:"Rachel got a patent for her recipes two years ago.",l5:"Claire works remotely as a digital marketer.",l6:"Vincent helps his grandfather and takes care of farm animals."},y={l1:"Edinburgh",l2:"Architect",l3:"Psychologist",l4:"Two years ago",l5:"Digital marketer",l6:"He helps his grandfather and takes care of farm animals"},f=document.getElementById("check-listening");f&&f.addEventListener("click",()=>{const i=document.querySelectorAll("#listening-activity .question");let o=0;i.forEach(r=>{const d=r.dataset.question,a=r.querySelector(`input[name="${d}"]:checked`),n=r.querySelector(".question-feedback");if(r.classList.remove("correct","incorrect"),!a){r.classList.add("incorrect"),n&&(n.textContent="Please choose an answer.");return}a.value===y[d]?(o++,r.classList.add("correct"),n&&(n.textContent="✓ Correct! "+p[d])):(r.classList.add("incorrect"),n&&(n.textContent="✗ Not quite. Correct answer: "+y[d]+". "+p[d]))}),e=o;const u=document.getElementById("listening-feedback");u&&(u.textContent=`Your score: ${o}/6. `+(o===6?"Excellent work!":"Review the feedback and try to improve your score.")),f.textContent="Check Again"});const g=document.getElementById("check-vocabulary");g&&g.addEventListener("click",()=>{const i=document.querySelectorAll("#vocabulary-activity .fill-question");let o=0;i.forEach(r=>{const d=r.querySelector(".blank-input"),a=r.querySelector(".question-feedback"),n=d.value.trim().toLowerCase(),l=r.dataset.answer.toLowerCase();r.classList.remove("correct","incorrect"),n===l?(o++,r.classList.add("correct"),a&&(a.textContent="✓ Correct!")):(r.classList.add("incorrect"),a&&(a.textContent=`✗ Correct answer: ${r.dataset.answer}`))}),t=o;const u=document.getElementById("vocabulary-feedback");u&&(u.textContent=`Your score: ${o}/6. `+(o===6?"Perfect! You know the vocabulary.":"Review the words and try again.")),g.textContent="Check Again"});const m=document.getElementById("writing-answer"),v=document.getElementById("word-count");m&&m.addEventListener("input",()=>{const i=m.value.trim(),o=i?i.split(/\s+/).length:0;v&&(v.textContent=`${o} words`),s=null});const c=document.getElementById("check-writing");c&&m&&c.addEventListener("click",()=>{const i=m.value.trim(),o=i?i.split(/\s+/).length:0,u=i.split(/[.!?]+/).filter(E=>E.trim().length>0),r=i.toLowerCase(),a=["family","mother","father","sister","brother","grandfather","grandmother","aunt","cousin","architect","psychologist","restaurant","farmer","routines","responsibilities","works","lives","helps","job"].filter(E=>r.includes(E));let n=0;const l=[];o>=60&&o<=80?(n+=2,l.push("✓ Your paragraph meets the suggested word count.")):o>=40?(n+=1,l.push("• Your paragraph is a little outside the suggested 60–80 words.")):l.push("• Try to write at least 60 words."),u.length>=4?(n++,l.push("✓ You have written at least four sentences.")):l.push("• Try to write at least four complete sentences."),a.length>=2?(n++,l.push("✓ You have used relevant family or work vocabulary.")):l.push("• Include more vocabulary about family, jobs or responsibilities."),/^[A-Z]/.test(i)&&/[.!?]$/.test(i)?(n++,l.push("✓ Your writing starts with a capital letter and ends with punctuation.")):l.push("• Check capital letters at the beginning and punctuation at the end."),s=n;const b=document.getElementById("writing-feedback");b&&(b.innerHTML=`
          <div class="feedback-panel">
            <h4>Writing Feedback: ${n}/5</h4>
            <ul>
              ${l.map(E=>`<li>${E}</li>`).join("")}
            </ul>
            <p><strong>Remember:</strong> This is an automatic basic writing checklist. It does not fully evaluate meaning or grammar.</p>
          </div>
        `)});const h=document.getElementById("finish-lesson");h&&h.addEventListener("click",()=>{if(e===null||t===null||s===null){alert("Please check all three activities before finishing the lesson.");return}const i=e+t+s,o=Math.round(i/17*100),u=document.getElementById("overall-score"),r=document.getElementById("listening-result"),d=document.getElementById("vocabulary-result"),a=document.getElementById("writing-result");u&&(u.textContent=`${o}%`),r&&(r.textContent=`${e}/6`),d&&(d.textContent=`${t}/6`),a&&(a.textContent=`${s}/5`);let n="";o>=85?n="Excellent work! You have a very good understanding of Mia's family, their professions and responsibilities. Keep practising!":o>=60?n="Good effort! You understand many details. Review the questions you missed and practise the vocabulary again.":n="Keep learning! Watch the video again, review the family members and their jobs, and try the activities once more.";const l=document.getElementById("final-feedback");l&&(l.textContent=n),saveUnitProgress(4,{unit:4,title:"Family Life",listening:e,vocabulary:t,writing:s,total:i,percentage:o,completed:!0,date:new Date().toLocaleDateString()});const b=document.getElementById("results-section");b&&(b.hidden=!1,b.scrollIntoView({behavior:"smooth",block:"start"}))});const k=document.getElementById("retry-lesson");k&&k.addEventListener("click",()=>{e=null,t=null,s=null,document.querySelectorAll("#listening-activity input[type='radio']").forEach(a=>{a.checked=!1}),document.querySelectorAll("#listening-activity .question, #vocabulary-activity .fill-question").forEach(a=>{a.classList.remove("correct","incorrect");const n=a.querySelector(".question-feedback");n&&(n.textContent="")}),document.querySelectorAll(".blank-input").forEach(a=>{a.value=""});const i=document.getElementById("listening-feedback"),o=document.getElementById("vocabulary-feedback"),u=document.getElementById("writing-feedback");i&&(i.textContent=""),o&&(o.textContent=""),u&&(u.innerHTML=""),m&&(m.value=""),v&&(v.textContent="0 words"),f&&(f.textContent="Check Answers"),g&&(g.textContent="Check Answers");const r=document.getElementById("results-section");r&&(r.hidden=!0);const d=document.getElementById("listening-activity");d&&d.scrollIntoView({behavior:"smooth"})});const w=document.getElementById("return-to-unit");w&&w.addEventListener("click",()=>{const i=document.getElementById("results-section");i&&(i.hidden=!0),showPage("unit")})})();
