// Learner progress. Pure functions over a plain object, so they're easy to test; store.js keeps
// the object in the browser's localStorage. Nothing ever leaves the learner's machine.

// A lesson's last step is its episode, which is also its test: reaching the pass mark on the
// episode's questions completes ("passes") the lesson.
export const XP = { step: 10, pass: 100 };

export function emptyProgress() {
  return { version: 1, path: null, name: "", sound: true, xp: 0, lessons: {} };
}

function lessonOf(state, id) {
  return state.lessons[id] || { steps: {}, passed: false, best: 0 };
}

// Record an episode's score. The best score is always kept; the lesson completes (with its XP,
// once) only when the score reaches the pass mark. Any saved spot inside the episode is cleared.
export function recordEpisode(state, lessonId, score, passMark) {
  const lesson = lessonOf(state, lessonId);
  const passed = score >= passMark;
  const firstPass = passed && !lesson.passed;
  const { episodeSpot, ...rest } = lesson;
  return {
    ...state,
    xp: state.xp + (firstPass ? XP.pass : 0),
    lessons: {
      ...state.lessons,
      [lessonId]: {
        ...rest,
        steps: passed ? { ...lesson.steps, episode: true } : lesson.steps,
        passed: lesson.passed || passed,
        best: Math.max(lesson.best || 0, score),
      },
    },
  };
}

// Where the learner is inside an episode, so closing the window doesn't lose it:
// { beat } while watching, or { q, correct } while answering. null clears it.
export function saveEpisodeSpot(state, lessonId, spot) {
  const lesson = lessonOf(state, lessonId);
  const { episodeSpot, ...rest } = lesson;
  return { ...state, lessons: { ...state.lessons, [lessonId]: spot ? { ...rest, episodeSpot: spot } : rest } };
}

export function completeStep(state, lessonId, step) {
  const lesson = lessonOf(state, lessonId);
  if (lesson.steps[step]) return state;
  return {
    ...state,
    xp: state.xp + XP.step,
    lessons: { ...state.lessons, [lessonId]: { ...lesson, steps: { ...lesson.steps, [step]: true } } },
  };
}

export function isPassed(state, lessonId) {
  return !!state.lessons[lessonId]?.passed;
}

function readyLessons(track) {
  return track.lessons.filter((l) => l.ready);
}

function trackDone(state, track) {
  return readyLessons(track).every((l) => isPassed(state, l.id));
}

// Basics is always open. "developer" learners start with Claude Code open too.
// Any other track opens once every ready lesson of the track before it is passed.
export function isTrackOpen(tracks, state, trackId) {
  const i = tracks.findIndex((t) => t.id === trackId);
  if (i <= 0) return i === 0;
  if (trackId === "claude-code" && state.path === "developer") return true;
  return trackDone(state, tracks[i - 1]) && isTrackOpen(tracks, state, tracks[i - 1].id);
}

// A lesson opens when its track is open and every earlier ready lesson in it is passed.
// Lessons that aren't written yet never block the ones after them. Ground a learner has already
// covered stays open: a lesson is open if they've passed it or any ready lesson after it in the
// course, so a new lesson added behind their progress is simply available, and never locks them out.
export function isLessonOpen(tracks, state, lessonId) {
  const order = tracks.flatMap((t) => t.lessons.filter((l) => l.ready).map((l) => l.id));
  const at = order.indexOf(lessonId);
  if (at >= 0 && order.slice(at).some((id) => isPassed(state, id))) return true;
  for (const [t, track] of tracks.entries()) {
    const at = track.lessons.findIndex((l) => l.id === lessonId);
    if (at < 0) continue;
    // A track the learner has already started (or gone past) stays open.
    const reached = tracks.slice(t).some((tr) => tr.lessons.some((l) => l.ready && isPassed(state, l.id)));
    if (!track.lessons[at].ready || !(reached || isTrackOpen(tracks, state, track.id))) return false;
    return track.lessons.slice(0, at).filter((l) => l.ready).every((l) => isPassed(state, l.id));
  }
  return false;
}

// The lesson to suggest next: the first open, ready lesson not yet passed, starting from the
// learner's chosen track.
export function nextLesson(tracks, state) {
  const order = state.path === "developer"
    ? [...tracks.filter((t) => t.id !== "basics"), tracks.find((t) => t.id === "basics")]
    : tracks;
  for (const track of order) {
    for (const lesson of track.lessons) {
      if (lesson.ready && !isPassed(state, lesson.id) && isLessonOpen(tracks, state, lesson.id)) {
        return { ...lesson, track: track.id };
      }
    }
  }
  return null;
}

export function lessonProgress(state, lessonId, stepIds) {
  const done = stepIds.filter((s) => state.lessons[lessonId]?.steps?.[s]).length;
  return done / stepIds.length;
}
