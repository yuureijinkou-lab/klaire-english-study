import { courseStudy } from './course-support.js?v=focus-1';

import { COURSE_WORDS } from './course-words.js?v=course-3';

// Reviewed pairs only. A different meaning of a homograph keeps its own schedule.
const aliases=new Map([
  ['wave|招手；波浪','挥手'],['shave|刮胡子；剃须','刮胡子'],
  ['fail|失败；未能（做某事）','未能做到'],['dismay|使沮丧；沮丧','惊愕；沮丧'],
  ['safety|安全；安全地带','安全'],['slip|小纸条；滑动','小纸条'],['track|轨迹；追踪','追踪']
]);
export function courseGloss(entry) {
  return entry.module==='words' ? aliases.get(entry.en+'|'+entry.zh) || entry.zh : entry.zh;
}
const textbook = new Map();
for(const card of COURSE_WORDS){
  const key=card.en+'|'+card.zh;
  if(!textbook.has(key)||card.bookNumber===2&&textbook.get(key).bookNumber!==2)textbook.set(key,card);
}
export function companion(entry) {
  if(entry?.module!=='words'||!['新概念一册 · 我的生词','新概念二册 · 手写单词'].includes(entry.scene))return;
  return textbook.get(entry.en+'|'+courseGloss(entry));
}
const mixedPOS=new Map([
  ['block','n. / v.'],['dismay','v. / n.'],['slip','n. / v.'],['track','n. / v.'],
  ['press','v. / n.'],['patient','n. / adj.'],['alone','adj. / adv.'],['remark','n. / v.'],
  ['volunteer','v. / n.'],['queue','v. / n.'],['straight','adv. / adj.']
]);
export function textbookPOS(entry){
  const card=companion(entry);
  if(!card)return '';
  return mixedPOS.get(entry.en) || card.pos;
}

// A short contrast or useful form for words that are easy to mix up.
const patterns=new Map([
  ['awful',['feel awful','感觉很难受','awfully cold','冷得厉害']],
  ['pleasantly',['pleasantly surprised','感到惊喜','a pleasant surprise','意外的惊喜']],
  ['appointment',['make an appointment','预约','keep an appointment','如约赴约']],
  ['urgent',['an urgent message','紧急消息','need help urgently','急需帮助']],
  ['newsagent',["at the newsagent’s",'在报刊店']],
  ['chemist',["at the chemist’s",'在药店（英式用法）']],
  ['beard',['grow a beard','留胡子','shave off a beard','剃掉胡子']],
  ['latest',['the latest news','最新消息','the last train','末班车']],
  ['instead',['instead of coffee','代替咖啡','I’ll have tea instead.','我改喝茶。']],
  ['afford',['can afford to buy','买得起','can’t afford to wait','等不起']],
  ['depend',['depend on the weather','取决于天气']],
  ['fare',['a bus fare','公交车费','a ticket','一张票']],
  ['stationery',['buy stationery','买文具','stay stationary','保持静止']],
  ['borrow',['borrow a pen from Sam','向萨姆借入一支笔','lend a pen to Sam','借出一支笔给萨姆']],
  ['lend',['lend a pen to Sam','把笔借给萨姆','borrow a pen from Sam','向萨姆借笔','lend · lent · lent','原形、过去式、过去分词']],
  ['spoil',['spoil the surprise','破坏惊喜','spoil a child','溺爱孩子','spoil · spoilt · spoilt','英式常用变化，也可用 spoiled']],
  ['decision',['make a decision','作决定','decide to leave','决定离开']],
  ['whole',['the whole day','一整天','all day','整天']],
  ['valuable',['valuable advice','宝贵的建议','a valuable painting','一幅贵重的画']],
  ['deserve',['deserve a rest','应该休息一下','deserve to win','理应获胜']],
  ['salary',['an annual salary','年薪','an hourly wage','时薪']],
  ['experience',['work experience','工作经验，不可数','an unusual experience','一次特别的经历，可数']],
  ['reminder',['set a reminder','设置提醒','remind me to call','提醒我打电话']],
  ['fail',['fail to notice','没能注意到','fail an exam','考试不及格']],
  ['determined',['be determined to win','下定决心要赢']],
  ['appreciate',['appreciate your help','感谢你的帮助','appreciate being invited','感谢受邀']],
  ['effect',['have an effect on sleep','对睡眠有影响','affect sleep','影响睡眠，affect 是动词']],
  ['shore',['on the shore','在岸边','along the coast','沿海岸线']],
  ['regret',['regret saying it','后悔说过这话','regret to inform you','很遗憾地通知你']],
  ['patient',['a patient','一位病人','be patient with me','对我耐心一点']],
  ['lie',['lie · lay · lain','躺，位于','lie · lied · lied','说谎']],
  ['suggest',['suggest taking a taxi','建议打车','suggest that we leave','建议我们离开']],
  ['avoid',['avoid making mistakes','避免犯错']],
  ['insist',['insist on paying','坚持要付款']],
  ['manage',['manage to finish','设法完成','try to finish','努力完成，未必成功']],
  ['object',['object to doing overtime','反对加班，to 后接动名词']],
  ['compete',['compete with a rival','与对手竞争','compete for a prize','争夺奖项']]
]);
export function wordPatterns(entry){
  const parts=(companion(entry)||entry.module==='course-words'&&entry.bookNumber<=2&&courseStudy(entry))&&patterns.get(entry.en);
  if(!parts)return [];
  const pairs=[];
  for(let i=0;i<parts.length;i+=2)pairs.push([parts[i],parts[i+1]]);
  return pairs;
}
function supplement(entry){return courseStudy(companion(entry) || entry);}
export function relatedWords(entry) {
  return entry?.wordStudy?.related ?? supplement(entry)?.related ?? [];
}

