import { useState, useEffect } from 'react';
import SpreadsheetCell from './SpreadsheetCell';
import { getColumnLabel } from '@shared/schema';

interface SpreadsheetGridProps {
  cells: Record<string, { value: string; row: number; column: string }>;
  onCellChange: (cellKey: string, value: string) => void;
  rows?: number;
  columns?: number;
}

export default function SpreadsheetGrid({
  cells,
  onCellChange,
  rows = 20,
  columns = 10,
}: SpreadsheetGridProps) {
  const [selectedCell, setSelectedCell] = useState<string | null>('A1');
  const [columnWidths, setColumnWidths] = useState<Record<string, number>>({});

  // Calculate column widths based on content
  useEffect(() => {
    const newWidths: Record<string, number> = {};
    
    for (let col = 0; col < columns; col++) {
      const columnLabel = getColumnLabel(col);
      let maxWidth = 80; // Minimum width
      
      // Check all cells in this column
      for (let row = 1; row <= rows; row++) {
        const cellKey = `${columnLabel}${row}`;
        const cell = cells[cellKey];
        if (cell?.value) {
          // Estimate width based on character count (rough calculation)
          const estimatedWidth = Math.max(80, cell.value.length * 8 + 32);
          maxWidth = Math.max(maxWidth, estimatedWidth);
        }
      }
      
      newWidths[columnLabel] = Math.min(maxWidth, 200); // Max width limit
    }
    
    setColumnWidths(newWidths);
  }, [cells, rows, columns]);

  const handleCellSelect = (cellKey: string) => {
    setSelectedCell(cellKey);
  };

  const handleKeyDown = (e: React.KeyboardEvent, cellKey: string) => {
    // Parse cell key properly using regex (e.g., "A10" -> column="A", row=10)
    const match = /([A-Z]+)(\d+)/.exec(cellKey);
    if (!match) {
      console.error('Invalid cell key format:', cellKey);
      return;
    }
    
    const [, currentCol, currentRowStr] = match;
    const currentRow = parseInt(currentRowStr, 10);
    
    if (e.key === 'ArrowRight') {
      const nextColIndex = Math.min(columns - 1, getColumnIndex(currentCol) + 1);
      setSelectedCell(`${getColumnLabel(nextColIndex)}${currentRow}`);
    } else if (e.key === 'ArrowLeft') {
      const prevColIndex = Math.max(0, getColumnIndex(currentCol) - 1);
      setSelectedCell(`${getColumnLabel(prevColIndex)}${currentRow}`);
    } else if (e.key === 'ArrowDown') {
      const nextRow = Math.min(rows, currentRow + 1);
      setSelectedCell(`${currentCol}${nextRow}`);
    } else if (e.key === 'ArrowUp') {
      const prevRow = Math.max(1, currentRow - 1);
      setSelectedCell(`${currentCol}${prevRow}`);
    } else if (e.key === 'Enter') {
      const nextRow = Math.min(rows, currentRow + 1);
      setSelectedCell(`${currentCol}${nextRow}`);
    }
  };

  const getColumnIndex = (label: string): number => {
    let result = 0;
    for (let i = 0; i < label.length; i++) {
      result = result * 26 + (label.charCodeAt(i) - 64);
    }
    return result - 1;
  };

  return (
    <div className="spreadsheet-grid" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Header row with column labels */}
      <div className="d-flex">
        {/* Empty corner cell */}
        <div 
          className="border border-gray-300 bg-light d-flex align-items-center justify-content-center fw-semibold"
          style={{ width: '60px', height: '32px', fontSize: '12px' }}
        >
        </div>
        
        {/* Column headers */}
        {Array.from({ length: columns }, (_, col) => {
          const columnLabel = getColumnLabel(col);
          return (
            <div
              key={columnLabel}
              className="border border-gray-300 bg-light d-flex align-items-center justify-content-center fw-semibold"
              style={{ 
                width: (columnWidths[columnLabel] || 80) + 'px',
                height: '32px',
                fontSize: '12px',
                borderLeft: col === 0 ? '1px solid #dee2e6' : 'none'
              }}
              data-testid={`header-col-${columnLabel}`}
            >
              {columnLabel}
            </div>
          );
        })}
      </div>

      {/* Data rows */}
      {Array.from({ length: rows }, (_, row) => (
        <div key={row + 1} className="d-flex">
          {/* Row header */}
          <div 
            className="border border-gray-300 bg-light d-flex align-items-center justify-content-center fw-semibold"
            style={{ width: '60px', height: '32px', fontSize: '12px' }}
            data-testid={`header-row-${row + 1}`}
          >
            {row + 1}
          </div>
          
          {/* Cells in this row */}
          {Array.from({ length: columns }, (_, col) => {
            const columnLabel = getColumnLabel(col);
            const cellKey = `${columnLabel}${row + 1}`;
            const cell = cells[cellKey] || { value: '', row: row + 1, column: columnLabel };
            
            return (
              <SpreadsheetCell
                key={cellKey}
                value={cell.value}
                row={row + 1}
                column={columnLabel}
                isSelected={selectedCell === cellKey}
                onValueChange={(value) => onCellChange(cellKey, value)}
                onSelect={() => handleCellSelect(cellKey)}
                onKeyDown={(e) => handleKeyDown(e, cellKey)}
                width={columnWidths[columnLabel] || 80}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}