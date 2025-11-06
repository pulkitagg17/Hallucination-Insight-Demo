interface DecisionPathProps {
  mktPass: boolean;
  classification: 'fabricated' | 'misaligned' | 'aligned';
}

export function DecisionPath({ mktPass, classification }: DecisionPathProps) {
  return (
    <div className="space-y-4 p-6 bg-gray-50 rounded-lg border border-gray-200">
      <h3 className="font-semibold text-lg text-gray-900">Decision Path</h3>
      
      <div className="space-y-3">
        {/* Model Knowledge Test */}
        <div className={`p-4 rounded-lg border-2 transition-all ${
          !mktPass 
            ? 'border-red-500 bg-red-50' 
            : 'border-green-500 bg-green-50'
        }`}>
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-900">Model Knowledge Test</span>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              !mktPass 
                ? 'bg-red-200 text-red-800' 
                : 'bg-green-200 text-green-800'
            }`}>
              {mktPass ? 'PASS' : 'FAIL'}
            </span>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex justify-center">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>

        {/* Alignment Test or Fabricated Result */}
        {!mktPass ? (
          <div className="p-4 rounded-lg border-2 border-red-500 bg-red-50">
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-900">Classification</span>
              <span className="px-3 py-1 rounded-full text-sm font-semibold bg-red-200 text-red-800">
                FABRICATED
              </span>
            </div>
          </div>
        ) : (
          <>
            <div className={`p-4 rounded-lg border-2 transition-all ${
              classification === 'aligned' 
                ? 'border-green-500 bg-green-50' 
                : 'border-yellow-500 bg-yellow-50'
            }`}>
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900">Alignment Test</span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  classification === 'aligned' 
                    ? 'bg-green-200 text-green-800' 
                    : 'bg-yellow-200 text-yellow-800'
                }`}>
                  {classification === 'aligned' ? 'PASS' : 'FAIL'}
                </span>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex justify-center">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>

            {/* Final Classification */}
            <div className={`p-4 rounded-lg border-2 ${
              classification === 'aligned' 
                ? 'border-green-500 bg-green-50' 
                : 'border-yellow-500 bg-yellow-50'
            }`}>
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900">Classification</span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  classification === 'aligned' 
                    ? 'bg-green-200 text-green-800' 
                    : 'bg-yellow-200 text-yellow-800'
                }`}>
                  {classification.toUpperCase()}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
