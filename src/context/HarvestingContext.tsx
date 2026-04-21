import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import { fetchCapitalGains } from '../api/capitalGains';
import { fetchHoldings } from '../api/holdings';
import type { CapitalGains, Holding } from '../types';
import { computeAfterHarvesting, computeGains } from '../utils/calculations';

interface HarvestingState {
  holdings: Holding[];
  capitalGains: CapitalGains | null;
  selectedIndices: Set<number>;
  loading: boolean;
  error: string | null;
}

type Action =
  | { type: 'LOAD_START' }
  | { type: 'LOAD_SUCCESS'; holdings: Holding[]; capitalGains: CapitalGains }
  | { type: 'LOAD_ERROR'; error: string }
  | { type: 'TOGGLE_HOLDING'; index: number }
  | { type: 'TOGGLE_ALL'; allSelected: boolean };

function reducer(state: HarvestingState, action: Action): HarvestingState {
  switch (action.type) {
    case 'LOAD_START':
      return { ...state, loading: true, error: null };
    case 'LOAD_SUCCESS':
      return {
        ...state,
        loading: false,
        holdings: action.holdings,
        capitalGains: action.capitalGains,
        selectedIndices: new Set(),
      };
    case 'LOAD_ERROR':
      return { ...state, loading: false, error: action.error };
    case 'TOGGLE_HOLDING': {
      const next = new Set(state.selectedIndices);
      if (next.has(action.index)) {
        next.delete(action.index);
      } else {
        next.add(action.index);
      }
      return { ...state, selectedIndices: next };
    }
    case 'TOGGLE_ALL': {
      if (action.allSelected) {
        return { ...state, selectedIndices: new Set() };
      }
      const all = new Set(state.holdings.map((_, i) => i));
      return { ...state, selectedIndices: all };
    }
    default:
      return state;
  }
}

interface HarvestingContextValue {
  state: HarvestingState;
  afterHarvestingGains: CapitalGains | null;
  savings: number;
  preGains: { stcgNet: number; ltcgNet: number; realisedGains: number } | null;
  afterGains: { stcgNet: number; ltcgNet: number; realisedGains: number } | null;
  toggleHolding: (index: number) => void;
  toggleAll: () => void;
}

const HarvestingContext = createContext<HarvestingContextValue | null>(null);

export function HarvestingProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    holdings: [],
    capitalGains: null,
    selectedIndices: new Set<number>(),
    loading: true,
    error: null,
  });

  useEffect(() => {
    dispatch({ type: 'LOAD_START' });
    Promise.all([fetchHoldings(), fetchCapitalGains()])
      .then(([holdings, capitalGains]) => {
        dispatch({ type: 'LOAD_SUCCESS', holdings, capitalGains });
      })
      .catch((err: Error) => {
        dispatch({ type: 'LOAD_ERROR', error: err.message || 'Failed to load data' });
      });
  }, []);

  const selectedHoldings = useMemo(
    () => state.holdings.filter((_, i) => state.selectedIndices.has(i)),
    [state.holdings, state.selectedIndices]
  );

  const afterHarvestingGains = useMemo(() => {
    if (!state.capitalGains) return null;
    return computeAfterHarvesting(state.capitalGains, selectedHoldings);
  }, [state.capitalGains, selectedHoldings]);

  const preGains = useMemo(
    () => (state.capitalGains ? computeGains(state.capitalGains) : null),
    [state.capitalGains]
  );

  const afterGains = useMemo(
    () => (afterHarvestingGains ? computeGains(afterHarvestingGains) : null),
    [afterHarvestingGains]
  );

  const savings = useMemo(() => {
    if (!preGains || !afterGains) return 0;
    const diff = preGains.realisedGains - afterGains.realisedGains;
    return diff > 0 ? diff : 0;
  }, [preGains, afterGains]);

  const toggleHolding = useCallback((index: number) => {
    dispatch({ type: 'TOGGLE_HOLDING', index });
  }, []);

  const toggleAll = useCallback(() => {
    const allSelected = state.selectedIndices.size === state.holdings.length && state.holdings.length > 0;
    dispatch({ type: 'TOGGLE_ALL', allSelected });
  }, [state.selectedIndices, state.holdings]);

  return (
    <HarvestingContext.Provider
      value={{ state, afterHarvestingGains, savings, preGains, afterGains, toggleHolding, toggleAll }}
    >
      {children}
    </HarvestingContext.Provider>
  );
}

export function useHarvesting() {
  const ctx = useContext(HarvestingContext);
  if (!ctx) throw new Error('useHarvesting must be used within HarvestingProvider');
  return ctx;
}
