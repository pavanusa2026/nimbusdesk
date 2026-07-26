import { kb, sensitivePatterns } from './data';

export function retrieve(question) {
  const q = question.toLowerCase();
  const isSensitive = sensitivePatterns.some(p => q.includes(p));

  let best = null, bestScore = 0;
  kb.forEach(article => {
    let hits = 0;
    article.keywords.forEach(k => { if(q.includes(k)) hits++; });
    // light scoring: reward proportion of matched keywords + a base for any match
    const score = hits === 0 ? 0 : (hits / article.keywords.length) * 60 + Math.min(hits * 12, 40);
    if(score > bestScore){ bestScore = score; best = article; }
  });

  if(!best){
    return { article: null, confidence: 22 + Math.round(Math.random()*8), sensitive: isSensitive };
  }

  let confidence = Math.min(97, Math.round(bestScore + 15 + Math.random()*6));
  if(isSensitive) confidence = Math.min(confidence, 58);

  return { article: best, confidence, sensitive: isSensitive };
}
