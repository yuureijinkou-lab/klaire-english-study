import {BOOKS, REFERENCE_URL, lessonKey} from './curriculum.js?v=course-3';

// One suggested starting point per reading. These are study links, not official lesson labels.
// Book One pairs each dialogue with the following exercise. Books Two to Four have one reading per lesson.
const readingGrammar = {
  1: [
    'demonstratives', 16, 14, 17, 14, 'possessive-nouns', 25, 'demonstratives', 'noun-plurals', 14,
    'one-ones', 'one-ones', 15, 24, 18, 2, 2, 'prepositions-movement', 5, 18,
    21, 22, 27, 1, 'questions-negative', 1, 'adverb-position', 1, 2, 22,
    28, 28, 'reflexive-reciprocal', 3, 3, 'questions-negative', 25, 3, 24, 28,
    15, 6, 7, 6, 8, 'future-arrangements', 5, 24, 23, 27,
    40, 26, 'object-infinitive', 25, 21, 'comparison-details', 'short-agreement', 22, 4, 9,
    39, 39, 28, 29, 29, 29, 41, 41, 35, 40, 30, 30
  ],
  2: [
    3, 2, 3, 6, 7, 20, 4, 25, 24, 30, 6, 5,
    'future-arrangements', 9, 41, 35, 28, 15, 27, 33, 30, 24, 6, 41,
    17, 3, 9, 6, 30, 20, 34, 'comparison-details', 24, 30, 3, 5,
    13, 9, 41, 35, 28, 33, 27, 33, 30, 24, 3, 41,
    38, 33, 6, 6, 9, 4, 34, 'comparison-details', 24, 30, 35, 5,
    12, 9, 41, 35, 28, 30, 27, 33, 30, 24, 6, 3,
    10, 38, 3, 1, 30, 6, 41, 30, 24, 30, 35, 5,
    13, 4, 41, 35, 28, 33, 27, 32, 30, 24, 9, 1
  ],
  // Companion grammar practice by reading theme, not an official syllabus.
  3: [
    1,9,3,4,5,2,10,4,11,8, 7,12,6,1,10,7,3,2,10,8,
    4,9,11,7,8,5,11,6,2,1, 4,3,6,8,5,12,9,3,7,5,
    12,2,10,11,1,10,11,2,4,12, 7,5,1,8,3,6,9,6,2,9
  ],
  4: [
    1,8,7,4,10,6,5,8,9,2,6,12,
    5,9,3,7,2,11,1,8,10,4,13,1,
    2,5,9,12,7,4,11,3,8,10,13,6,
    5,8,1,7,11,13,12,10,6,11,3,12
  ]
};
export function suggestedGrammarId(book,lesson) {
  lessonKey(book,lesson);
  const topic=readingGrammar[book][book===1?Math.floor((lesson-1)/2):lesson-1];
  if(book>=3)return 'grammar-nce'+book+'-'+String(topic).padStart(2,'0');
  return typeof topic==='number'?'grammar-'+String(topic).padStart(3,'0'):'grammar-extra-'+topic;
}

export function readingUrl(book,lesson) {
  lessonKey(book,lesson);
  const reading=book===1 && lesson%2===0 ? lesson-1 : lesson;
  return `https://welearn.shanyaohaicuo.com/nce/book-${book}/lesson-${reading}`;
}

export const COURSE_PAGES = {
  'course-text':'新概念课文',
  'course-words':'新概念单词',
  'course-phrases-1':'新概念一册逐课短语',
  'course-phrases-2':'新概念二册逐课短语',
  'course-phrases-3':'新概念三册逐课短语',
  'course-phrases-4':'新概念四册逐课短语',
  sources:'资料来源'
};

