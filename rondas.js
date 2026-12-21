const learningRoundCount = 4;
const supportedRoundCount = 2;
const learningSessionKey = "discamus-aprender-v2:";

function startLearningRound(ids) {
  const order = shuffled(ids);
  if (order.length > 1 && order.every((id,index) => id === ids[index])) order.push(order.shift());
  return {order,pending:[...order],missed:[],unresolved:[],retry:false,feedback:null};
}

function newLearningSession(ids,mastered = false) {
  return {
    round:mastered ? learningRoundCount : 1,
    status:mastered ? "lesson-done" : "question",
    focus:null,
    work:mastered ? null : startLearningRound(ids)
  };
}

function learningRound(session) {
  return session.focus?.round ?? session.round;
}

function learningHasSupport(session) {
  return learningRound(session) <= supportedRoundCount;
}

function migrateLearningSession(session) {
  if (session.focus || session.round !== supportedRoundCount + 1
      || !["question","needs-focus"].includes(session.status)) return;
  const {work} = session;
  // Older sessions saved the first error of round three as a difficult word.
  if (work.retry || !work.unresolved.length) return;
  work.missed.push(...work.unresolved);
  work.unresolved = [];
  session.status = "question";
  settleLearningRound(session);
}

function storeLearningAnswer(session,correct,revealed) {
  const {work} = session;
  if (session.status !== "question" || !work.pending.length || work.feedback) return;
  work.feedback = {correct,revealed};
}

function advanceLearningQuestion(session) {
  const {work} = session;
  if (session.status !== "question" || !work.feedback) return;
  const id = work.pending.shift();
  if (!work.feedback.correct) {
    (work.retry ? work.unresolved : work.missed).push(id);
  }
  work.feedback = null;
  settleLearningRound(session);
}

function settleLearningRound(session) {
  const {work} = session;
  if (work.pending.length) return;
  if (work.missed.length) {
    work.pending = work.missed;
    work.missed = [];
    work.retry = true;
    return;
  }
  if (work.unresolved.length) {
    session.status = session.focus ? "focus-pending" : "needs-focus";
    return;
  }
  if (session.focus) {
    session.status = session.focus.round === learningRoundCount ? "focus-done" : "focus-round-done";
    return;
  }
  session.status = session.round === learningRoundCount ? "lesson-done" : "round-done";
}

function continueLearningSession(session,ids) {
  switch (session.status) {
    case "needs-focus": {
      const difficult = [...session.work.unresolved];
      session.focus = {ids:difficult,round:1,mainOrder:session.work.order};
      session.work = startLearningRound(difficult);
      break;
    }
    case "focus-pending": {
      const order = session.work.order;
      session.work = startLearningRound(session.work.unresolved);
      session.work.order = order;
      break;
    }
    case "focus-round-done":
      session.focus.round += 1;
      session.work = startLearningRound(session.focus.ids);
      break;
    case "focus-done":
      const mainOrder = session.focus.mainOrder ?? ids;
      const added = ids.filter(id => !mainOrder.includes(id));
      session.focus = null;
      session.work = {...session.work,order:[...ids],pending:added,retry:false};
      if (added.length) session.status = "question";
      settleLearningRound(session);
      return;
    case "round-done":
      session.round += 1;
      session.work = startLearningRound(ids);
      break;
    case "lesson-done":
      Object.assign(session,newLearningSession(ids));
      return;
    default:
      return;
  }
  session.status = "question";
}

function restoreLearningSession(saved,ids,retiredIds = [],addedIds = []) {
  if (saved?.status === "lesson-done") return isLearningSession(saved,ids) ? saved : null;
  const retired = new Set(retiredIds);
  const previousOrder = saved?.work?.order;
  if (!Array.isArray(previousOrder)) return null;
  const remainingRetired = previousOrder.filter(id => retired.has(id));
  const missing = addedIds.filter(id => !previousOrder.includes(id));
  if (isLearningSession(saved,ids)) {
    if (saved.focus && !saved.focus.mainOrder) {
      saved.focus.mainOrder = ids.filter(id => !missing.includes(id));
    }
    return saved;
  }
  const previousIds = [...ids.filter(id => !missing.includes(id)),...remainingRetired];
  if (!isLearningSession(saved,previousIds)) return null;

  const {work,focus} = saved;
  const keep = id => !retired.has(id);
  if (!keep(work.pending[0])) work.feedback = null;
  for (const key of ["order","pending","missed","unresolved"]) {
    work[key] = work[key].filter(keep);
  }

  if (focus) {
    focus.ids = focus.ids.filter(keep);
    focus.mainOrder = (focus.mainOrder ?? previousIds).filter(keep);
    if (!focus.ids.length) {
      saved.status = "focus-done";
      continueLearningSession(saved,ids);
      return saved;
    }
  } else if (missing.length) {
    work.order.push(...missing);
    work.pending.push(...missing);
    saved.status = "question";
  }

  if (saved.status === "question" && !work.pending.length
      || ["focus-pending","needs-focus"].includes(saved.status) && !work.unresolved.length) {
    settleLearningRound(saved);
  }
  return saved;
}

function learningRoundProgress(session) {
  const {work} = session;
  const pending = work.pending.length + work.missed.length + work.unresolved.length;
  return {correct:work.order.length - pending + Number(Boolean(work.feedback?.correct)),total:work.order.length};
}

function isLearningSession(value,ids) {
  const states = ["question","needs-focus","focus-pending","focus-round-done","focus-done","round-done","lesson-done"];
  const roundNumber = round => Number.isInteger(round) && round >= 1 && round <= learningRoundCount;
  const allowed = new Set(ids);
  const validList = list => Array.isArray(list) && new Set(list).size === list.length && list.every(id => allowed.has(id));
  if (!value || !roundNumber(value.round) || !states.includes(value.status)) return false;
  const {focus,work} = value;
  if (focus && (!roundNumber(focus.round) || !validList(focus.ids) || !focus.ids.length
      || (focus.mainOrder !== undefined && !validList(focus.mainOrder)))) return false;
  if (value.status.startsWith("focus-") !== Boolean(focus) && value.status !== "question") return false;
  if (value.status === "lesson-done") return value.round === learningRoundCount;
  if (!work || !validList(work.order) || !validList(work.pending) || !validList(work.missed) || !validList(work.unresolved)) return false;
  const expected = focus?.ids ?? ids;
  const remaining = [...work.pending,...work.missed,...work.unresolved];
  return work.order.length === expected.length && expected.every(id => work.order.includes(id))
    && validList(remaining) && remaining.every(id => work.order.includes(id))
    && (value.status !== "question" || work.pending.length > 0)
    && (!work.feedback || (value.status === "question"
      && typeof work.feedback.correct === "boolean" && typeof work.feedback.revealed === "boolean"));
}
