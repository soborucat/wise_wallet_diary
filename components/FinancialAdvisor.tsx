import React, { useState, useCallback } from 'react';
import { getFinancialTip } from '../services/geminiService';
import LoadingSpinner from './LoadingSpinner';
import { LightBulbIcon } from './icons/LightBulbIcon';

const FinancialAdvisor: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [tip, setTip] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleGetTip = useCallback(async () => {
    if (!query.trim()) {
      setError('금융 팁을 얻고 싶은 주제를 입력해주세요.');
      return;
    }
    setIsLoading(true);
    setError('');
    setTip('');
    try {
      const fetchedTip = await getFinancialTip(query);
      setTip(fetchedTip);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.';
      setError(`금융 팁을 가져오는 데 실패했습니다: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [query]);
  
  const inputBaseClass = "w-full p-3 border border-base-300 rounded-lg shadow-sm focus:ring-2 focus:ring-secondary-focus focus:border-secondary-focus transition-colors duration-150 bg-base-100 resize-none";


  return (
    <div className="bg-base-100 p-6 rounded-xl shadow-card">
      <div className="flex items-center mb-4">
        <LightBulbIcon className="h-8 w-8 text-accent mr-3" />
        <h2 className="text-2xl font-semibold text-base-content">금융 건강 팁</h2>
      </div>
      <p className="text-sm text-neutral mb-4">
        선택한 주제에 대한 일반적인 금융 팁을 요청하세요 (예: "돈 절약하기", "초보자를 위한 예산 관리").
      </p>
      <div className="space-y-4">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="어떤 금융 주제에 대해 궁금하신가요?"
          rows={3}
          className={inputBaseClass}
          aria-label="금융 팁 주제 입력"
        />
        <button
          onClick={handleGetTip}
          disabled={isLoading || !process.env.API_KEY}
          className="w-full bg-secondary hover:bg-secondary-focus text-secondary-content font-semibold py-3 px-4 rounded-lg shadow-md transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-secondary-focus focus:ring-opacity-50 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading ? <LoadingSpinner /> : '팁 받기'}
        </button>
        {!process.env.API_KEY && (
            <p className="text-xs text-center text-amber-600 mt-2">
                참고: 금융 자문가 기능은 API_KEY 구성이 필요합니다.
            </p>
        )}
      </div>

      {error && <p className="mt-4 text-error bg-error-light p-3 rounded-md">{error}</p>}
      
      {tip && !isLoading && (
        <div className="mt-6 p-4 border border-base-300 rounded-lg bg-slate-50"> {/* slightly different background for tip */}
          <h3 className="font-semibold text-base-content mb-2">다음은 당신을 위한 팁입니다:</h3>
          <p className="text-neutral whitespace-pre-wrap">{tip}</p>
        </div>
      )}
    </div>
  );
};

export default FinancialAdvisor;