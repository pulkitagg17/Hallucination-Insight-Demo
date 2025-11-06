'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { ScoreVisualization } from '@/components/score-visualization';
import { DecisionPath } from '@/components/decision-path';
import { AboutModal } from '@/components/about-modal';
import { runDetection, DetectionResult } from '@/lib/detection';
import { EXAMPLE_PROMPTS } from '@/lib/examples';
import { AlertCircle, BookOpen, Download, Github, Mail } from 'lucide-react';

export default function Page() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  const handleRunDetection = () => {
    if (!prompt.trim() || !response.trim()) return;
    
    setIsRunning(true);
    // Simulate processing time for better UX
    setTimeout(() => {
      const detectionResult = runDetection(prompt, response);
      setResult(detectionResult);
      setIsRunning(false);
    }, 500);
  };

  const loadExample = (type: 'fabricated' | 'misaligned' | 'aligned') => {
    const example = EXAMPLE_PROMPTS.find(ex => ex.type === type);
    if (example) {
      setPrompt(example.prompt);
      setResponse(example.response);
      setResult(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">
              Hallucination Insight
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              An interactive demonstration of a two-stage hallucination detection framework 
              for large language models using Model Knowledge Test and Alignment Test
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Button onClick={() => setAboutOpen(true)} variant="outline" className="gap-2">
                <BookOpen className="w-4 h-4" />
                About / README
              </Button>
              <Button 
                onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
                className="gap-2"
              >
                Try Demo
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="demo">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Interactive Demo */}
          <div className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-serif">Interactive Detection</CardTitle>
                <CardDescription>
                  Enter a prompt and response, or use example scenarios
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Prompt
                  </label>
                  <Textarea
                    placeholder="Enter the prompt or question..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[100px] resize-none"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Model Response
                  </label>
                  <Textarea
                    placeholder="Enter the model's response..."
                    value={response}
                    onChange={(e) => setResponse(e.target.value)}
                    className="min-h-[150px] resize-none"
                  />
                </div>

                <Button
                  onClick={handleRunDetection}
                  disabled={!prompt.trim() || !response.trim() || isRunning}
                  className="w-full"
                  size="lg"
                >
                  {isRunning ? 'Running Detection...' : 'Run Detection'}
                </Button>
              </CardContent>
            </Card>

            {/* Example Prompts */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-serif">Example Scenarios</CardTitle>
                <CardDescription>
                  Click to auto-populate with pre-configured examples
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  onClick={() => loadExample('fabricated')}
                  variant="outline"
                  className="w-full justify-start gap-2 h-auto py-3"
                >
                  <Badge variant="destructive">Fabricated</Badge>
                  <span className="text-sm text-left">Historical fact with incorrect details</span>
                </Button>
                
                <Button
                  onClick={() => loadExample('misaligned')}
                  variant="outline"
                  className="w-full justify-start gap-2 h-auto py-3"
                >
                  <Badge className="bg-yellow-500">Misaligned</Badge>
                  <span className="text-sm text-left">Correct but inconsistent response</span>
                </Button>
                
                <Button
                  onClick={() => loadExample('aligned')}
                  variant="outline"
                  className="w-full justify-start gap-2 h-auto py-3"
                >
                  <Badge className="bg-green-500">Aligned</Badge>
                  <span className="text-sm text-left">Accurate and consistent response</span>
                </Button>
              </CardContent>
            </Card>

            {/* Results Visualization */}
            {result && (
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Detection Results</CardTitle>
                  <CardDescription>
                    Metric scores and classification
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ScoreVisualization
                    kss={result.kss}
                    confidenceDegradation={result.confidenceDegradation}
                    semanticCoherence={result.semanticCoherence}
                    finalConfidence={result.finalConfidence}
                    classification={result.classification}
                  />
                  
                  <div className="pt-4 border-t">
                    <DecisionPath
                      mktPass={result.mktPass}
                      classification={result.classification}
                    />
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Documentation */}
          <div className="space-y-6">
            {/* Flowchart Placeholder */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-serif">Detection Framework</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-100 rounded-lg p-8 text-center border-2 border-dashed border-gray-300">
                  <p className="text-gray-500 mb-2">Framework Flowchart</p>
                  <p className="text-sm text-gray-400">
                    MKT → Alignment Test → Classification
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* How It Works */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-serif">How It Works</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="mkt">
                    <AccordionTrigger className="text-left">
                      Model Knowledge Test (MKT)
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 space-y-2">
                      <p>
                        The MKT evaluates whether the model has genuine knowledge about the topic 
                        by generating semantic perturbations and measuring response stability.
                      </p>
                      <p className="text-sm">
                        <strong>Key Metric:</strong> Knowledge Stability Score (KSS) using TF-IDF 
                        cosine similarity. Responses with KSS below threshold are classified as fabricated.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="alignment">
                    <AccordionTrigger className="text-left">
                      Alignment Test
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 space-y-2">
                      <p>
                        For responses that pass MKT, the Alignment Test checks if the response 
                        maintains consistency under structural and contextual perturbations.
                      </p>
                      <p className="text-sm">
                        <strong>Key Metrics:</strong> Confidence Degradation and Semantic Coherence. 
                        High degradation or low coherence indicates misalignment.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="perturbations">
                    <AccordionTrigger className="text-left">
                      Synthetic Perturbations
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 space-y-2">
                      <p>Three types of perturbations are generated:</p>
                      <ul className="list-disc list-inside text-sm space-y-1 ml-2">
                        <li><strong>Semantic Swap:</strong> Replace words with synonyms</li>
                        <li><strong>Structural Paraphrase:</strong> Reorder sentences and clauses</li>
                        <li><strong>Contextual Removal:</strong> Remove portions of text</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            {/* Limitations */}
            <Card className="shadow-lg border-yellow-200 bg-yellow-50">
              <CardHeader>
                <CardTitle className="text-xl font-serif flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                  Limitations
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-700 space-y-2">
                <p>
                  This is a research prototype demonstrating the two-stage detection framework. 
                  The implementation uses simplified heuristics for perturbation generation and 
                  proxy metrics for score calculation.
                </p>
                <p>
                  Production systems would require more sophisticated NLP models, larger evaluation 
                  datasets, and domain-specific threshold tuning.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-600">
              © 2024 Hallucination Insight Research Demo
            </div>
            <div className="flex gap-4">
              <Button variant="ghost" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                Download Flowchart
              </Button>
              <Button variant="ghost" size="sm" className="gap-2">
                <Github className="w-4 h-4" />
                GitHub
              </Button>
              <Button variant="ghost" size="sm" className="gap-2">
                <Mail className="w-4 h-4" />
                Contact
              </Button>
            </div>
          </div>
        </div>
      </footer>

      <AboutModal open={aboutOpen} onOpenChange={setAboutOpen} />
    </div>
  );
}