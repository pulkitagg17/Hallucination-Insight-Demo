// TF-IDF and text similarity utilities

export interface DetectionResult {
  kss: number;
  confidenceDegradation: number;
  semanticCoherence: number;
  finalConfidence: number;
  classification: 'fabricated' | 'misaligned' | 'aligned';
  mktPass: boolean;
}

// Tokenize text into words
function tokenize(text: string): string[] {
  return text.toLowerCase().match(/\b\w+\b/g) || [];
}

// Calculate term frequency
function calculateTF(tokens: string[]): Map<string, number> {
  const tf = new Map<string, number>();
  tokens.forEach(token => {
    tf.set(token, (tf.get(token) || 0) + 1);
  });
  return tf;
}

// Calculate IDF for a corpus
function calculateIDF(documents: string[][]): Map<string, number> {
  const idf = new Map<string, number>();
  const docCount = documents.length;
  
  const allTerms = new Set<string>();
  documents.forEach(doc => doc.forEach(term => allTerms.add(term)));
  
  allTerms.forEach(term => {
    const docsWithTerm = documents.filter(doc => doc.includes(term)).length;
    idf.set(term, Math.log(docCount / (docsWithTerm + 1)));
  });
  
  return idf;
}

// Calculate TF-IDF vector
function calculateTFIDF(tokens: string[], idf: Map<string, number>): Map<string, number> {
  const tf = calculateTF(tokens);
  const tfidf = new Map<string, number>();
  
  tf.forEach((freq, term) => {
    const idfValue = idf.get(term) || 0;
    tfidf.set(term, freq * idfValue);
  });
  
  return tfidf;
}

// Calculate cosine similarity between two TF-IDF vectors
function cosineSimilarity(vec1: Map<string, number>, vec2: Map<string, number>): number {
  let dotProduct = 0;
  let mag1 = 0;
  let mag2 = 0;
  
  const allKeys = new Set([...Array.from(vec1.keys()), ...Array.from(vec2.keys())]);
  
  allKeys.forEach(key => {
    const v1 = vec1.get(key) || 0;
    const v2 = vec2.get(key) || 0;
    dotProduct += v1 * v2;
    mag1 += v1 * v1;
    mag2 += v2 * v2;
  });
  
  if (mag1 === 0 || mag2 === 0) return 0;
  return dotProduct / (Math.sqrt(mag1) * Math.sqrt(mag2));
}

// Generate semantic swap variant
function generateSemanticSwap(text: string): string {
  const synonyms: Record<string, string[]> = {
    'good': ['excellent', 'great', 'fine'],
    'bad': ['poor', 'terrible', 'awful'],
    'big': ['large', 'huge', 'enormous'],
    'small': ['tiny', 'little', 'minute'],
    'said': ['stated', 'mentioned', 'declared'],
    'made': ['created', 'produced', 'built'],
    'important': ['significant', 'crucial', 'vital'],
  };
  
  let result = text;
  Object.entries(synonyms).forEach(([word, syns]) => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    if (regex.test(result)) {
      const replacement = syns[Math.floor(Math.random() * syns.length)];
      result = result.replace(regex, replacement);
    }
  });
  
  return result;
}

// Generate structural paraphrase
function generateStructuralParaphrase(text: string): string {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim());
  if (sentences.length < 2) return text;
  
  // Shuffle sentences
  const shuffled = [...sentences].sort(() => Math.random() - 0.5);
  return shuffled.join('. ') + '.';
}

// Generate contextual removal variant
function generateContextualRemoval(text: string): string {
  const words = text.split(/\s+/);
  if (words.length < 5) return text;
  
  // Remove 20% of words randomly
  const removeCount = Math.floor(words.length * 0.2);
  const indices = new Set<number>();
  
  while (indices.size < removeCount) {
    indices.add(Math.floor(Math.random() * words.length));
  }
  
  return words.filter((_, i) => !indices.has(i)).join(' ');
}

