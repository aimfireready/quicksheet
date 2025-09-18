import { useState, useRef, useEffect } from 'react';

interface SpreadsheetCellProps {
  value: string;
  row: number;
  column: string;
  isSelected: boolean;
  onValueChange: (value: string) => void;
  onSelect: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  width: number;
}

export default function SpreadsheetCell({
  value,
  row,
  column,
  isSelected,
  onValueChange,
  onSelect,
  onKeyDown,
  width,
}: SpreadsheetCellProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setEditValue(value);
  }, [value]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleClick = () => {
    onSelect();
    setIsEditing(true);
  };

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    onValueChange(editValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      setIsEditing(false);
      onValueChange(editValue);
      onKeyDown(e);
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditValue(value);
    } else {
      onKeyDown(e);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    // Only allow alphanumeric characters and spaces
    if (/^[a-zA-Z0-9\s]*$/.test(newValue)) {
      setEditValue(newValue);
    }
  };

  return (
    <div 
      className={`border border-gray-300 position-relative ${isSelected ? 'border-primary border-2' : ''}`}
      style={{ 
        width: width + 'px', 
        minWidth: '80px',
        height: '32px',
        backgroundColor: isSelected ? 'hsl(210 100% 95%)' : 'white'
      }}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      data-testid={`cell-${column}${row}`}
    >
      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editValue}
          onChange={handleInputChange}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="border-0 w-100 h-100 px-2"
          style={{ outline: 'none', fontSize: '14px' }}
          data-testid={`input-${column}${row}`}
        />
      ) : (
        <div 
          className="px-2 py-1 h-100 d-flex align-items-center"
          style={{ fontSize: '14px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
          data-testid={`text-${column}${row}`}
        >
          {value}
        </div>
      )}
    </div>
  );
}