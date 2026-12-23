import { createState, prepareState, reviewIdentity, validateState } from './core.js?v=focus-1';

const personalFields = ['notes', 'favorite', 'needsCheck', 'deletedAt'];
const fold = value => value.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');
const wordKey = entry => JSON.stringify([fold(entry.en), fold(entry.zh)]);
const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);
const rowsById = rows => Object.fromEntries(rows.map(({id,...fields})=>[id,fields]));

export function createStudyRecords(seeds) {
  const catalog = validateState(createState(seeds)).entries;
  const byId = new Map(catalog.map(entry => [entry.id, entry]));
  const bookTwo = catalog.filter(entry => entry.id.startsWith('nce2-handwritten-'));
  const oldBookTwoKeys = new Map();
  for (const entry of bookTwo) {
    const key = wordKey(entry);
    oldBookTwoKeys.set(key, oldBookTwoKeys.has(key) ? null : entry.id);
  }

  function catalogId(entry) {
    if (byId.has(entry.id)) return entry.id;
    if (entry.module === 'words' && entry.scene === bookTwo[0]?.scene) return oldBookTwoKeys.get(wordKey(entry));
  }

  function pack(state) {
    const publicIds = new Map();
    const records = new Map();
    for (const entry of state.entries) {
      const id = catalogId(entry);
      if (!id) continue;
      publicIds.set(entry.id, id);
      const base = byId.get(id);
      const changes = personalFields.filter(key => entry[key] !== base[key]);
      if (changes.length) records.set(id, {id,...Object.fromEntries(changes.map(key => [key,entry[key]]))});
    }
    const progress = Object.fromEntries(Object.keys(state.progress).sort().flatMap(id =>
      publicIds.has(id) ? [[publicIds.get(id),state.progress[id]]] : []));
    return {
      schemaVersion: state.schemaVersion, studyRecords: 1,
      entries: [...records.keys()].sort().map(id => records.get(id)), lessons: {}, progress,
      activities: state.activities.filter(activity => publicIds.has(activity.itemId)).map(activity =>
        ({...activity,itemId: publicIds.get(activity.itemId)})),
      settings: state.settings
    };
  }

  function unpack(payload) {
    if (payload?.studyRecords === undefined) return prepareState(payload,seeds).state;
    if (payload.studyRecords !== 1 || !Array.isArray(payload.entries)) throw Error('云端学习记录版本不支持。');
    const changes = new Map();
    for (const entry of payload.entries) {
      if (!byId.has(entry?.id) || changes.has(entry.id)) throw Error('云端词条编号无法匹配，请刷新网页。');
      changes.set(entry.id, Object.fromEntries(personalFields.filter(key => Object.prototype.hasOwnProperty.call(entry,key)).map(key => [key,entry[key]])));
    }
    return validateState({...payload, entries: catalog.map(entry => ({...entry,...changes.get(entry.id)}))});
  }

  function merge(incoming, local) {
    if (!local) return incoming;
    const localPublic = new Map();
    const localPrivate = new Map();
    for (const entry of local.entries) {
      const id = catalogId(entry);
      if (id) localPublic.set(id,entry);
      else localPrivate.set(entry.id,entry);
    }
    const remapped = new Map();
    const entries = incoming.entries.map(entry => {
      const current = localPublic.get(catalogId(entry)) ?? localPrivate.get(entry.id);
      if (!current) return entry;
      localPrivate.delete(entry.id);
      remapped.set(entry.id,current.id);
      return {...current,...Object.fromEntries(personalFields.map(key => [key,entry[key]]))};
    });
    entries.push(...localPrivate.values());
    const progress = Object.fromEntries(Object.entries(incoming.progress).map(([id,value]) => [remapped.get(id) ?? id,value]));
    for (const id of localPrivate.keys()) if (local.progress[id]) progress[id] = local.progress[id];
    const activities = incoming.activities.map(activity => ({...activity,itemId:remapped.get(activity.itemId) ?? activity.itemId}));
    activities.push(...local.activities.filter(activity => localPrivate.has(activity.itemId)));
    return validateState({...incoming,entries,lessons:{...incoming.lessons,...local.lessons},progress,activities});
  }

  // Only combine edits that can be traced to the same saved version.
  function reconcile(baseline, remoteState, localState) {
    const base=pack(baseline ?? createState(seeds));
    const remote=pack(remoteState);
    const local=pack(localState);
    const start=base.activities.length;
    if(!same(base.activities,remote.activities.slice(0,start))||!same(base.activities,local.activities.slice(0,start)))return null;
    let conflict=false;
    function combine(original={}, cloud={}, device={}, nested=false) {
      const keys=new Set([...Object.keys(original),...Object.keys(cloud),...Object.keys(device)]);
      return Object.fromEntries([...keys].flatMap(key=>{
        const before=original[key], online=cloud[key], offline=device[key];
        if(nested){
          const changes=combine(before,online,offline);
          return Object.keys(changes).length?[[key,changes]]:[];
        }
        if(!same(before,online)&&!same(before,offline)&&!same(online,offline))conflict=true;
        const value=same(before,offline)?online:offline;
        return value===undefined?[]:[[key,value]];
      }));
    }
    const entries=combine(rowsById(base.entries),rowsById(remote.entries),rowsById(local.entries),true);
    const progress=combine(base.progress,remote.progress,local.progress);
    const {lastFocusTopic:baseTopic,...baseSettings}=base.settings;
    const {lastFocusTopic:cloudTopic,...cloudSettings}=remote.settings;
    const {lastFocusTopic:localTopic,...localSettings}=local.settings;
    const settings=combine(baseSettings,cloudSettings,localSettings);
    const latestReview=activities=>activities.slice(start).reduce((latest,event)=>event.type==='review'?Math.max(latest,event.at):latest,0);
    settings.lastFocusTopic=localTopic!==baseTopic&&(cloudTopic===baseTopic||latestReview(local.activities)>=latestReview(remote.activities))?localTopic:cloudTopic;
    if(conflict)return null;
    const additions=remote.activities.slice(start);
    const seen=new Map();
    const cloudReviewIds=new Map();
    for(const activity of additions){
      const key=JSON.stringify(activity);
      seen.set(key,(seen.get(key)??0)+1);
      if(activity.type==='review'){
        const identity=reviewIdentity(remoteState,byId.get(activity.itemId));
        if(!cloudReviewIds.has(identity))cloudReviewIds.set(identity,new Set());
        cloudReviewIds.get(identity).add(activity.itemId);
      }
    }
    for(const activity of local.activities.slice(start)){
      const key=JSON.stringify(activity), count=seen.get(key)??0;
      if(count){seen.set(key,count-1);continue;}
      if(activity.type==='review'){
        const identity=reviewIdentity(remoteState,byId.get(activity.itemId));
        const matching=cloudReviewIds.get(identity);
        if(matching&&(matching.size!==1||!matching.has(activity.itemId)))return null;
      }
      additions.push(activity);
    }
    if(start+additions.length>200000)return null;
    return merge(unpack({...remote,entries:Object.entries(entries).map(([id,fields])=>({id,...fields})),progress,settings,
      activities:[...base.activities,...additions]}),localState);
  }

  function differences(remoteState, localState) {
    const remote=pack(remoteState), local=pack(localState);
    const cloudRows=rowsById(remote.entries), localRows=rowsById(local.entries);
    const ids=new Set([...Object.keys(cloudRows),...Object.keys(localRows),...Object.keys(remote.progress),...Object.keys(local.progress)]);
    const result=[];
    const date=new Intl.DateTimeFormat('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
    for(const id of ids){
      const entry=byId.get(id), cloud=cloudRows[id]??{}, device=localRows[id]??{};
      const fields=[];
      const note=value=>value?.length>90?`${value.slice(0,90)}…`:value||'空白';
      if(cloud.notes!==device.notes)fields.push(`备注：云端 ${note(cloud.notes ?? entry.notes)} ／ 本机 ${note(device.notes ?? entry.notes)}`);
      if(cloud.favorite!==device.favorite)fields.push(`收藏：云端 ${(cloud.favorite??entry.favorite)?'已收藏':'未收藏'} ／ 本机 ${(device.favorite??entry.favorite)?'已收藏':'未收藏'}`);
      if(cloud.deletedAt!==device.deletedAt||cloud.needsCheck!==device.needsCheck){
        const status=row=>(row.deletedAt??entry.deletedAt)?'在回收站':(row.needsCheck??entry.needsCheck)?'待核对':'可学习';
        if(status(cloud)!==status(device))fields.push(`状态：云端 ${status(cloud)} ／ 本机 ${status(device)}`);
      }
      const online=remote.progress[id], offline=local.progress[id];
      const review=p=>p?`练过 ${p.reviewCount} 次，下次 ${date.format(p.dueAt)}`:'未学习';
      if(!same(online,offline))fields.push(`复习：云端 ${review(online)} ／ 本机 ${review(offline)}`);
      if(fields.length)result.push({label:entry.title||entry.en,fields});
    }
    const settings=Object.keys(local.settings).filter(key=>local.settings[key]!==remote.settings[key]);
    const settingNames={newPerDay:'单词每日新卡',grammarLimit:'语法每日新卡',phraseLimit:'短语每日新卡',accent:'朗读口音',direction:'翻卡方向',voiceURI:'朗读声音',lastFocusTopic:'上次语法主题'};
    if(settings.length)result.unshift({label:'学习偏好',fields:settings.map(key=>settingNames[key]??key)});
    if(!same(remote.activities,local.activities))result.push({label:'学习历史',fields:[`云端 ${remote.activities.length} 次 ／ 本机 ${local.activities.length} 次`]});
    return result;
  }

  return {pack,unpack,merge,reconcile,differences,needsCompaction:payload=>payload?.studyRecords===undefined};
}
