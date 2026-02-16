import { useState, useMemo } from 'react';
import type { BetStatus, SystemBetResult } from '@/domain/types.ts';
import { calculateSystemBet } from '@/domain/calculator.ts';

const DEFAULT_ODDS: number[] = [2, 2, 2, 2];
const DEFAULT_STATUS: BetStatus[] = [
  'correct',
  'correct',
  'correct',
  'correct',
];
const DEFAULT_STAKE = 100;

export const useSystemBet = () => {
  const [system, setSystemState] = useState('3/4');
  const [odds, setOdds] = useState<number[]>(DEFAULT_ODDS);
  const [statuses, setStatuses] = useState<BetStatus[]>(DEFAULT_STATUS);
  const [stake, setStake] = useState(DEFAULT_STAKE);
  const [result, setResult] = useState<SystemBetResult | null>(null);

  const setSystem = (newSystem: string) => {
    setResult(null);
    setOdds(DEFAULT_ODDS);
    setStake(DEFAULT_STAKE);
    setStatuses(DEFAULT_STATUS);
    setSystemState(newSystem);
  };

  const total = useMemo(() => {
    const [, t] = system.split('/').map(Number);
    return t;
  }, [system]);

  const paddedOdds = useMemo(() => {
    const next = [...odds];
    while (next.length < total) next.push(2);
    return next.slice(0, total);
  }, [odds, total]);

  const paddedStatuses = useMemo(() => {
    const next = [...statuses];
    while (next.length < total) next.push('correct');
    return next.slice(0, total);
  }, [statuses, total]);


  const handleCompute = () => {
    const [, total] = system.split("/").map(Number);

    const preparedOdds = [...odds];
    while (preparedOdds.length < total) preparedOdds.push(2);
    const finalOdds = preparedOdds.slice(0, total);

    const preparedStatuses = [...statuses];
    while (preparedStatuses.length < total)
      preparedStatuses.push("correct");
    const finalStatuses = preparedStatuses.slice(0, total);

    const res = calculateSystemBet({
      odds: finalOdds,
      statuses: finalStatuses,
      stake,
      system,
    });

    setResult({
      ...res,
      odds: finalOdds,
      statuses: finalStatuses,
    });
  };


  return {
    system,
    setSystem,
    odds: paddedOdds,
    setOdds,
    statuses: paddedStatuses,
    setStatuses,
    stake,
    setStake,
    result,
    handleCompute,
  };
};
