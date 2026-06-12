function parseTranscriptText(text) {
  const lines = text.split(/\r?\n/);
  const map = new Map();
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const separators = ['\t', '|', ';'];
    let parsed = null;
    for (const sep of separators) {
      const parts = line.split(sep).map(x => x.trim()).filter(Boolean);
      if (parts.length >= 3) {
        parsed = parts;
        break;
      }
    }
    if (!parsed) {
      const parts = line.split('||').map(x => x.trim()).filter(Boolean);
      if (parts.length === 2) {
        const left = parts[0].split(':').map(x => x.trim());
        if (left.length === 2) {
          parsed = [left[0], left[1], parts[1]];
        }
      }
    }
    if (parsed) {
      const name = parsed[0].replace(/\.wav$/i, '').toLowerCase();
      map.set(name, { transcript: parsed[1], translation: parsed.slice(2).join(' ') });
    }
  }
  return map;
}

export default parseTranscriptText;