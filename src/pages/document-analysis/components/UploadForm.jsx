import React, { useRef } from 'react';
import Button from 'components/ui/Button';

const humanFileSize = (bytes) => {
  if (!bytes) return '0 Bytes';
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return (bytes / Math.pow(1024, i)).toFixed(2) + ' ' + ['Bytes', 'KB', 'MB', 'GB'][i];
};

export default function UploadForm({ onAnalyzeStart }) {
  const fileRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    const name = file.name;
    const size = file.size;
    const ext = '.' + name.split('.').pop().toLowerCase();
    const valid = ['.pdf', '.docx', '.doc', '.txt'];
    if (!valid.includes(ext)) {
      alert('Invalid file type. Please use PDF, DOCX, DOC, or TXT.');
      return;
    }
    if (size > 10 * 1024 * 1024) {
      alert('Maximum file size is 10MB');
      return;
    }

    onAnalyzeStart({ file, name, size });
  };

  const onChange = (e) => {
    const f = e.target.files && e.target.files[0];
    handleFile(f);
  };

  const onDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    handleFile(f);
  };

  return (
    <div className="card form-container glass-card p-6">
      <h2 className="text-xl font-semibold mb-2">Upload Document</h2>
      <p className="text-sm text-gray-600 mb-4">We support PDF, DOCX, and TXT files (max 10MB)</p>

      <div
        id="dropZone"
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDrop}
        className="file-upload-container rounded-lg border-2 border-dashed border-gray-200 p-6 text-center hover:border-primary transition-colors"
        style={{ cursor: 'pointer' }}
        onClick={() => fileRef.current && fileRef.current.click()}
      >
        <input
          ref={fileRef}
          id="documentFile"
          name="document"
          type="file"
          accept=".pdf,.docx,.doc,.txt"
          onChange={onChange}
          className="file-input"
          style={{ display: 'none' }}
        />
        <div className="upload-icon text-4xl mb-2">📁</div>
        <div className="upload-title font-medium text-lg">Choose a file or drag it here</div>
        <div className="upload-subtitle text-sm text-gray-500">Supported formats: PDF, DOCX, DOC, TXT</div>
      </div>

      <div className="mt-4">
        <label className="flex items-center gap-3 text-sm text-gray-700">
          <input className="h-4 w-4" type="checkbox" id="termsCheck" defaultChecked />
          <span>I consent to the processing of this document for analysis purposes</span>
        </label>
      </div>

      <div className="mt-4">
        <Button variant="default" size="default" fullWidth onClick={() => {
          const f = fileRef.current && fileRef.current.files && fileRef.current.files[0];
          handleFile(f);
        }}>
          Analyze Document
        </Button>
      </div>
    </div>
  );
}
