import { JournalRepository, SnapshotSync } from './cloud-core.js?v=focus-1';
import { createStudyRecords } from './cloud-records.js?v=focus-1';
import { createState, prepareState, exportObject } from './core.js?v=focus-1';
import { SEED_ENTRIES } from './data.js?v=language-1';
export const CLOUD_URL='https://xuzekwjaymklaeftcwnj.supabase.co';
export const CLOUD_KEY='sb_publishable_b1Dl8JMQNDBhP5rgR5RhPg_5PakLs1Y';
const ACTIVE_KEY='klaire.study.active-account';
const studyRecords=createStudyRecords(SEED_ENTRIES);
const labels={idle:'等待同步',syncing:'正在检查云端…',saved:'已保存到云端',pending:'本机已保存，等待上传',empty:'云端还没有记录，可上传本机记录',deferred:'云端有更新，结束编辑或复习后载入',conflict:'有冲突的修改需要确认',error:'暂未同步成功，本机草稿会保留'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const summary=s=>`${s.entries.filter(e=>!e.deletedAt).length} 条内容 · ${s.activities.length} 次练习 · ${Object.keys(s.lessons).length} 课资料`;

export function createCloud(host) {
  let account=null,session=null,engine=null,repo=null,client=null,generation=0,timer=null,message='',authBusy=false;
  let pendingSession=null;
  let recoveryUserId=null;
  const authFeedback={login:null,password:null};
  const guest=host.guestRepository;
  const active=()=>!!account&&session?.user?.id===account.id;
  const publish=()=>{
    const badge=document.querySelector('[data-login-status]');
    if(badge)badge.hidden=!active() || (session.expires_at ?? Infinity)*1000<=Date.now();
    const status=document.querySelector('[data-cloud-status]');
    if(status)status.textContent=message||(!account?'当前使用本机记录，清除浏览器数据会丢失。':!active()?'正在使用账号的本机副本；请登录后继续同步。':labels[engine?.status]||'等待同步');
    const notice=document.querySelector('[data-cloud-notice]');
    if(notice){
      const conflict=engine?.status==='conflict';
      const problem=!!account&&(!active()||engine?.status==='error'||(engine?.status==='pending'&&window.navigator?.onLine===false));
      notice.hidden=!conflict&&!problem;
      notice.querySelector('[role="status"]').textContent=conflict?labels.conflict:problem?(active()?'学习记录暂存在这台设备':'请重新登录以同步学习记录'):'';
      notice.querySelector('[data-action="cloud-conflict"]').hidden=!conflict;
      notice.querySelector('[data-nav="settings"]').hidden=conflict;
    }
    const name=document.querySelector('[data-cloud-account]');if(name)name.textContent=account?account.email:'尚未登录';
    document.querySelectorAll('[data-cloud-member]').forEach(el=>{el.hidden=!account;});
    document.querySelectorAll('[data-cloud-guest]').forEach(el=>{el.hidden=!!account&&active();});
    document.querySelectorAll('[data-cloud-connected]').forEach(el=>{el.disabled=!active();});
    document.querySelectorAll('[data-cloud-auth-submit]').forEach(el=>{
      el.disabled=authBusy||!client||(el.hasAttribute('data-cloud-connected')&&!active());
    });
    document.querySelectorAll('[data-cloud-auth-feedback]').forEach(el=>{
      const feedback=authFeedback[el.dataset.cloudAuthFeedback];
      el.textContent=feedback?.text||'';
      el.toggleAttribute('data-error',!!feedback?.error);
    });
    if(pendingSession&&host.safeToLeave())schedule(0);
  };
  function transport(id,epoch) {
    const token=session?.access_token;
    const check=()=>{if(epoch!==generation||!active()||account.id!==id)throw Error('账号已经改变，请重新操作。');};
    async function request(path,{method='GET',body,prefer}={}) {
      check();if(!token)throw Error('请重新登录');
      // Bind every request to the session that created this transport. The shared
      // auth client's token may change in another tab while a request is pending.
      const response=await fetch(CLOUD_URL+'/rest/v1/'+path,{method,headers:{apikey:CLOUD_KEY,Authorization:'Bearer '+token,'Content-Type':'application/json',...(prefer?{Prefer:prefer}:{})},...(body?{body:JSON.stringify(body)}:{})});
      check();if(!response.ok)throw Error('云端请求失败 '+response.status);
      return response.status===204||prefer==='return=minimal'?null:response.json();
    }
    const owner='user_id=eq.'+encodeURIComponent(id);
    return {
      async read(){return (await request('english_study_states?select=revision,payload,updated_at&'+owner+'&limit=1'))?.[0]??null;},
      async write(revision,payload){return (await request('rpc/save_english_study',{method:'POST',body:{expected_revision:revision,new_payload:payload}}))?.[0]??null;},
      async archive(payload){await request('english_study_versions',{method:'POST',body:{user_id:id,payload},prefer:'return=minimal'});},
      async history(){return request('english_study_versions?select=id,revision,created_at&'+owner+'&order=created_at.desc&limit=20');},
      async version(idOfVersion){const rows=await request('english_study_versions?select=payload&'+owner+'&id=eq.'+encodeURIComponent(idOfVersion)+'&limit=1');return studyRecords.unpack(rows?.[0]?.payload);}
    };
  }
  function switchAccount(user) {
    if(!host.safeToLeave()){pendingSession=user;message='账号切换已等待：请先完成当前编辑或复习，并确认修改已保存。';publish();return false;}
    generation++;engine=null;pendingSession=null;message='';
    authFeedback.login=null;
    authFeedback.password=null;
    if(user){
      try {
        const nextRepo=new JournalRepository(localStorage,user.id),raw=nextRepo.loadRaw();
        const nextState=raw?prepareState(JSON.parse(raw),SEED_ENTRIES).state:createState(SEED_ENTRIES);
        const nextAccount={id:user.id,email:user.email||'已登录账号'};
        localStorage.setItem(ACTIVE_KEY,JSON.stringify(nextAccount));account=nextAccount;repo=nextRepo;
        host.replace(repo,nextState);
      }catch{message='账号的本机记录无法读取。原记录已保留，请下载备份后检查浏览器存储。';publish();return false;}
    }else{
      try{const raw=guest.loadRaw(),next=raw?prepareState(JSON.parse(raw),SEED_ENTRIES).state:createState(SEED_ENTRIES);
        localStorage.removeItem(ACTIVE_KEY);account=null;repo=null;host.replace(guest,next);
      }catch{message='本机记录格式异常，已停止切换。请保留当前备份。';publish();return false;}
    }
    host.render();publish();return true;
  }
  function connect(user) {
    if(account?.id!==user.id&&!switchAccount(user))return;
    const epoch=generation,id=user.id;
    engine=new SnapshotSync(repo,transport(id,epoch),{
      records:studyRecords,
      active:()=>epoch===generation&&active(),
      canApply:host.canReplace,
      apply:payload=>{if(!host.canReplace())return false;host.receive(prepareState(payload,SEED_ENTRIES).state);return true;},
      notify:()=>{message='';publish();}
    });
    if(recoveryUserId===id){
      recoveryUserId=null;
      authFeedback.password={text:'请输入新密码，然后保存。'};
      host.showAuth?.('password');
    }
    publish();schedule(0);
  }
  function schedule(delay=900){clearTimeout(timer);timer=setTimeout(()=>{if(pendingSession&&host.safeToLeave())connect(pendingSession);else engine?.run();},delay);}
  function acceptSession(next) {
    // Invalidate synchronously, before any pending read can start a write with
    // a different account's newly refreshed credentials.
    if(recoveryUserId!==next?.user?.id)recoveryUserId=null;
    generation++;session=next;engine=null;pendingSession=null;message='';publish();
    const epoch=generation;
    setTimeout(()=>{if(epoch===generation&&next?.user)connect(next.user);},0);
  }
  async function initialize() {
    try{const cached=JSON.parse(localStorage.getItem(ACTIVE_KEY)||'null');if(cached?.id)switchAccount(cached);}catch{}
    if(!window.supabase?.createClient){message='云端组件未加载，本机学习和备份仍可使用。';publish();return;}
    try{
      const linkParams=new URLSearchParams(location.hash.slice(1));
      const queryParams=new URLSearchParams(location.search);
      const linkError=linkParams.get('error_code')||queryParams.get('error_code');
      const recoveryLink=linkParams.get('type')==='recovery';
      client=window.supabase.createClient(CLOUD_URL,CLOUD_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
      publish();
      let authEvents=0;
      client.auth.onAuthStateChange((event,next)=>{
        authEvents++;if(event==='INITIAL_SESSION'&&!next)return;
        // Never await Supabase calls inside its auth lock callback.
        if(event==='PASSWORD_RECOVERY'&&recoveryLink)recoveryUserId=next?.user?.id;
        acceptSession(next);
      });
      const atStart=authEvents;const result=await client.auth.getSession();
      if(authEvents===atStart)acceptSession(result.data?.session??null);
      if(result.error){message='登录暂未恢复，请联网后重试；账号本机副本已保留。';publish();}
      if(linkError){
        const field=active()?'password':'login';
        authFeedback[field]={error:true,text:linkError==='otp_expired'
          ? '邮件链接已过期或已用过。请重新发送邮件，打开最新的一封。'
          : '邮件链接无法使用。请重新发送邮件，打开最新的一封。'};
        host.showAuth?.(field);
        publish();
      }
    }catch{message='暂时无法连接云端。请保留本机备份，联网后重试。';publish();}
  }
  function panel(){return `<section class="panel backup-panel cloud-panel"><div class="panel-heading"><div><h2>账号与云端保存</h2><p>同步内置内容的复习记录、收藏和备注。自己添加或导入的资料可下载完整备份。</p></div></div><div class="cloud-content"><strong data-cloud-account>${esc(account?.email||'尚未登录')}</strong><p data-cloud-status role="status" aria-live="polite"></p>
    <form method="post" id="cloud-login" class="cloud-auth-form" data-cloud-guest ${active()?'hidden':''}>
      <label class="cloud-auth-field" for="cloud-email">邮箱
        <input id="cloud-email" type="email" name="email" required autocomplete="username">
      </label>
      <label class="cloud-auth-field" for="cloud-password">密码
        <input id="cloud-password" type="password" name="password" required autocomplete="current-password">
      </label>
      <div class="cloud-auth-actions">
        <button class="btn primary" type="submit" data-cloud-auth-submit>用密码登录</button>
        <button class="btn" type="submit" formnovalidate data-email-login data-cloud-auth-submit>发送登录邮件</button>
      </div>
      <button class="text-button cloud-reset-button" type="submit" formnovalidate data-password-reset data-cloud-auth-submit>重置密码</button>
      <p class="cloud-auth-feedback" data-cloud-auth-feedback="login" role="status" aria-atomic="true"></p>
    </form>
    <form method="post" id="cloud-password-set" class="cloud-auth-form" data-cloud-member hidden>
      <label class="cloud-auth-field" for="cloud-new-password">新密码
        <input id="cloud-new-password" type="password" name="password" required minlength="8" autocomplete="new-password" data-cloud-connected>
      </label>
      <div class="cloud-auth-actions"><button class="btn" type="submit" data-cloud-connected data-cloud-auth-submit>保存新密码</button></div>
      <p class="cloud-auth-feedback" data-cloud-auth-feedback="password" role="status" aria-atomic="true"></p>
    </form>
    <div class="button-row" data-cloud-member ${!account?'hidden':''}><button class="btn" type="button" data-action="cloud-sync" data-cloud-connected>立即同步</button><button class="btn" type="button" data-action="cloud-upload" data-cloud-connected>上传本机记录</button><button class="btn" type="button" data-action="cloud-conflict" data-cloud-connected>查看不同版本</button><button class="btn" type="button" data-action="cloud-history" data-cloud-connected>云端历史备份</button><button class="text-button" type="button" data-action="cloud-logout">退出账号</button></div><p class="fine-print">只有显示「已保存到云端」的内容才能在清理缓存后找回。离线草稿和本机副本仍需要导出备份。不同版本会让你选择，覆盖前保留副本。</p></div></section>`;}
  async function login(form, reset=false) {
    if (authBusy || !client) return;
    const email = String(new FormData(form).get('email') || '').trim();
    authBusy = true;
    authFeedback.login = {text:reset?'正在发送重置邮件…':'正在发送登录邮件…'};
    publish();
    try {
      const redirectTo=new URL('./',location.href).href;
      const {error}=reset
        ? await client.auth.resetPasswordForEmail(email,{redirectTo})
        : await client.auth.signInWithOtp({email,options:{emailRedirectTo:redirectTo}});
      if (error) throw error;
      authFeedback.login = {text:reset
        ? '如果该邮箱已注册，请查收重置邮件，再打开链接设置新密码。'
        : '登录邮件已发送。请打开邮件里的链接。'};
    } catch (error) {
      let text='邮件未发送成功。请检查网络后重试。';
      if(error?.status===429)text='邮件发送过于频繁。请先查看收件箱，或稍后再试。';
      if(error?.code==='email_address_not_authorized')text='邮件服务暂不允许向这个邮箱发送。请检查是否填了原来登录的邮箱。';
      authFeedback.login={error:true,text};
    } finally {
      authBusy = false;
      publish();
    }
  }
  async function password(form) {
    if (authBusy || !client) return;
    const setting = form.id === 'cloud-password-set';
    if (setting && !active()) return;
    const feedbackKey = setting ? 'password' : 'login';
    const accountId = account?.id;
    const fields = new FormData(form);
    const password = String(fields.get('password') || '');
    const email = String(fields.get('email') || '').trim();
    form.elements.namedItem('password').value = '';
    authBusy = true;
    authFeedback[feedbackKey] = {text:setting ? '正在保存密码…' : '正在登录…'};
    publish();
    try {
      const result = setting
        ? await client.auth.updateUser({password})
        : await client.auth.signInWithPassword({email, password});
      if (result.error) throw result.error;
      if (setting && account?.id===accountId) {
        authFeedback.password = {text:'密码已保存。下次可以用同一邮箱和密码登录。'};
      } else if (!setting) {
        authFeedback.login = null;
      }
    } catch (error) {
      if (account?.id===accountId) {
        let text=setting?'保存密码失败。请检查网络，或重新打开重置邮件。':'暂时无法登录。请检查网络后重试。';
        if(error?.status===429)text='尝试次数过多，请稍后再试。';
        if(error?.code==='invalid_credentials')text='邮箱或密码不正确，可以点「重置密码」。';
        if(error?.code==='email_not_confirmed')text='请先通过邮件确认邮箱。';
        if(error?.code==='weak_password')text='新密码不够强，请试试更长的密码。';
        if(error?.code==='same_password')text='新密码需要和原密码不同。';
        authFeedback[feedbackKey]={error:true,text};
      }
    } finally {
      authBusy = false;
      publish();
    }
  }
  async function action(name,id) {
    try{
      if(name==='cloud-sync'){if(pendingSession){connect(pendingSession);return;}schedule(0);}
      if(name==='cloud-logout'){
        if(!host.safeToLeave()){host.toast('当前修改尚未保存，请先下载完整备份。');return;}
        const raw=repo?.loadRaw();if(raw)host.download(raw,'Klaire-退出前备份.json');
        const result=await client?.auth.signOut({scope:'local'});if(result?.error)throw result.error;
        session=null;switchAccount(null);
      }
      if(name==='cloud-upload'){
        if(!active())return;
        const raw=guest.loadRaw();if(!raw){host.toast('没有可上传的本机学习记录。');return;}
        const payload=prepareState(JSON.parse(raw),SEED_ENTRIES).state,epoch=generation;
        host.confirm('上传这份本机记录？',`<p>${esc(summary(payload))}</p><p>上传前会下载当前账号副本。如果云端已有不同记录，会先显示不同版本供你选择。</p>`,'备份并上传',()=>{
          if(epoch!==generation||!active())return;host.backup();repo.save(payload);host.receive(payload);schedule(0);
        });
      }
      if(name==='cloud-conflict'){
        const shown=engine?.conflict;if(!shown){host.toast('当前没有需要选择的不同版本。');return;}
        const epoch=generation;
        const cloud=shown.head?`云端第 ${shown.head.revision} 版：${summary(shown.head.payload)}`:'云端暂无记录';
        host.modal(`<h2 id="dialog-title">选择要继续使用的记录</h2><p>${esc(cloud)}</p><div class="button-row">${shown.head?'<button class="btn" data-action="cloud-choose" data-id="cloud">使用云端版</button><button class="btn" data-action="cloud-download" data-id="cloud">下载云端备份</button>':''}</div>${shown.leaves.map(d=>{
          const differences=shown.head?studyRecords.differences(shown.head.payload,d.payload):[];
          const diffList=differences.length?`<details class="review-more" open><summary>查看差异 · ${differences.length} 项</summary><ul>${differences.map(({label,fields})=>`<li><strong>${esc(label)}</strong><p>${fields.map(field=>esc(field.length>240?`${field.slice(0,240)}…`:field)).join('<br>')}</p></li>`).join('')}</ul></details>`:'';
          return `<p>本机草稿 ${esc(new Date(d.at).toLocaleString('zh-CN'))}：${esc(summary(d.payload))}</p>${diffList}<div class="button-row"><button class="btn" data-action="cloud-choose" data-id="${esc(d.id)}">使用这份草稿</button><button class="btn" data-action="cloud-download" data-id="${esc(d.id)}">下载这份草稿</button></div>`;
        }).join('')}<p class="fine-print">选择后会继续使用选中的版本。两份记录都有备份可找回。</p>`);
        conflictView={shown,epoch};
      }
      if(name==='cloud-download'){
        const shown=conflictView?.shown;if(!shown)return;const payload=id==='cloud'?shown.head?.payload:shown.leaves.find(d=>d.id===id)?.payload;
        if(payload)host.download(JSON.stringify(exportObject(payload),null,2),'Klaire-不同版本备份.json');
      }
      if(name==='cloud-choose'){
        if(!conflictView||conflictView.epoch!==generation)return;const {shown}=conflictView;host.backup();host.close();
        await engine.resolve(id==='cloud'?'cloud':'local',shown,id);host.render();publish();
      }
      if(name==='cloud-history'){
        if(!active())return;const epoch=generation,rows=await transport(account.id,epoch).history();if(epoch!==generation)return;
        host.modal(`<h2 id="dialog-title">云端历史备份</h2><p>最近 20 份副本。下载后可以用「从备份恢复」查看和恢复。</p>${rows.length?rows.map(r=>`<p>${esc(new Date(r.created_at).toLocaleString('zh-CN'))} · ${r.revision?'第 '+r.revision+' 版':'冲突保留副本'} <button class="text-button" data-action="cloud-version" data-id="${esc(r.id)}">下载备份</button></p>`).join(''):'<p>还没有历史备份。</p>'}`);
      }
      if(name==='cloud-version'){
        if(!active())return;const epoch=generation,payload=await transport(account.id,epoch).version(id);if(epoch!==generation)return;
        host.download(JSON.stringify(exportObject(payload),null,2),'Klaire-云端历史备份.json');
      }
    }catch{host.toast('操作未完成，记录没有被删除。请保留完整备份后重试。');}
  }
  let conflictView=null;
  window.addEventListener('online',()=>schedule(0));
  window.addEventListener('focus',()=>schedule(0));
  window.addEventListener('storage',event=>{if(event.key?.startsWith('klaire.study/'))schedule(300);});
  setInterval(()=>{if(active()&&!document.hidden)schedule(0);},20000);
  return {initialize,panel,publish,action,login,password,schedule,get account(){return account;},get generation(){return generation;},
    changed(){if(engine){engine.setStatus('pending');schedule();}},isAccount:()=>!!account};
}
