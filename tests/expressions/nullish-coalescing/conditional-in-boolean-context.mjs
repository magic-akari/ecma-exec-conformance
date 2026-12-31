function choose(item) {
  return ((item == null ? null : item.ready) ?? true) ? "take" : "skip";
}

export default [choose(null), choose({ ready: false })];
