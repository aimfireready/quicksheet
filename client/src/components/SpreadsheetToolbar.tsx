import { useState } from 'react';

interface SpreadsheetToolbarProps {
  title: string;
  token: string;
  onTitleChange: (title: string) => void;
  onSave: () => void;
  isSaving: boolean;
  lastSaved?: Date;
}

export default function SpreadsheetToolbar({
  title,
  token,
  onTitleChange,
  onSave,
  isSaving,
  lastSaved,
}: SpreadsheetToolbarProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editTitle, setEditTitle] = useState(title);

  const handleTitleSubmit = () => {
    setIsEditingTitle(false);
    onTitleChange(editTitle);
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTitleSubmit();
    } else if (e.key === 'Escape') {
      setIsEditingTitle(false);
      setEditTitle(title);
    }
  };

  const copyShareLink = () => {
    const shareUrl = `${window.location.origin}?id=${token}`;
    navigator.clipboard.writeText(shareUrl);
    console.log('Share link copied to clipboard:', shareUrl);
  };

  return (
    <div className="border-bottom bg-white py-2 px-3">
      <div className="d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-3">
          {/* Spreadsheet Title */}
          {isEditingTitle ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleTitleSubmit}
              onKeyDown={handleTitleKeyDown}
              className="form-control form-control-sm border-0 bg-transparent fw-semibold"
              style={{ fontSize: '18px', width: 'auto', minWidth: '200px' }}
              autoFocus
              data-testid="input-title"
            />
          ) : (
            <h1 
              className="h5 mb-0 fw-semibold text-primary cursor-pointer"
              onClick={() => setIsEditingTitle(true)}
              style={{ cursor: 'pointer' }}
              data-testid="text-title"
            >
              {title}
            </h1>
          )}

          {/* Save Status */}
          <div className="d-flex align-items-center gap-2">
            {isSaving ? (
              <span className="text-muted small">
                <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                Saving...
              </span>
            ) : lastSaved ? (
              <span className="text-success small" data-testid="text-save-status">
                ✓ Saved {lastSaved.toLocaleTimeString()}
              </span>
            ) : (
              <span className="text-muted small">Unsaved changes</span>
            )}
          </div>
        </div>

        <div className="d-flex align-items-center gap-2">
          {/* Share URL Display */}
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted small">Share:</span>
            <code 
              className="bg-light px-2 py-1 rounded small text-truncate"
              style={{ maxWidth: '200px', cursor: 'pointer' }}
              onClick={copyShareLink}
              title={`${window.location.origin}?id=${token}`}
              data-testid="text-share-url"
            >
              ?id={token}
            </code>
          </div>

          {/* Save Button */}
          <button 
            className="btn btn-primary btn-sm"
            onClick={onSave}
            disabled={isSaving}
            data-testid="button-save"
          >
            {isSaving ? 'Saving...' : 'Save'}
          </button>

          {/* Share Button */}
          <button 
            className="btn btn-outline-secondary btn-sm"
            onClick={copyShareLink}
            data-testid="button-share"
          >
            Copy Link
          </button>
        </div>
      </div>
    </div>
  );
}