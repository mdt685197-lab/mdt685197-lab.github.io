/* Japanese Seekho — profiles (ID), onboarding questions, full course,
   interest quiz and progress tracking.
   Privacy: birthday is never stored in plain text. Only a SHA-256 hash of
   name+birthday is kept on this device so the same person can sign back in.
   Other users never see another user's details in the app. */
(function(){
'use strict';
var PROFILES_KEY='jseekho_profiles_v2',CURRENT_KEY='jseekho_current_id';
function loadProfiles(){try{return JSON.parse(localStorage.getItem(PROFILES_KEY)||'[]')}catch(e){return[]}}
function storeProfiles(p){localStorage.setItem(PROFILES_KEY,JSON.stringify(p))}
var profiles=loadProfiles();
var current=null;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function sha256(text){
  if(window.crypto&&crypto.subtle&&window.TextEncoder){
    return crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)).then(function(buf){
      return Array.prototype.map.call(new Uint8Array(buf),function(b){return b.toString(16).padStart(2,'0')}).join('');
    });
  }
  var h=0;for(var i=0;i<text.length;i++){h=((h<<5)-h+text.charCodeAt(i))|0}
  return Promise.resolve('fallback-'+h);
}
function levelOf(p){return 1+Math.floor((p.xp||0)/100)}
function syncProfile(){
  if(!current)return;
  current.xp=S.xp;current.level=levelOf(current);
  current.lessonsDone=(S.courseDone||[]).length;
  current.streak=(typeof streak==='function')?streak():0;
  current.lastActive=new Date().toISOString();
  current.progress={xp:S.xp,done:S.done,known:S.known,levels:S.levels,days:S.days,courseDone:S.courseDone||[]};
  var i=profiles.findIndex(function(p){return p.id===current.id});
  if(i>=0)profiles[i]=current;else profiles.push(current);
  storeProfiles(profiles);
  scheduleCloudSync();
}
/* ---------- Cloud sync to owner's database (Supabase) ----------
   Privacy: birthday never leaves this phone, not even as its hash.
   We send a second hash made from the first hash, which cannot be
   reversed to the birthday. The database only accepts an update to
   a user's record when that secret hash matches, and nobody can
   read the user list without the owner's PIN. Offline use is fine:
   sync simply retries later and never blocks learning. */
var CLOUD={url:'https://wmyaubznspvuirrfndiv.supabase.co',
  key:'sb_publishable_pwLHecEcLMTr-O5TZeOUTg_JyQMSpNn'};
var cloudTimer=null,cloudRetryTimer=null,cloudLast=0,cloudDirty=false,cloudSecretCache={};
function cloudPayload(p){
  return {id:p.id,name:p.name,answers:p.answers||{},
    createdAt:p.createdAt,lastActive:p.lastActive,
    totalSeconds:p.totalSeconds||0,xp:p.xp||0,level:levelOf(p),
    lessonsDone:p.lessonsDone||0,streak:p.streak||0,
    writeChecks:p.writeChecks||0,writeAvg:p.writeAvg||0,writeBest:p.writeBest||0,
    quizCorrect:p.quizCorrect||0,quizTotal:p.quizTotal||0};
}
function cloudSecretFor(p){
  if(cloudSecretCache[p.id])return Promise.resolve(cloudSecretCache[p.id]);
  /* Old profiles made before birthHash existed must still sync:
     give them a random device secret, kept only on this phone. */
  if(!p.birthHash&&!p.cloudSecret){
    p.cloudSecret='cs-'+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);
    var i=profiles.findIndex(function(x){return x.id===p.id});
    if(i>=0)profiles[i]=p;
    storeProfiles(profiles);
  }
  return sha256('jseekho-secret|'+(p.birthHash||p.cloudSecret)).then(function(h){
    cloudSecretCache[p.id]=h;return h;
  });
}
function cloudSyncProfile(p,keepalive){
  if(!p||!p.id)return Promise.resolve(false);
  return cloudSecretFor(p).then(function(secret){
    return fetch(CLOUD.url+'/rest/v1/rpc/js_upsert_user',{
      method:'POST',keepalive:!!keepalive,
      headers:{'apikey':CLOUD.key,'Authorization':'Bearer '+CLOUD.key,'Content-Type':'application/json'},
      body:JSON.stringify({p_id:p.id,p_secret_hash:secret,p_name:p.name,p_data:cloudPayload(p)})
    });
  }).then(function(res){
    if(!res||!res.ok)throw new Error('sync failed');
    return res.json();
  }).then(function(ok){
    /* ok=false means the database rejected the secret for this ID;
       retrying the same secret can never succeed, so stop. */
    return ok===false?'rejected':true;
  }).catch(function(){return false});
}
function cloudRetryLater(){
  if(cloudRetryTimer)return;
  cloudRetryTimer=setTimeout(function(){
    cloudRetryTimer=null;
    if(cloudDirty)cloudSyncNow(false);
  },30000);
}
function cloudSyncNow(keepalive){
  if(!current)return;
  cloudSyncProfile(current,keepalive).then(function(ok){
    if(ok){cloudDirty=false;cloudLast=Date.now()}
    else{cloudDirty=true;cloudRetryLater()}
  }); /* ok='rejected' par bhi dirty band, retry nahi */
}
/* App khulte hi is phone ke SAARE purane profiles ek baar sync karo,
   taaki database judne se pehle join hua dost bhi dashboard mein aaye,
   chahe wo kuch kare ya na kare, aur chahe current ID pointer kho gaya ho. */