export function courseSourcePage() {
  const link=(url,label)=>`<a href="${url.replace(/&/g,'&amp;')}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  return `<section class="page-heading"><div><h1>资料来源</h1><p>教材版次和参考入口。</p></div></section>
  <section class="panel course-panel"><h2>新概念英语智慧版</h2>
  <ul>${Object.entries(BOOKS).map(([num,b])=>`<li>${link(b.url,`${b.name} · ${b.title}`)}，${b.count}课，ISBN ${b.isbn}${num==='2'?` · ${link('https://space.zjgsu.edu.cn/mspace/searchDetailLocal/mc7975ac9ecdc879e1526fbd3adcd5f81','课数书目核对')}`:''}</li>`).join('')}</ul>
  <p>一册单数课为对话或短文，双数课以图片练习为主。课号按上述版本设置，导入时请填写你手上资料的版本。</p>
  <p>${link('https://www.fltrp.com/ebook/jcjyyjzx/2023_jcjyjxzy/files/basic-html/page62.html','外研社配套数字资源说明')}介绍了智慧版在「外研 U 学」上的课文听读和单词练习。请按书上说明激活。</p>
  <p>${link('https://2u4u.fltrp.com/c/2026-03-25/541260.shtml','外研社 2026 年研讨会报道')}仍以智慧版介绍数字学习功能。</p>
  <p>${link(REFERENCE_URL,'在线英语听力室 · 新概念英语专题')}是你提供的第三方听读参考。该页未标明内容对应智慧版。</p></section>
  <section class="panel course-panel"><h2>Klaire 的学习资料</h2><ul>
  <li>手写生词本来自你给的两张照片。中文释义、音标和例句为整理内容。</li>
  <li>一、二册常用短语按学习水平挑选。三、四册逐课短语和语法按课文主题选编，例句独立编写，并非原书逐句摘录。常用库与逐课库分别显示。</li>
  <li>时态与语法包含独立编写的中文讲解和例句，规则参考 ${link('https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2','British Council 基础语法')}和${link('https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2','进阶语法')}。</li>
  <li>逐课词表为独立整理的复习选词，课号参考 ${link('https://www.cnblogs.com/NetPig/p/16730587.html','一册索引')}、${link('https://www.ncego.com/books/words/nce2','二册索引')}、${link('https://www.ncego.com/books/words/nce3','三册索引')}、${link('https://www.ncego.com/books/words/nce4','四册索引')}。配套复习会重用学过的词。词义和语法推荐请结合手中的版本核对。</li>
  <li>在线课文和点读由山海作品推荐平台提供，${link('https://welearn.shanyaohaicuo.com/nce/book-1','第一册')}、${link('https://welearn.shanyaohaicuo.com/nce/book-2','第二册')}、${link('https://welearn.shanyaohaicuo.com/nce/book-3','第三册')}和${link('https://welearn.shanyaohaicuo.com/nce/book-4','第四册')}均在新窗口打开。个人导入的课文只保存在本机，请下载完整备份。</li></ul></section>`;
}

export function courseHeading(page, entries, lessons, book, selected, esc) {
  const isText=page==='course-text';
  const showBook=page==='course-text'||page==='course-words';
  const info=BOOKS[book];
  const filled = new Set(isText?[]:entries.map(e=>e.lessonNumber));
  if(isText) {
    for(let lesson=1;lesson<=info.count;lesson++) {
      const record=lessons[lessonKey(book,lesson)];
      if(record?.text||record?.translation)filled.add(lesson);
    }
  }
  const options=Array.from({length:info.count},(_,i)=>{
    const lesson=i+1, title=lessons[lessonKey(book,lesson)]?.title;
    const hint=isText&&book===1&&lesson%2===0?' · 练习':'';
    const marker=isText&&filled.has(lesson)?'（已导入）':'';
    return `<option value="${lesson}"${selected===lesson?' selected':''}>第${lesson}课${title?` · ${esc(title)}`:hint}${marker}</option>`;
  }).join('');
  const summary=isText?`在线阅读 ${book===1?72:info.count} 篇${filled.size?` · 本机已导入 ${filled.size} 课`:''}`
    :`${filled.size===info.count?'':`已收录 ${filled.size} / `}${info.count} 课 · ${entries.length} 条`;
  return `<section class="page-heading course-page-heading"><div><h1>${COURSE_PAGES[page]}</h1><p>${info.name} · ${summary}</p></div>
  <button class="btn" data-action="course-import">批量导入</button></section>
  <div class="course-controls panel">
    ${showBook?`<label>册别<select id="course-book">${Object.entries(BOOKS).map(([key,info])=>`<option value="${key}"${book===Number(key)?' selected':''}>${info.name}</option>`).join('')}</select></label>`:''}
    <label>课号<select id="course-lesson">${isText?'':`<option value="0"${selected===0?' selected':''}>本册全部</option>`}${options}</select></label>
    ${isText||selected?`<div class="button-row course-step"><button class="btn" data-action="course-step" data-step="-1"${selected===1?' disabled':''}>上一课</button><button class="btn" data-action="course-step" data-step="1"${selected===info.count?' disabled':''}>下一课</button></div>`:''}
  </div>`;
}

export function courseReadingLink(book,lesson) {
  const paired=book===1&&lesson%2===0;
  return `<a class="text-button" target="_blank" rel="noopener noreferrer" href="${readingUrl(book,lesson)}">${paired?`第${lesson-1}课配套阅读`:'课文与点读'} ↗</a>`;
}

export function courseLessonText(book, lesson, record, esc, grammar='') {
  return `<section class="panel course-panel"><div class="section-title"><h2>第${lesson}课${record?.title?` · ${esc(record.title)}`:''}</h2><button class="btn" data-action="course-edit">${record?'编辑课文':'添加课文'}</button></div>
  <div class="button-row">${courseReadingLink(book,lesson)}${grammar}</div>
  ${record?.text?`<div class="course-text" lang="en">${esc(record.text)}</div>`:''}
  ${record?.translation?`<details><summary>中文参考</summary><div class="course-text">${esc(record.translation)}</div></details>`:''}
  ${record?.source?`<p class="subtle">资料版本或来源：${esc(record.source)}</p>`:''}</section>`;
}
