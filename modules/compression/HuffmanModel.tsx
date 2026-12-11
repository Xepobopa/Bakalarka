'use client';

import { useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { UiStrings } from '@/data/types';
import {
  buildInitialHuffmanNodes,
  extractHuffmanCodes,
  type HuffmanNode,
} from '@/lib/algorithms';
import { formatMessage } from '@/lib/format';

export interface HuffmanModelProps {
  dark: boolean;
  strings: UiStrings['huffman'];
}

const SAMPLE_PRESETS = ['BANANA', 'MISSISSIPPI', 'ABRACADABRA'] as const;

function formatBitUnit(count: number, strings: UiStrings['huffman']): string {
  if (count === 1) return strings.bitOne;
  if (count >= 2 && count <= 4) return strings.bitFew;
  return strings.bitMany;
}

export default function HuffmanModel({ dark, strings }: HuffmanModelProps) {
  const [word, setWord] = useState('BANANA');
  const [forest, setForest] = useState<HuffmanNode[]>(() => buildInitialHuffmanNodes('BANANA'));
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [feedbackWeights, setFeedbackWeights] = useState<[number, number] | null>(null);
  const nodeCounterRef = useRef(0);

  const activeWord = word || 'BANANA';

  const handleWordChange = (newWord: string) => {
    const valid = newWord.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 14);
    setWord(valid);
    setForest(buildInitialHuffmanNodes(valid || 'BANANA'));
    setSelectedIds([]);
    setFeedbackWeights(null);
  };

  const sortedForest = useMemo(
    () => [...forest].sort((a, b) => a.weight - b.weight),
    [forest]
  );

  const freqList = useMemo(() => buildInitialHuffmanNodes(activeWord), [activeWord]);
  const isComplete = forest.length === 1;

  const mergeNodes = (idA: string, idB: string) => {
    const nodeA = forest.find((n) => n.id === idA);
    const nodeB = forest.find((n) => n.id === idB);
    if (!nodeA || !nodeB) return;

    const [left, right] = nodeA.weight <= nodeB.weight ? [nodeA, nodeB] : [nodeB, nodeA];
    nodeCounterRef.current += 1;
    const merged: HuffmanNode = {
      id: `node-${nodeCounterRef.current}`,
      char: null,
      weight: left.weight + right.weight,
      left,
      right,
    };

    setForest([...forest.filter((n) => n.id !== idA && n.id !== idB), merged]);
    setSelectedIds([]);
    setFeedbackWeights(null);
  };

  const handleNodeClick = (node: HuffmanNode) => {
    if (isComplete) return;
    if (selectedIds.includes(node.id)) {
      setSelectedIds(selectedIds.filter((id) => id !== node.id));
      setFeedbackWeights(null);
      return;
    }

    const nextSelected = [...selectedIds, node.id];
    if (nextSelected.length < 2) {
      setSelectedIds(nextSelected);
      setFeedbackWeights(null);
      return;
    }

    const minTwo = [sortedForest[0].weight, sortedForest[1].weight];
    const pickedWeights = nextSelected
      .map((id) => forest.find((n) => n.id === id)?.weight ?? 0)
      .sort((a, b) => a - b);

    if (pickedWeights[0] === minTwo[0] && pickedWeights[1] === minTwo[1]) {
      mergeNodes(nextSelected[0], nextSelected[1]);
    } else {
      setFeedbackWeights([minTwo[0], minTwo[1]]);
      setSelectedIds([]);
    }
  };

  const handleAutoStep = () => {
    if (sortedForest.length >= 2) {
      mergeNodes(sortedForest[0].id, sortedForest[1].id);
    }
  };

  const codes = useMemo(
    () => (isComplete ? extractHuffmanCodes(forest[0]) : {}),
    [forest, isComplete]
  );
  const encodedBits = useMemo(
    () => (isComplete ? activeWord.split('').map((ch) => codes[ch] || '').join('') : ''),
    [activeWord, codes, isComplete]
  );
  const asciiBits = activeWord.length * 8;

  const lineStroke = dark ? '#55585E' : '#AFA99E';
  const nodeBg = dark ? '#242629' : '#F5F3EE';
  const leafBg = '#265C56';
  const nodeText = dark ? '#E4E2DC' : '#1E1F22';

  const renderTree = (node: HuffmanNode | null, x: number, y: number, dx: number) => {
    if (!node) return null;
    const childY = y + 64;
    return (
      <g key={node.id}>
        {node.left && (
          <>
            <line
              x1={x}
              y1={y}
              x2={x - dx}
              y2={childY}
              stroke={lineStroke}
              strokeWidth="1.5"
            />
            <rect
              x={x - dx / 2 - 8}
              y={(y + childY) / 2 - 8}
              width="16"
              height="16"
              rx="3"
              fill={nodeBg}
            />
            <text
              x={x - dx / 2}
              y={(y + childY) / 2 + 4}
              textAnchor="middle"
              className="font-mono text-[11px] font-bold"
              fill={dark ? '#6DB8AE' : '#265C56'}
            >
              0
            </text>
            {renderTree(node.left, x - dx, childY, Math.max(24, dx * 0.54))}
          </>
        )}
        {node.right && (
          <>
            <line
              x1={x}
              y1={y}
              x2={x + dx}
              y2={childY}
              stroke={lineStroke}
              strokeWidth="1.5"
            />
            <rect
              x={x + dx / 2 - 8}
              y={(y + childY) / 2 - 8}
              width="16"
              height="16"
              rx="3"
              fill={nodeBg}
            />
            <text
              x={x + dx / 2}
              y={(y + childY) / 2 + 4}
              textAnchor="middle"
              className="font-mono text-[11px] font-bold"
              fill={dark ? '#7BA4D4' : '#2C4A6E'}
            >
              1
            </text>
            {renderTree(node.right, x + dx, childY, Math.max(24, dx * 0.54))}
          </>
        )}

        <circle
          cx={x}
          cy={y}
          r={node.char ? 19 : 16}
          fill={node.char ? leafBg : nodeBg}
          stroke={node.char ? leafBg : lineStroke}
          strokeWidth="1.5"
        />
        {node.char ? (
          <>
            <text
              x={x}
              y={y - 2}
              textAnchor="middle"
              className="font-mono font-bold text-xs"
              fill="#FFFFFF"
            >
              {node.char}
            </text>
            <text
              x={x}
              y={y + 10}
              textAnchor="middle"
              className="font-mono text-[10px]"
              fill="#D4E8E5"
            >
              {node.weight}
            </text>
          </>
        ) : (
          <text
            x={x}
            y={y + 4}
            textAnchor="middle"
            className="font-mono font-semibold text-xs"
            fill={nodeText}
          >
            {node.weight}
          </text>
        )}
      </g>
    );
  };

  return (
    <div className="space-y-5">
      {/* Input + Presets + Frequency Table */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-recessed)]">
        <div className="md:col-span-5">
          <label className="block text-xs font-medium uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
            {strings.sampleTextLabel}
          </label>
          <input
            type="text"
            value={word}
            onChange={(e) => handleWordChange(e.target.value)}
            placeholder={strings.sampleTextPlaceholder}
            className="w-full px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--card)] focus:border-[var(--comp)] outline-none font-mono text-sm font-bold uppercase tracking-wider text-[var(--text)]"
          />
        </div>
        <div className="md:col-span-7 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handleWordChange(preset)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-mono font-medium border transition ${
                  activeWord === preset
                    ? 'bg-[var(--comp)] text-white border-[var(--comp)]'
                    : 'bg-[var(--card)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--comp)]'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs font-mono text-[var(--text-secondary)]">
            {freqList.map((f) => (
              <span
                key={f.char}
                className="px-2 py-0.5 rounded bg-[var(--card)] border border-[var(--border)]"
              >
                {f.char}:{f.weight}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Assembly or Completed Tree */}
      {!isComplete ? (
        <div className="p-5 rounded-lg border border-[var(--border)] bg-[var(--card)]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h4 className="text-sm font-semibold text-[var(--text)]">
                {formatMessage(strings.treeAssemblyHeader, { count: forest.length })}
              </h4>
              <p className="text-xs text-[var(--text-secondary)]">{strings.mergePrompt}</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleAutoStep}
                className="px-3 py-1.5 rounded-md border border-[var(--comp)] bg-[var(--comp-tint)] text-[var(--comp)] text-xs font-semibold hover:opacity-90"
              >
                {strings.autoStep}
              </button>
              <button
                type="button"
                onClick={() => handleWordChange(activeWord)}
                className="px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-recessed)] text-[var(--text-secondary)] text-xs font-medium flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> {strings.reset}
              </button>
            </div>
          </div>

          {feedbackWeights && (
            <div className="mb-4 px-3 py-2 rounded-md border border-[var(--error)]/40 bg-[var(--error)]/10 text-[var(--error)] text-xs">
              {formatMessage(strings.mergeError, { a: feedbackWeights[0], b: feedbackWeights[1] })}
            </div>
          )}

          <div className="flex flex-wrap gap-3 justify-center py-6 rounded-md border border-dashed border-[var(--border)] bg-[var(--surface-recessed)]">
            {sortedForest.map((node) => {
              const isSelected = selectedIds.includes(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleNodeClick(node)}
                  className={`flex flex-col items-center justify-center w-20 h-20 rounded-lg border transition ${
                    isSelected
                      ? 'bg-[var(--comp)] border-[var(--comp)] text-white'
                      : 'bg-[var(--card)] border-[var(--border)] hover:border-[var(--comp)] text-[var(--text)]'
                  }`}
                >
                  <span className="font-mono text-sm font-bold">
                    {node.char || strings.nodeLabel}
                  </span>
                  <span
                    className={`text-xs font-mono mt-1 ${
                      isSelected ? 'opacity-90' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {strings.weightPrefix} {node.weight}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 p-4 rounded-lg border border-[var(--border)] bg-[var(--card)] overflow-x-auto">
            <div className="flex items-center justify-between mb-2 text-xs">
              <span className="font-medium uppercase tracking-wider text-[var(--comp)]">
                {strings.treeTitle}
              </span>
              <button
                type="button"
                onClick={() => handleWordChange(activeWord)}
                className="text-[var(--text-muted)] hover:text-[var(--text)] flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> {strings.rebuild}
              </button>
            </div>
            <svg width="450" height="280" viewBox="0 0 450 280" className="mx-auto max-w-full h-auto">
              {renderTree(forest[0], 225, 30, 102)}
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--card)]">
              <div className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                {strings.prefixCodebook}
              </div>
              <div className="space-y-1.5">
                {Object.entries(codes)
                  .sort((a, b) => a[1].length - b[1].length)
                  .map(([ch, code]) => (
                    <div
                      key={ch}
                      className="flex items-center justify-between px-3 py-1.5 rounded bg-[var(--surface-recessed)] font-mono text-xs"
                    >
                      <span className="font-bold text-[var(--text)]">{ch}</span>
                      <span className="font-bold text-[var(--comp)] tracking-wider">{code}</span>
                      <span className="text-[var(--text-muted)]">
                        {code.length} {formatBitUnit(code.length, strings)}
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--comp-tint)] space-y-2">
              <div className="text-xs font-medium uppercase tracking-wider text-[var(--comp)]">
                {formatMessage(strings.encodedBitstream, {
                  encoded: encodedBits.length,
                  ascii: asciiBits,
                })}
              </div>
              <div className="font-mono text-xs p-2.5 rounded bg-[var(--card)] border border-[var(--border)] break-all text-[var(--text)]">
                {encodedBits}
              </div>
              <div className="text-xs font-semibold text-[var(--comp)]">
                {formatMessage(strings.smallerThanAscii, {
                  percent: Math.round(((asciiBits - encodedBits.length) / asciiBits) * 100),
                })}
              </div>
              <p className="text-xs text-[var(--text-muted)]">{strings.comparisonNote}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
