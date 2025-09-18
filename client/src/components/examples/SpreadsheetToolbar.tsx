import { useState } from 'react';
import SpreadsheetToolbar from '../SpreadsheetToolbar';

export default function SpreadsheetToolbarExample() {
  const [title, setTitle] = useState('Sample Spreadsheet');
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | undefined>(new Date());

  const handleSave = () => {
    setIsSaving(true);
    console.log('Saving spreadsheet...');
    // Simulate save delay
    setTimeout(() => {
      setIsSaving(false);
      setLastSaved(new Date());
      console.log('Spreadsheet saved successfully');
    }, 1000);
  };

  return (
    <div className="border rounded" style={{ width: '100%' }}>
      <SpreadsheetToolbar
        title={title}
        token="abc123def456"
        onTitleChange={setTitle}
        onSave={handleSave}
        isSaving={isSaving}
        lastSaved={lastSaved}
      />
    </div>
  );
}