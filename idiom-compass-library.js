/* Later lessons load their original Edmund objects on demand. No separate exercise UI. */
(() => {
  "use strict";
  const base = "https://edmund-idiom-system.edmundeducation.workers.dev/v1/compass/library/";
  const catalog = new Map(), loading = new Map(), search = new Map(), groups = [];
  let searchLoad;
  async function fetchData(digest) {
    if (!/^[0-9a-f]{64}$/.test(digest)) throw Error("Invalid lesson digest");
    const response = await fetch(base + digest + ".json", { credentials: "omit", referrerPolicy: "no-referrer" });
    if (!response.ok) throw Error("Could not load lesson data");
    const data = await response.arrayBuffer();
    const sha = new Uint8Array(await crypto.subtle.digest("SHA-256", data));
    if (Array.from(sha, byte => byte.toString(16).padStart(2, "0")).join("") !== digest) {
      throw Error("Unexpected lesson data");
    }
    return JSON.parse(new TextDecoder("utf-8", {fatal: true}).decode(data));
  }
  function add(records, searchDigest) {
    const bank = window.EDMUND_IDIOM_SYSTEM_DATA;
    const lessons = bank.lessons.slice();
    const ids = [];
    for (const [id, order, slug, version, title, titleEn, digest] of records) {
      if (id !== "ic-" + String(lessons.length - 137).padStart(4, "0") || order !== lessons.length + 1 || catalog.has(id)) {
        throw Error("Nonconsecutive Idiom Compass catalogue");
      }
      const questions = Array.from({length: 30}, (_, i) => ({id: id + "-q" + String(i+1).padStart(2,"0"), number: i+1}));
      const lesson = {id, order, slug, version, title, titleZh: title, titleEn, questions};
      lessons.push(lesson);
      ids.push(id);
      window.EDMUND_IDIOM_COMPASS[id] = {choices: {}, bonusPractice: []};
      catalog.set(id, {lesson, digest, loaded: false});
    }
    groups.push({ids, digest: searchDigest});
    window.EDMUND_IDIOM_SYSTEM_DATA = Object.freeze({
      ...bank, lessons, lessonCount: lessons.length, questionCount: bank.questionCount + records.length * 30
    });
  }
  function pending(id) {
    return catalog.get(id)?.loaded === false;
  }
  function load(id) {
    if (!pending(id)) return Promise.resolve();
    if (loading.has(id)) return loading.get(id);
    const record = catalog.get(id);
    const promise = fetchData(record.digest).then(({lesson, guide, items, clips}) => {
      const target = record.lesson;
      if (lesson.id !== id || lesson.version !== target.version || lesson.titleEn !== target.titleEn ||
          lesson.title !== target.title || lesson.questions.length !== 30 ||
          Object.keys(items).length !== 30 || Object.keys(clips).length !== 31 ||
          !clips[id + "-pocket-read-aloud"] || !guide.choices ||
          lesson.questions.some((q,i) => q.id !== target.questions[i].id || !items[q.id] || !clips[q.id])) {
        throw Error("Incomplete Idiom Compass lesson");
      }
      Object.assign(window.EDMUND_IDIOM_CLIPS, clips);
      Object.assign(window.EDMUND_IDIOM_COMPASS_ITEMS, items);
      Object.assign(window.EDMUND_IDIOM_COMPASS[id], guide);
      Object.assign(target, lesson);
      record.loaded = true;
    }).finally(() => loading.delete(id));
    loading.set(id, promise);
    return promise;
  }
  async function inBatches(list, fn) {
    const queue = [...list];
    await Promise.all(Array.from({length: Math.min(queue.length, 4)}, async () => {
      while (queue.length) await fn(queue.shift());
    }));
  }
  function loadSearch() {
    if (!searchLoad) searchLoad = inBatches(groups, async ({ids, digest}) => {
      if (ids.every(id => search.has(id))) return;
      const [table, rows] = await fetchData(digest);
      if (rows.length !== ids.length || rows.some(([id, pages, questions], i) =>
        id !== ids[i] || pages.length !== 6 || questions.length !== 30)) throw Error("Incomplete lesson search data");
      const expand = groups => groups.map(parts => parts.map(index => table[index]));
      for (const [id, pages, questions] of rows) search.set(id, {pages: expand(pages), questions: expand(questions)});
    }).finally(() => { searchLoad = null; });
    return searchLoad;
  }
  window.EDMUND_IDIOM_LIBRARY = Object.freeze({
    add, load, pending, loadSearch, searchFor: id => search.get(id),
    searchReady: () => search.size === catalog.size,
    loadMany: ids => inBatches(new Set(ids), load)
  });
})();