function cloudSyncAllProfiles(){
  profiles.forEach(function(p){
    if(current&&p.id===current.id)return; /* current activate() se sync hota hai */
    cloudSyncProfile(p,false);
  });
}
function scheduleCloudSync(){
  cloudDirty=true;
  if(cloudTimer)return;
  var wait=Math.max(2000,20000-(Date.now()-cloudLast));
  cloudTimer=setTimeout(function(){cloudTimer=null;if(cloudDirty)cloudSyncNow(false)},wait);
}
window.addEventListener('online',function(){cloudSyncNow(false);cloudSyncAllProfiles()});
document.addEventListener('visibilitychange',function(){
  if(document.hidden&&cloudDirty)cloudSyncNow(true);
  else if(!document.hidden)cloudSyncNow(false);
});
window.addEventListener('pagehide',function(){if(cloudDirty)cloudSyncNow(true)});

/* Wrap save() so every progress change also updates the profile record */
var origSave=window.save;
window.save=function(){if(origSave)origSave();syncProfile();renderProfileCard()};
window.recordWriteCheck=function(pct){
  if(!current)return;
  current.writeChecks=(current.writeChecks||0)+1;
  var prevAvg=current.writeAvg||0;
  current.writeAvg=Math.round((prevAvg*(current.writeChecks-1)+pct)/current.writeChecks);
  current.writeBest=Math.max(current.writeBest||0,pct);
  if(pct>=62){S.xp+=5;if(origSave)origSave()}
  syncProfile();renderProfileCard();
};
window.recordQuizAnswer=function(right){
  if(!current)return;
  current.quizTotal=(current.quizTotal||0)+1;
  if(right)current.quizCorrect=(current.quizCorrect||0)+1;
  syncProfile();
};
/* Wrap the Play quiz answer() so quiz perfection is tracked per user */
if(typeof window.answer==='function'){
  var origAnswer=window.answer;
  window.answer=function(btn,choice){
    try{
      var q=(typeof quiz!=='undefined'&&quiz&&quiz.qs)?quiz.qs[quiz.i]:null;
      if(q)window.recordQuizAnswer(choice===q.item[2]);
    }catch(e){}
    return origAnswer(btn,choice);
  };
}
/* Time tracking: count active seconds while app is visible */
setInterval(function(){
  if(!current||document.hidden)return;
  current.totalSeconds=(current.totalSeconds||0)+5;
  syncProfile();
},5000);

/* ---------- Onboarding: ID + exactly 4 questions ---------- */
var QUESTIONS=[
 {key:'interest',multi:true,title:'What do you enjoy?',sub:'Pick as many as you like. Your quiz questions will match your interests.',
  options:['Movies','Anime','Web series','Music','Games','Sports','Food & cooking','Travel','Technology','Books & comics']},
 {key:'country',multi:false,title:'Which is your favourite country?',sub:'Pick one.',
  options:['Japan','India','South Korea','United States','United Kingdom','Canada','Australia','France','Germany','UAE']},
 {key:'dream',multi:false,title:'What do you want to become?',sub:'Pick one — or write your own below.',
  options:['Doctor','Teacher','Engineer','Artist','Singer','Athlete','Chef','Scientist','Police officer','Farmer']},
 {key:'why',multi:false,title:'Why do you want to learn Japanese?',sub:'Last question, promise!',
  options:['Job in Japan','Study in Japan','Travel to Japan','Watch anime without subtitles','Make Japanese friends','Japanese culture','Work with Japanese people','Live in Japan','Business with Japan','Just for fun']}
];
var INTEREST_TAGS={'Movies':'movies','Anime':'anime','Web series':'movies','Music':'music','Games':'games',
 'Sports':'sports','Food & cooking':'food','Travel':'travel','Technology':'technology','Books & comics':'culture'};