const posNames = new Map([
  ['名词', 'n.'], ['动词', 'v.'], ['形容词', 'adj.'], ['副词', 'adv.'],
  ['代词', 'pron.'], ['介词', 'prep.'], ['连词', 'conj.'], ['感叹词', 'interj.'],
  ['限定词', 'det.'], ['冠词', 'art.'], ['基数词', 'num.'], ['数词', 'num.'],
  ['情态动词', 'modal v.'], ['动词短语', 'v. phr.'], ['名词短语', 'n. phr.'], ['短语', 'phr.']
]);

const wordKey = value => value.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');

export function partOfSpeechLabel(value = '') {
  return [...new Set(value.split(/[／/、；;，,]+/).map(part => {
    const name = part.trim();
    return posNames.get(name) || (/^[a-zA-Z.\s]+$/.test(name) ? name : '');
  }).filter(Boolean))].join(' / ');
}

export function validateWordStudy(value) {
  const fail = () => { throw new Error('词卡补充资料格式不正确。'); };
  const validText = (field, max) => typeof field === 'string' && Boolean(field.trim()) && field.length <= max;
  if (!value || !validText(value.pos, 100) || !Array.isArray(value.examples) || value.examples.length > 6 ||
      !Array.isArray(value.related) || value.related.length > 6) fail();
  function pairs(items, max) {
    return items.map(pair => {
      if (!pair || !validText(pair.en, max) || !validText(pair.zh, max)) fail();
      return { en: pair.en.trim(), zh: pair.zh.trim() };
    });
  }
  return { pos: value.pos.trim(), examples: pairs(value.examples, 2000), related: pairs(value.related, 500) };
}

