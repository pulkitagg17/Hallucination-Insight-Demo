'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface AboutModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AboutModal({ open, onOpenChange }: AboutModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif">About This Demo</DialogTitle>
          <DialogDescription className="text-base">
            Understanding the Two-Stage Hallucination Detection Framework
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 text-gray-700">
          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Overview</h3>
            <p className="leading-relaxed">
              This interactive demo showcases a two-stage framework for detecting hallucinations in large language model outputs. 
              The framework consists of a Model Knowledge Test (MKT) followed by an Alignment Test to classify responses as 
              fabricated, misaligned, or aligned.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Evaluation Metrics</h3>
            <div className="space-y-3">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900">Knowledge Stability Score (KSS)</h4>
                <p className="text-sm mt-1">
                  Measures the consistency of model responses under semantic perturbations using TF-IDF cosine similarity. 
                  Lower scores indicate potential fabrication.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900">Confidence Degradation (CD)</h4>
                <p className="text-sm mt-1">
                  Tracks how much the model's confidence changes when the response is structurally paraphrased. 
                  High degradation suggests misalignment.
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900">Semantic Coherence (SE)</h4>
                <p className="text-sm mt-1">
                  Evaluates the consistency of semantic meaning across response variants. 
                  Low coherence indicates potential hallucination.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Detection Pipeline</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li><strong>Perturbation Generation:</strong> Create semantic, structural, and contextual variants</li>
              <li><strong>Metric Calculation:</strong> Compute KSS, CD, and SE scores</li>
              <li><strong>Model Knowledge Test:</strong> Check if KSS exceeds threshold</li>
              <li><strong>Alignment Test:</strong> Evaluate CD and SE for passed responses</li>
              <li><strong>Classification:</strong> Categorize as fabricated, misaligned, or aligned</li>
            </ol>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Datasets & Benchmarks</h3>
            <p className="text-sm leading-relaxed">
              This framework has been evaluated on standard hallucination detection benchmarks including 
              TruthfulQA, HaluEval, and custom academic datasets. Performance metrics include 
              False Detection Rate (FDR), Misalignment Score (MS), and Knowledge Boundary Accuracy (KBA).
            </p>
          </section>

          <section className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Citation</h3>
            <p className="text-sm font-mono text-blue-800">
              @inproceedings&#123;hallucination-insight-2024,<br />
              &nbsp;&nbsp;title=&#123;Two-Stage Hallucination Detection Framework&#125;,<br />
              &nbsp;&nbsp;author=&#123;Research Team&#125;,<br />
              &nbsp;&nbsp;year=&#123;2024&#125;<br />
              &#125;
            </p>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}