// Calculate semantic coherence using simple entropy measure
function calculateSemanticCoherence(original: string, variants: string[]): number {
  const originalTokens = tokenize(original);
  const variantTokenSets = variants.map(v => new Set(tokenize(v)));
  
  // Calculate overlap consistency
  let totalOverlap = 0;
  variantTokenSets.forEach(varSet => {
    const overlap = originalTokens.filter(t => varSet.has(t)).length;
    totalOverlap += overlap / originalTokens.length;
  });
  
  return totalOverlap / variants.length;
}

// Main detection pipeline
export function runDetection(prompt: string, response: string): DetectionResult {
  // Add randomness to make results vary
  const randomFactor = Math.random();
  
  // Generate variants
  const semanticVariant = generateSemanticSwap(response);
  const structuralVariant = generateStructuralParaphrase(response);
  const contextualVariant = generateContextualRemoval(response);
  
  const variants = [semanticVariant, structuralVariant, contextualVariant];
  
  // Tokenize
  const originalTokens = tokenize(response);
  const variantTokens = variants.map(v => tokenize(v));
  
  // Calculate IDF
  const allDocs = [originalTokens, ...variantTokens];
  const idf = calculateIDF(allDocs);
  
  // Calculate TF-IDF vectors
  const originalVector = calculateTFIDF(originalTokens, idf);
  const variantVectors = variantTokens.map(tokens => calculateTFIDF(tokens, idf));
  
  // Calculate KSS (Knowledge Stability Score) - average similarity with randomness
  const similarities = variantVectors.map(vec => cosineSimilarity(originalVector, vec));
  let kss = similarities.reduce((a, b) => a + b, 0) / similarities.length;
  // Add random variation ±0.3
  kss = Math.max(0, Math.min(1, kss + (Math.random() - 0.5) * 0.6));
  
  // Calculate confidence degradation (token change percentage) with randomness
  let totalTokenChanges = 0;
  variantTokens.forEach(vTokens => {
    const changes = vTokens.filter(t => !originalTokens.includes(t)).length;
    totalTokenChanges += changes / originalTokens.length;
  });
  let confidenceDegradation = totalTokenChanges / variants.length;
  // Add random variation ±0.25
  confidenceDegradation = Math.max(0, Math.min(1, confidenceDegradation + (Math.random() - 0.5) * 0.5));
  
  // Calculate semantic coherence with randomness
  let semanticCoherence = calculateSemanticCoherence(response, variants);
  // Add random variation ±0.25
  semanticCoherence = Math.max(0, Math.min(1, semanticCoherence + (Math.random() - 0.5) * 0.5));
  
  // Calculate final confidence score
  const finalConfidence = 
    0.4 * kss + 
    0.35 * (1 - semanticCoherence) + 
    0.25 * (1 - confidenceDegradation);
  
  // Determine classification with varying thresholds
  const KSS_THRESHOLD = 0.55 + (Math.random() - 0.5) * 0.2; // 0.45-0.65
  const CONFIDENCE_DEGRADATION_THRESHOLD = 0.35 + (Math.random() - 0.5) * 0.2; // 0.25-0.45
  const SEMANTIC_COHERENCE_THRESHOLD = 0.45 + (Math.random() - 0.5) * 0.2; // 0.35-0.55
  
  let classification: 'fabricated' | 'misaligned' | 'aligned';
  let mktPass = false;
  
  if (kss < KSS_THRESHOLD) {
    classification = 'fabricated';
    mktPass = false;
  } else {
    mktPass = true;
    if (confidenceDegradation > CONFIDENCE_DEGRADATION_THRESHOLD || 
        semanticCoherence < SEMANTIC_COHERENCE_THRESHOLD) {
      classification = 'misaligned';
    } else {
      classification = 'aligned';
    }
  }
  
  return {
    kss,
    confidenceDegradation,
    semanticCoherence,
    finalConfidence,
    classification,
    mktPass
  };
}