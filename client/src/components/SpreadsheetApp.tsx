import { useState, useEffect } from 'react';
import SpreadsheetGrid from './SpreadsheetGrid';
import SpreadsheetToolbar from './SpreadsheetToolbar';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

interface SpreadsheetData {
  id: string;
  token: string;
  title: string;
  cells: Record<string, { value: string; row: number; column: string }>;
}

export default function SpreadsheetApp() {
  const [cells, setCells] = useState<Record<string, { value: string; row: number; column: string }>>({});
  const [title, setTitle] = useState('Untitled Spreadsheet');
  const [token, setToken] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [lastSaved, setLastSaved] = useState<Date | undefined>(undefined);
  const [error, setError] = useState<string>('');

  // Generate or load spreadsheet token from URL
  useEffect(() => {
    const initializeSpreadsheet = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const urlToken = urlParams.get('id');
      
      if (urlToken) {
        // Load existing spreadsheet
        await loadSpreadsheet(urlToken);
      } else {
        // Create new spreadsheet
        await createNewSpreadsheet();
      }
      
      setIsLoading(false);
    };

    initializeSpreadsheet();
  }, []);

  const loadSpreadsheet = async (spreadsheetToken: string) => {
    try {
      setError('');
      const response = await fetch(`/api/spreadsheets/${spreadsheetToken}`);
      const result: ApiResponse<SpreadsheetData> = await response.json();
      
      if (result.success && result.data) {
        setToken(result.data.token);
        setTitle(result.data.title);
        setCells(result.data.cells);
        setLastSaved(new Date());
        console.log('Loaded spreadsheet:', result.data.title);
      } else {
        setError(result.error || 'Failed to load spreadsheet');
        // If spreadsheet not found, create new one
        if (response.status === 404) {
          await createNewSpreadsheet();
        }
      }
    } catch (error) {
      console.error('Error loading spreadsheet:', error);
      setError('Failed to load spreadsheet');
      await createNewSpreadsheet();
    }
  };

  const createNewSpreadsheet = async () => {
    try {
      const response = await fetch('/api/spreadsheets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: 'Untitled Spreadsheet',
          cells: {}
        }),
      });
      
      const result: ApiResponse<SpreadsheetData> = await response.json();
      
      if (result.success && result.data) {
        setToken(result.data.token);
        setTitle(result.data.title);
        setCells(result.data.cells);
        
        // Update URL without refreshing page
        const newUrl = `${window.location.pathname}?id=${result.data.token}`;
        window.history.replaceState({}, '', newUrl);
        
        console.log('Created new spreadsheet with token:', result.data.token);
      } else {
        setError(result.error || 'Failed to create spreadsheet');
      }
    } catch (error) {
      console.error('Error creating spreadsheet:', error);
      setError('Failed to create spreadsheet');
    }
  };

  const handleCellChange = (cellKey: string, value: string) => {
    console.log('Cell changed:', cellKey, value);
    
    // Parse cell key properly using regex (e.g., "A10" -> column="A", row=10)
    const match = /([A-Z]+)(\d+)/.exec(cellKey);
    if (!match) {
      console.error('Invalid cell key format:', cellKey);
      return;
    }
    
    const [, column, rowStr] = match;
    const row = parseInt(rowStr, 10);
    
    setCells(prev => ({
      ...prev,
      [cellKey]: { 
        value, 
        row, 
        column 
      }
    }));
    
    // Mark as having unsaved changes
    setLastSaved(undefined);
  };

  const handleSave = async () => {
    if (!token) {
      setError('No spreadsheet token available');
      return;
    }

    setIsSaving(true);
    setError('');
    
    try {
      const response = await fetch(`/api/spreadsheets/${token}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          cells,
        }),
      });
      
      const result: ApiResponse<SpreadsheetData> = await response.json();
      
      if (result.success) {
        setLastSaved(new Date());
        console.log('Spreadsheet saved successfully');
      } else {
        setError(result.error || 'Failed to save spreadsheet');
      }
    } catch (error) {
      console.error('Failed to save spreadsheet:', error);
      setError('Failed to save spreadsheet');
    } finally {
      setIsSaving(false);
    }
  };

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    setLastSaved(undefined); // Mark as having unsaved changes
  };

  if (isLoading) {
    return (
      <div className="d-flex align-items-center justify-content-center min-vh-100">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading spreadsheet...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column" style={{ height: '100vh', fontFamily: 'Inter, sans-serif' }}>
      {error && (
        <div className="alert alert-danger alert-dismissible m-2" role="alert">
          {error}
          <button 
            type="button" 
            className="btn-close" 
            onClick={() => setError('')}
            aria-label="Close"
          ></button>
        </div>
      )}
      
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