import { useState } from 'react';
import SpreadsheetGrid from '../SpreadsheetGrid';

export default function SpreadsheetGridExample() {
  // Todo: remove mock functionality
  const [cells, setCells] = useState({
    'A1': { value: 'Name', row: 1, column: 'A' },
    'B1': { value: 'Age', row: 1, column: 'B' },
    'C1': { value: 'Department', row: 1, column: 'C' },
    'A2': { value: 'John Doe', row: 2, column: 'A' },
    'B2': { value: '25', row: 2, column: 'B' },
    'C2': { value: 'Engineering', row: 2, column: 'C' },
    'A3': { value: 'Jane Smith', row: 3, column: 'A' },
    'B3': { value: '30', row: 3, column: 'B' },
    'C3': { value: 'Marketing', row: 3, column: 'C' },
  });

  const handleCellChange = (cellKey: string, value: string) => {
    console.log('Cell changed:', cellKey, value);
    setCells(prev => ({
      ...prev,
      [cellKey]: { 
        value, 
        row: parseInt(cellKey.slice(-1)), 
        column: cellKey.slice(0, -1) 
      }
    }));
  };

  return (
    <div className="p-3" style={{ maxWidth: '100%', overflow: 'auto' }}>
      <SpreadsheetGrid
        cells={cells}
        onCellChange={handleCellChange}
        rows={15}
        columns={8}
      />
    </div>
  );
}