export function planWordStudyImport(entries, text, scene) {
  const byWord = new Map();
  for (const [index, raw] of text.split(/\r\n|\n|\r/).entries()) {
    if (!raw.trim()) continue;
    const fields = raw.split('｜').map(field => field.trim());
    const [word, pos, en1, zh1, en2, zh2, links] = fields;
    if (!word || ![2,7].includes(fields.length)) throw new Error(`第 ${index + 1} 行请按词卡补充格式填写。`);
    const key = wordKey(word);
    if (byWord.has(key)) throw new Error(`第 ${index + 1} 行有重复单词。`);
    if (fields.length === 2) {
      const ipa = pos.replace(/^\/+|\/+$/g, '').trim();
      if (!ipa || ipa.length > 500) throw new Error(`第 ${index + 1} 行的音标为空或过长。`);
      byWord.set(key, { ipa });
      continue;
    }
    const related = links.split(';').map(link => {
      const separator = link.indexOf('=');
      if (separator < 1) throw new Error(`第 ${index + 1} 行的相关词请写成「英文=中文」。`);
      return { en: link.slice(0, separator), zh: link.slice(separator + 1) };
    });
    byWord.set(key, validateWordStudy({ pos, examples: [{ en: en1, zh: zh1 }, { en: en2, zh: zh2 }], related }));
  }

  const changes = new Map();
  for (const entry of entries) {
    if (entry.kind !== 'word' || entry.deletedAt || entry.needsCheck || entry.scene !== scene) continue;
    const update = byWord.get(wordKey(entry.en));
    if (!update) continue;
    if (update.ipa ? !entry.ipa : JSON.stringify(entry.wordStudy) !== JSON.stringify(update)) changes.set(entry.id, update);
  }
  return changes;
}

export function studyExamples(entry) {
  const examples = entry.example || entry.exampleZh ? [{ en: entry.example, zh: entry.exampleZh }] : [];
  for (const pair of [...(entry.wordStudy?.examples || []), ...(entry.wordStudy?.examples?.length ? [] : supplement(entry)?.examples || [])]) {
    const match = examples.find(existing => wordKey(existing.en) === wordKey(pair.en));
    if (!match) examples.push(pair);
    else if (!match.zh) match.zh = pair.zh;
  }
  return examples;
}

function glossSegments(value) {
  // Keep punctuation inside parenthesized qualifiers together.
  return value.normalize('NFKC').split(/[;,、\/。\n]+(?![^()]*\))/)
    .map(part => wordKey(part).replace(/[.!?]+$/, '').trim())
    .filter(Boolean);
}

function glossMatch(expected, actual) {
  if (!expected.length || !actual.length) return 0;
  if (expected.join('\n') === actual.join('\n')) return 3;
  if (expected.some(part => actual.includes(part))) return 2;

  const unqualified = part => part.replace(/\s*\([^()]*\)$/, '').trim();
  const compatible = expected.some(left => actual.some(right => {
    const base = unqualified(left);
    // A bare gloss can match a qualified version. Two different qualifiers
    // may name different senses, so don't collapse them into one.
    return base.length >= 2 && base === unqualified(right) && (left === base || right === base);
  }));
  return compatible ? 1 : 0;
}

export function relatedReviewIds(entry, entries, queue) {
  const links = relatedWords(entry);
  const queued = new Set(queue);
  const queuedWords = new Set(entries.filter(card => card.kind === 'word' && queued.has(card.id)).map(card => wordKey(card.en)));
  queuedWords.add(wordKey(entry.en));
  const eligible = entries.filter(card => card.kind === 'word' && !card.deletedAt && !card.needsCheck);
  const ids = [];
  for (const link of links) {
    const key = wordKey(link.en);
    if (queuedWords.has(key)) continue;
    const expected = glossSegments(link.zh);
    let bestCard;
    let bestRank = 0;
    for (const card of eligible) {
      if (wordKey(card.en) !== key) continue;
      const quality = glossMatch(expected, glossSegments(card.zh));
      const rank = quality ? quality * 2 + Number(card.scene === entry.scene) : 0;
      if (rank > bestRank) {
        bestRank = rank;
        bestCard = card;
      }
    }
    if (!bestCard) continue;
    ids.push(bestCard.id);
    queuedWords.add(key);
  }
  return ids;
}
