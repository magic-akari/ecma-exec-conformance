const events = [];

function choose(primary, done, fallback) {
  if (primary)
    selected: {
      if (done) break selected;
    }
  else if (fallback)
    events.push("other");
}

choose(true, false, true);
events.push("between");
choose(false, false, true);
export default events;
