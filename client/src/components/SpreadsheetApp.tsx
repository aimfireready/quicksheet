import { useState, useEffect } from 'react';
import SpreadsheetGrid from './SpreadsheetGrid';
import SpreadsheetToolbar from './SpreadsheetToolbar';

export default function SpreadsheetApp() {
  const [cells, setCells] = useState<Record<string, { value: string; row: number; column: string }>>({});
  const [title, setTitle] = useState('Untitled Spreadsheet');
  const [token, setToken] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | undefined>(undefined);

  // Generate or load spreadsheet token from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const urlToken = urlParams.get('id');
    
    if (urlToken) {
      setToken(urlToken);
      // Todo: Load spreadsheet data from server using token
      console.log('Loading spreadsheet with token:', urlToken);
      // For demo, load some sample data
      setCells({
        'A1': { value: 'Sample Data', row: 1, column: 'A' },
        'B1': { value: 'Loaded from URL', row: 1, column: 'B' },
      });
      setTitle('Shared Spreadsheet');
      setLastSaved(new Date());
    } else {
      // Generate new token for new spreadsheet
      const newToken = generateToken();
      setToken(newToken);
      // Update URL without refreshing page
      const newUrl = `${window.location.pathname}?id=${newToken}`;
      window.history.replaceState({}, '', newUrl);
      console.log('Generated new spreadsheet token:', newToken);
    }
  }, []);

  const generateToken = (): string => {
    return Math.random().toString(36).substring(2, 15) + 
           Math.random().toString(36).substring(2, 15);
  };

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
    
    // Mark as having unsaved changes
    setLastSaved(undefined);
  };

  const handleSave = async () => {
    setIsSaving(true);
    console.log('Saving spreadsheet...', { title, cells, token });
    
    try {
      // Todo: Implement actual save to server
      // await saveSpreadsheet({ title, cells, token });
      
      // Simulate save delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setLastSaved(new Date());
      console.log('Spreadsheet saved successfully');
    } catch (error) {
      console.error('Failed to save spreadsheet:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    setLastSaved(undefined); // Mark as having unsaved changes
  };

  return (
    <div className="d-flex flex-column" style={{ height: '100vh', fontFamily: 'Inter, sans-serif' }}>
      <SpreadsheetToolbar
        title={title}
        token={token}
        onTitleChange={handleTitleChange}
        onSave={handleSave}
        isSaving={isSaving}
        lastSaved={lastSaved}
      />
      
      <div className="flex-grow-1 overflow-auto bg-light p-3">
        <div className="bg-white border rounded shadow-sm">
          <SpreadsheetGrid
            cells={cells}
            onCellChange={handleCellChange}
            rows={25}
            columns={15}
          />
        </div>
      </div>
    </div>
  );
}