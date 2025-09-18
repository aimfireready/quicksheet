import SpreadsheetCell from '../SpreadsheetCell';

export default function SpreadsheetCellExample() {
  return (
    <div className="p-3">
      <SpreadsheetCell
        value="Sample Data"
        row={1}
        column="A"
        isSelected={true}
        onValueChange={(value) => console.log('Cell value changed:', value)}
        onSelect={() => console.log('Cell selected')}
        onKeyDown={(e) => console.log('Key pressed:', e.key)}
        width={120}
      />
    </div>
  );
}