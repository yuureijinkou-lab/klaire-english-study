// Reference existing cards by ID so an edit, rating or favourite is shared between views.
const selections = {
  "nce3": {
    "出行与时间": [
      "cp-3-8-on-foot",
      "cp-3-10-on-board",
      "cp-3-11-go-through-customs",
      "cp-3-11-nothing-to-declare",
      "cp-3-20-take-off",
      "cp-3-25-on-the-way-to",
      "cp-3-37-run-on-time",
      "cp-3-37-miss-the-connection",
      "cp-3-60-ahead-of-time",
      "cp-3-60-at-the-last-minute"
    ],
    "交流与联系": [
      "cp-3-23-turn-down",
      "cp-3-24-keep-a-secret",
      "cp-3-26-in-response-to",
      "cp-3-29-make-fun-of",
      "cp-3-31-take-no-notice-of",
      "cp-3-36-lose-touch-with",
      "cp-3-45-draw-attention-to",
      "cp-3-49-be-willing-to",
      "cp-3-55-get-in-touch-with",
      "cp-3-56-keep-an-eye-on"
    ],
    "日常生活": [
      "cp-3-4-change-into",
      "cp-3-12-live-on",
      "cp-3-12-plenty-of",
      "cp-3-13-dress-up-as",
      "cp-3-18-on-display",
      "cp-3-26-a-free-sample",
      "cp-3-27-make-a-living",
      "cp-3-28-ask-for-a-discount",
      "cp-3-49-take-care-of",
      "cp-3-59-get-rid-of"
    ],
    "意外与变化": [
      "cp-3-15-get-stuck",
      "cp-3-16-go-missing",
      "cp-3-19-safe-and-sound",
      "cp-3-24-by-accident",
      "cp-3-30-turn-out-to-be",
      "cp-3-33-all-of-a-sudden",
      "cp-3-33-get-out-of-hand",
      "cp-3-34-come-across",
      "cp-3-35-by-mistake",
      "cp-3-36-by-chance"
    ],
    "学习与行动": [
      "cp-3-2-raise-money-for",
      "cp-3-5-check-the-facts",
      "cp-3-21-take-part-in",
      "cp-3-22-learn-by-heart",
      "cp-3-25-catch-up-with",
      "cp-3-32-search-for",
      "cp-3-38-keep-track-of",
      "cp-3-46-put-together",
      "cp-3-50-stick-to-a-plan",
      "cp-3-58-sort-out"
    ],
    "常用表达": [
      "cp-3-14-in-return-for",
      "cp-3-27-in-exchange-for",
      "cp-3-38-a-series-of",
      "cp-3-39-in-spite-of",
      "cp-3-41-put-up-with",
      "cp-3-51-in-the-long-run",
      "cp-3-52-be-supposed-to",
      "cp-3-52-in-fact",
      "cp-3-53-look-into",
      "cp-3-54-find-a-way-to"
    ]
  },
  "nce4": {
    "日常与交往": [
      "cp-4-1-leave-behind",
      "cp-4-6-play-fair",
      "cp-4-11-take-an-interest-in",
      "cp-4-12-open-an-account",
      "cp-4-19-fall-asleep",
      "cp-4-19-wake-up-from",
      "cp-4-28-put-someone-at-ease",
      "cp-4-46-take-up-a-hobby",
      "cp-4-46-switch-off",
      "cp-4-47-get-away-from"
    ],
    "原因与影响": [
      "cp-4-4-make-up-for",
      "cp-4-6-at-the-expense-of",
      "cp-4-7-rely-on",
      "cp-4-14-lead-to",
      "cp-4-17-as-a-result-of",
      "cp-4-25-have-an-effect-on",
      "cp-4-25-be-exposed-to",
      "cp-4-36-account-for",
      "cp-4-37-over-time",
      "cp-4-41-respond-to"
    ],
    "观点与比较": [
      "cp-4-1-throw-light-on",
      "cp-4-5-take-something-for-granted",
      "cp-4-5-in-the-eyes-of",
      "cp-4-21-be-based-on",
      "cp-4-31-from-different-angles",
      "cp-4-32-call-into-question",
      "cp-4-44-vary-from-place-to-place",
      "cp-4-44-be-familiar-with",
      "cp-4-45-in-comparison-with",
      "cp-4-45-as-far-as-we-know"
    ],
    "学习与表达": [
      "cp-4-9-gather-information",
      "cp-4-22-make-progress-in",
      "cp-4-22-put-something-into-practice",
      "cp-4-28-seek-advice",
      "cp-4-33-pass-on-knowledge",
      "cp-4-33-think-for-yourself",
      "cp-4-39-put-something-into-words",
      "cp-4-39-get-across",
      "cp-4-41-gain-the-trust-of",
      "cp-4-48-take-something-into-account"
    ],
    "工作与计划": [
      "cp-4-2-keep-something-under-control",
      "cp-4-8-meet-a-standard",
      "cp-4-8-in-accordance-with",
      "cp-4-10-set-up-a-company",
      "cp-4-10-keep-pace-with",
      "cp-4-12-on-behalf-of",
      "cp-4-36-cut-down-on",
      "cp-4-38-take-precautions",
      "cp-4-42-on-a-small-scale",
      "cp-4-43-in-an-attempt-to"
    ],
    "处境与变化": [
      "cp-4-16-give-way-to",
      "cp-4-17-spread-rapidly",
      "cp-4-20-in-small-amounts",
      "cp-4-24-appeal-to",
      "cp-4-26-in-the-course-of",
      "cp-4-32-in-the-face-of",
      "cp-4-34-fit-in-with",
      "cp-4-35-far-beyond",
      "cp-4-37-wear-out",
      "cp-4-40-at-regular-intervals"
    ]
  }
};
const topics = new Map();
for (const [page, groups] of Object.entries(selections)) {
  for (const [topic, ids] of Object.entries(groups)) {
    for (const id of ids) topics.set(id, {page,topic});
  }
}
export const isSelection = page => Object.prototype.hasOwnProperty.call(selections,page);
export function commonEntries(entries,page) {
  return entries.filter(card => card.module===page ||
    (card.module==='course-phrases' && topics.get(card.id)?.page===page));
}
export const commonTopic = (page,card) => {
  const match=topics.get(card.id);
  return match && match.page===page ? match.topic : undefined;
};