var draft=null,step=0;
/* Install-first flow: a brand-new user who opens the link in a browser
   first sees the install step; only after that comes the ID step.
   Users opening the installed app (standalone), and users who already
   have an ID on this phone, are never stopped by the install step. */
var installGatePassed=false,installDone=false;
function isInstalledApp(){
  return (window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||
         window.navigator.standalone===true;
}
function needsInstallStep(){
  return !installGatePassed&&!current&&profiles.length===0&&!isInstalledApp();
}
window.addEventListener('jseekho-installed',function(){
  installDone=true;
  if(step===-1&&document.getElementById('onboard').classList.contains('open'))renderStep();
});
window.addEventListener('jseekho-install-ready',function(){
  if(step===-1&&document.getElementById('onboard').classList.contains('open'))renderStep();
});
function dots(n){var h='<div class="step-dots">';for(var i=0;i<5;i++)h+='<i class="'+(i<=n?'on':'')+'"></i>';return h+'</div>'}
function showOnboard(){document.getElementById('onboard').classList.add('open');renderStep()}
function hideOnboard(){document.getElementById('onboard').classList.remove('open')}
function renderStep(){
  var el=document.getElementById('onboardInner');
  if(step===-1){
    el.innerHTML='<span class="step-label">Step 1 of 2 — Install the app</span>'+
    '<h2>📲 Install Japanese Seekho first</h2>'+
    '<p class="small">First install the app on your home screen. After installing, you will create your ID and start learning — just like a proper app.</p>'+
    (installDone
      ?'<p class="install-status">✅ Installed! Now create your ID.</p>'
      :'<button class="btn red" id="obInstall" style="font-size:20px;padding:18px">📲 Install app — one tap</button>'+
       '<div class="install-steps"><b>If no install box appears, install it manually:</b><ol>'+
       '<li>Tap Chrome\'s <b>⋮ menu</b> (top right corner)</li>'+
       '<li>Tap <b>Install app</b> or <b>Add to Home screen</b></li>'+
       '<li>Tap <b>Install</b> / <b>Add</b></li>'+
       '<li>Open <b>Japanese Seekho</b> from your home screen</li></ol>'+
       '<p class="small">On iPhone: tap <b>Share</b> → <b>Add to Home Screen</b>. If the Install option is missing, open this link in Chrome first.</p></div>'+
       '<p class="install-status" id="obInstallStatus"></p>')+
    '<button class="btn'+(installDone?'':' ghost')+'" id="obInstalled">'+
      (installDone?'Continue — create my ID →':'I have installed it — continue →')+'</button>'+
    '<button class="btn blue" id="obShare">🔗 Share this app with friends</button>'+
    '<p class="small" id="obShareStatus"></p>';
    var installBtn=document.getElementById('obInstall');
    if(installBtn)installBtn.onclick=function(){
      var status=document.getElementById('obInstallStatus');
      if(typeof window.promptInstallApp!=='function'){
        if(status)status.textContent='Please use the manual steps above: ⋮ menu → Install app.';
        return;
      }
      window.promptInstallApp().then(function(outcome){
        if(outcome==='accepted'){installDone=true;renderStep()}
        else if(outcome==='dismissed'){
          if(status)status.textContent='No problem — tap Install app again, or use the manual steps above.';
        }else{
          if(status)status.textContent='Please use the manual steps above: ⋮ menu → Install app → Install.';
        }
      });
    };
    var shareBtn=document.getElementById('obShare');
    if(shareBtn)shareBtn.onclick=function(){
      if(typeof window.shareApp==='function')window.shareApp(document.getElementById('obShareStatus'));
    };
    document.getElementById('obInstalled').onclick=function(){
      installGatePassed=true;step=0;renderStep();
    };
    return;
  }
  if(step===0){
    el.innerHTML=(installGatePassed?'<span class="step-label">Step 2 of 2 — Create your ID</span>':'')+
    dots(0)+'<h2>🇯🇵 Welcome to Japanese Seekho</h2>'+
    '<p class="small">Create your ID to start learning. It takes less than a minute.</p>'+
    '<div class="field"><label for="obName">Your name</label><input id="obName" type="text" autocomplete="name" placeholder="e.g. Aarav"></div>'+
    '<div class="field"><label for="obBirth">Your birthday</label><input id="obBirth" type="date"></div>'+
    '<p class="small">🔒 Your birthday is only used to make your ID and your Japanese introduction. It is not shown to other users, and your details stay private.</p>'+
    '<p class="small" id="obErr" style="color:#e63946;font-weight:700"></p>'+
    '<button class="btn" id="obNext">Create my ID →</button>'+
    (profiles.length?'<p class="small">Already have an ID on this phone? Enter the same name and birthday, and we will open your account.</p>':'');
    document.getElementById('obNext').onclick=submitId;
    return;
  }
  if(step>=1&&step<=4){
    var q=QUESTIONS[step-1];
    var selected=(draft.answers[q.key]||'').split(', ').filter(Boolean);
    var h=dots(step)+'<h2>'+esc(q.title)+'</h2><p class="small">'+esc(q.sub)+'</p><div class="opt-grid">';
    q.options.forEach(function(o){
      h+='<button type="button" class="opt-chip'+(selected.indexOf(o)>=0?' sel':'')+'" data-opt="'+esc(o)+'">'+esc(o)+'</button>';
    });
    h+='</div><div class="field"><label for="obCustom">Something else? Write it here</label>'+
       '<input id="obCustom" type="text" placeholder="e.g. Businessman"></div>'+
       '<button class="btn" id="obNext">'+(step===4?'Finish 🎉':'Next →')+'</button>'+
       '<button class="btn ghost" id="obBack">← Back</button>';
    el.innerHTML=h;
    el.querySelectorAll('.opt-chip').forEach(function(b){
      b.onclick=function(){
        if(q.multi){b.classList.toggle('sel')}
        else{el.querySelectorAll('.opt-chip').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel')}
      };
    });
    document.getElementById('obBack').onclick=function(){saveAnswer(q);step--;renderStep()};
    document.getElementById('obNext').onclick=function(){
      saveAnswer(q);
      if(step===4)finishOnboard();else{step++;renderStep()}
    };
    return;
  }
}
function saveAnswer(q){
  var el=document.getElementById('onboardInner');
  var picked=[];
  el.querySelectorAll('.opt-chip.sel').forEach(function(b){picked.push(b.dataset.opt)});
  var custom=(document.getElementById('obCustom')||{}).value||'';
  custom=custom.trim();
  if(custom)picked=q.multi?picked.concat([custom]):[custom];
  draft.answers[q.key]=picked.join(', ');
}
function ageFrom(birth){
  var b=new Date(birth),now=new Date(),age=now.getFullYear()-b.getFullYear();
  if(now<new Date(now.getFullYear(),b.getMonth(),b.getDate()))age--;
  return age;
}
function submitId(){
  var name=document.getElementById('obName').value.trim();
  var birth=document.getElementById('obBirth').value;
  var err=document.getElementById('obErr');
  if(!name){err.textContent='Please write your name.';return}
  if(!birth){err.textContent='Please choose your birthday.';return}
  var age=ageFrom(birth);
  if(age<3||age>110){err.textContent='Please check your birthday.';return}
  sha256(name.toLowerCase()+'|'+birth).then(function(hash){
    var existing=profiles.find(function(p){return p.birthHash===hash});
    if(existing){activate(existing);hideOnboard();return}
    draft={name:name,age:age,birthHash:hash,answers:{interest:'',country:'',dream:'',why:''}};
    step=1;renderStep();
  });
}
function finishOnboard(){
  var firstProfile=profiles.length===0;
  var p={
    id:'JS-'+Math.random().toString(36).slice(2,7).toUpperCase(),
    name:draft.name,age:draft.age,birthHash:draft.birthHash,
    createdAt:new Date().toISOString(),lastActive:new Date().toISOString(),
    totalSeconds:0,xp:0,level:1,lessonsDone:0,writeChecks:0,writeAvg:0,writeBest:0,streak:0,quizCorrect:0,quizTotal:0,
    answers:draft.answers,progress:null
  };
  profiles.push(p);storeProfiles(profiles);
  activate(p,firstProfile);
  showWelcome(p);
}
function showWelcome(p){
  var el=document.getElementById('onboardInner');
  var intro='Hajimemashite. Watashi wa '+p.name+' desu. Watashi wa '+p.age+' sai desu. Yoroshiku onegaishimasu.';
  el.innerHTML='<h2>🎉 Your ID is ready, '+esc(p.name)+'!</h2>'+
  '<p class="small">Your ID: <b>'+esc(p.id)+'</b></p>'+
  '<div class="card"><h2>Your Japanese introduction</h2>'+
  '<p class="jp">はじめまして。わたしは '+esc(p.name)+' です。</p>'+
  '<p class="romaji">'+esc(intro)+'</p>'+
  '<p class="meaning">Nice to meet you. I am '+esc(p.name)+'. I am '+p.age+' years old. Please be kind to me.</p>'+
  '<div id="welcomeSpeak"></div></div>'+
  '<p class="small">Your lessons and quiz questions will match your interests. Let\'s start!</p>'+
  '<button class="btn" id="obStart">Start learning →</button>';
  document.getElementById('welcomeSpeak').innerHTML=speakBtn('はじめまして。わたしは'+p.name+'です。よろしくおねがいします。',intro);
  document.getElementById('obStart').onclick=function(){hideOnboard();showTab('home')};
}
function activate(p,inheritLegacy){
  current=p;
  localStorage.setItem(CURRENT_KEY,p.id);
  if(p.progress){
    S.xp=p.progress.xp||0;S.done=p.progress.done||[];S.known=p.progress.known||[];
    S.levels=p.progress.levels||[];S.days=p.progress.days||[];S.courseDone=p.progress.courseDone||[];
  }else if(!inheritLegacy){
    S.xp=0;S.done=[];S.known=[];S.levels=[];S.courseDone=[];
    S.days=[new Date().toISOString().slice(0,10)];
  }else{
    S.courseDone=S.courseDone||[];
  }
  if(!S.days.includes(new Date().toISOString().slice(0,10)))S.days.push(new Date().toISOString().slice(0,10));
  renderStats();renderPath();renderCourse();renderProfileCard();updateGreet();
  syncProfile();
  cloudSyncNow(false); /* ID banne / app khulne par turant dashboard tak pahunche */
}
function updateGreet(){
  if(!current)return;
  var hr=new Date().getHours();
  document.getElementById('greet').textContent=(hr<11?'Ohayou gozaimasu':hr<17?'Konnichiwa':'Konbanwa')+', '+current.name+'!';
  document.getElementById('homeSub').textContent='Level '+levelOf(current)+' · '+(S.courseDone||[]).length+' course lessons done. 15 minutes a day is enough.';
}
function renderProfileCard(){
  var el=document.getElementById('profileCard');if(!el)return;
  if(!current){el.innerHTML='<h2>👤 Your ID</h2><p class="small">Create your ID to save your progress.</p><button class="btn" onclick="openOnboard()">Create my ID</button>';return}
  var mins=Math.round((current.totalSeconds||0)/60);
  el.innerHTML='<h2>👤 '+esc(current.name)+'</h2>'+
  '<p class="small">ID: <b>'+esc(current.id)+'</b> · Level '+levelOf(current)+' · ⭐ '+S.xp+' XP<br>'+
  '📚 '+(S.courseDone||[]).length+' lessons done · ✍️ Writing average '+(current.writeChecks?current.writeAvg+'%':'—')+
  ' · ⏱️ '+mins+' min learning</p>'+
  '<button class="btn ghost" onclick="openOnboard()">Switch user / new ID</button>';
  updateGreet();
}
window.openOnboard=function(){draft=null;step=needsInstallStep()?-1:0;showOnboard()};

/* ---------- Full course lessons ---------- */
function courseTotals(){
  if(typeof COURSE_UNITS==='undefined')return{units:0,lessons:0,items:0};
  return{units:COURSE_UNITS.length,
    lessons:COURSE_UNITS.reduce(function(a,u){return a+u.lessons.length},0),
    items:COURSE_UNITS.reduce(function(a,u){return a+u.lessons.reduce(function(b,l){return b+l.items.length},0)},0)};
}
function renderCourse(filter){
  var wrap=document.getElementById('lessons');if(!wrap||typeof COURSE_UNITS==='undefined')return;
  var t=courseTotals();
  var stats=document.getElementById('courseStats');
  if(stats)stats.textContent=t.lessons.toLocaleString()+' lessons · '+t.items.toLocaleString()+' words & phrases · '+t.units+' topics. Tap a lesson to open it.';
  var done=S.courseDone||[];
  var f=(filter||'').toLowerCase();
  var h='';
  COURSE_UNITS.forEach(function(u,ui){
    var lessons=u.lessons.filter(function(l){
      return !f||u.title.toLowerCase().indexOf(f)>=0||l.title.toLowerCase().indexOf(f)>=0;
    });
    if(!lessons.length)return;
    var unitDone=u.lessons.filter(function(l){return done.indexOf(l.id)>=0}).length;
    h+='<div class="card"><div class="unit-head" onclick="this.nextElementSibling.style.display=this.nextElementSibling.style.display===\'none\'?\'block\':\'none\'">'+
       '<h2>'+esc(u.icon||'📘')+' '+esc(u.title)+'</h2><span class="small">'+unitDone+'/'+u.lessons.length+'</span></div>'+
       '<div style="display:'+(f||ui===0?'block':'none')+'">';
    lessons.forEach(function(l){
      h+='<button class="lesson-row" onclick="openLesson(\''+u.id+'\',\''+l.id+'\')"><span>'+esc(l.title)+
         ' <span class="small">('+l.items.length+' items)</span></span>'+
         (done.indexOf(l.id)>=0?'<span class="done">✓ Done</span>':'<span>›</span>')+'</button>';
    });
    h+='</div></div>';
  });
  wrap.innerHTML=h||'<div class="card"><p class="small">No lessons found. Try another word.</p></div>';
}
window.openLesson=function(unitId,lessonId){
  var unit=COURSE_UNITS.find(function(u){return u.id===unitId});
  var lesson=unit&&unit.lessons.find(function(l){return l.id===lessonId});
  if(!lesson)return;
  var el=document.getElementById('lessonInner');
  var h='<button class="tool" onclick="closeLesson()">← Back to lessons</button>'+
        '<h2>'+esc(unit.icon||'')+' '+esc(lesson.title)+'</h2>'+
        '<p class="small">'+esc(unit.title)+' · Tap the green speaker to listen.</p><div class="card">';
  lesson.items.forEach(function(it){
    h+='<div class="phrase"><div><div class="jp">'+esc(it[0])+'</div><div class="romaji">'+esc(it[1])+'</div>'+
       '<div class="meaning">'+esc(it[2])+'</div></div>'+speakBtn(it[0],it[1])+'</div>';
  });
  h+='</div><div class="card" id="miniQuiz"><h2>⚡ Quick quiz</h2><p class="small">3 questions from this lesson.</p>'+
     '<button class="btn blue" onclick="startMiniQuiz(\''+unitId+'\',\''+lessonId+'\')">Start quiz</button></div>'+
     '<button class="btn" id="lessonDoneBtn" onclick="completeLesson(\''+lessonId+'\')">'+
     ((S.courseDone||[]).indexOf(lessonId)>=0?'✓ Completed':'Mark lesson complete (+10 XP)')+'</button>';
  el.innerHTML=h;
  document.getElementById('lessonPage').classList.add('open');
  document.getElementById('lessonPage').scrollTop=0;
};
window.closeLesson=function(){document.getElementById('lessonPage').classList.remove('open');renderCourse(document.getElementById('lessonSearch').value)};
window.completeLesson=function(lessonId){
  S.courseDone=S.courseDone||[];
  if(S.courseDone.indexOf(lessonId)<0){S.courseDone.push(lessonId);S.xp+=10;save();tone([784,988],.2)}
  var b=document.getElementById('lessonDoneBtn');if(b)b.textContent='✓ Completed — well done!';
  renderProfileCard();
};
var mini=null;
window.startMiniQuiz=function(unitId,lessonId){
  var unit=COURSE_UNITS.find(function(u){return u.id===unitId});
  var lesson=unit.lessons.find(function(l){return l.id===lessonId});
  var pool=lesson.items.slice();
  var qs=[];
  for(var i=0;i<Math.min(3,pool.length);i++){
    var item=pool[i];
    var others=shuffle(pool.filter(function(x){return x!==item})).slice(0,3);
    /* If lesson is small, borrow options from the whole unit */
    if(others.length<3){
      var extra=[];unit.lessons.forEach(function(l){extra=extra.concat(l.items)});
      others=others.concat(shuffle(extra.filter(function(x){return x[2]!==item[2]})).slice(0,3-others.length));
    }
    qs.push({item:item,opts:shuffle([item].concat(others))});
  }
  mini={qs:qs,i:0,score:0};
  showMini();
};
function showMini(){
  var c=document.getElementById('miniQuiz');if(!c)return;
  if(mini.i>=mini.qs.length){
    c.innerHTML='<h2>'+(mini.score===mini.qs.length?'🎉 Perfect!':'⚡ Quiz done')+'</h2><p>Score: '+mini.score+' / '+mini.qs.length+'</p>';
    if(mini.score>0){S.xp+=mini.score*2;save()}
    return;
  }
  var q=mini.qs[mini.i];
  var h='<h2>⚡ Quick quiz '+(mini.i+1)+'/'+mini.qs.length+'</h2>'+
        '<div class="quiz-speak-row">'+speakBtn(q.item[0],q.item[1],'big')+
        '<div><div class="jp" style="font-size:26px">'+esc(q.item[0])+'</div><div class="romaji">'+esc(q.item[1])+'</div></div></div>'+
        '<p class="small">What does it mean?</p>';
  q.opts.forEach(function(o){
    h+='<button class="mini-opt" data-meaning="'+esc(o[2])+'">'+esc(o[2])+'</button>';
  });
  c.innerHTML=h;
  c.querySelectorAll('.mini-opt').forEach(function(b){
    b.onclick=function(){
      var right=b.dataset.meaning===q.item[2];
      c.querySelectorAll('.mini-opt').forEach(function(x){
        x.disabled=true;if(x.dataset.meaning===q.item[2])x.classList.add('right');
      });
      window.recordQuizAnswer(right);
      if(right){mini.score++;tone([880,1318],.2)}else{b.classList.add('wrong');tone([220,155],.25,'triangle',.18)}
      setTimeout(function(){var sp=c.querySelector('.speak');if(sp)speak(q.item[0],q.item[1],sp)},350);
      setTimeout(function(){mini.i++;showMini()},1600);
    };
  });
  setTimeout(function(){var sp=c.querySelector('.speak');if(sp)speak(q.item[0],q.item[1],sp)},300);
}

/* ---------- Interest quiz (Play) ---------- */
function interestPool(){
  var tags=[];
  if(current&&current.answers&&current.answers.interest){
    current.answers.interest.split(', ').forEach(function(name){
      if(INTEREST_TAGS[name])tags.push(INTEREST_TAGS[name]);
    });
  }
  var pool=[];
  if(typeof COURSE_UNITS!=='undefined'){
    COURSE_UNITS.forEach(function(u){
      if(tags.indexOf(u.tag)>=0)u.lessons.forEach(function(l){pool=pool.concat(l.items)});
    });
    if(pool.length<12){ /* fall back to daily basics */
      COURSE_UNITS.slice(0,4).forEach(function(u){u.lessons.forEach(function(l){pool=pool.concat(l.items)})});
    }
  }
  return pool;
}
window.startInterestQuiz=function(){
  var pool=interestPool();
  if(pool.length<4)return;
  showTab('play');
  var qs=[];
  var used=shuffle(pool.slice()).slice(0,8);
  used.forEach(function(item,n){
    var others=shuffle(pool.filter(function(x){return x[2]!==item[2]})).slice(0,3);
    qs.push({item:item,opts:shuffle([item].concat(others)),listen:n%3===2});
  });
  quiz={level:'interest',qs:qs,i:0,hearts:5,score:0};
  document.getElementById('hearts').textContent=5;
  showQ();
};
var iqBtn=document.getElementById('interestQuizBtn');
if(iqBtn)iqBtn.onclick=function(){window.startInterestQuiz()};

/* ---------- Init ---------- */
var search=document.getElementById('lessonSearch');
if(search)search.addEventListener('input',function(){renderCourse(search.value)});
S.courseDone=S.courseDone||[];
renderCourse();
var currentId=localStorage.getItem(CURRENT_KEY);
var existing=profiles.find(function(p){return p.id===currentId});
if(existing){activate(existing)}
else{renderProfileCard();step=needsInstallStep()?-1:0;showOnboard()}
cloudSyncAllProfiles();
})();
