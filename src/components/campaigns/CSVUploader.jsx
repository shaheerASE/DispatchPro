import { useState, useRef, useCallback } from 'react';
import Papa from 'papaparse';
import { Upload, FileSpreadsheet, Check, AlertCircle } from 'lucide-react';
import Button from '../ui/Button';
import { cn } from '../../lib/utils';

const STATES = { idle: 'idle', parsing: 'parsing', preview: 'preview', error: 'error' };

export default function CSVUploader({ onUpload, dncPhones = new Set() }) {
  const [state, setState] = useState(STATES.idle);
  const [dragOver, setDragOver] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [parsedLeads, setParsedLeads] = useState([]);
  const [previewRows, setPreviewRows] = useState([]);
  const [stats, setStats] = useState({ valid: 0, duplicates: 0, dnc: 0 });
  const [headers, setHeaders] = useState([]);
  const fileInputRef = useRef(null);

  const processCSV = useCallback((file) => {
    setState(STATES.parsing);
    setErrorMsg('');

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete(results) {
        const { data, meta } = results;

        if (!data || data.length === 0) {
          setErrorMsg('CSV file is empty.');
          setState(STATES.error);
          return;
        }

        const fields = meta.fields || [];
        const phoneCol = fields.find(
          (f) => f.toLowerCase() === 'phone' || f.toLowerCase() === 'phone_number'
        );

        if (!phoneCol) {
          setErrorMsg('CSV must contain a "phone" or "phone_number" column.');
          setState(STATES.error);
          return;
        }

        const nameCol = fields.find((f) =>
          ['name', 'full_name', 'contact_name'].includes(f.toLowerCase())
        );
        const companyCol = fields.find((f) =>
          ['company', 'company_name', 'organization'].includes(f.toLowerCase())
        );

        const seen = new Set();
        let duplicates = 0;
        let dncCount = 0;
        const leads = [];

        for (const row of data) {
          const rawPhone = (row[phoneCol] || '').replace(/\D/g, '');
          if (!rawPhone || rawPhone.length < 10) continue;

          const phone = rawPhone.length === 11 && rawPhone.startsWith('1')
            ? rawPhone.slice(1)
            : rawPhone;

          if (seen.has(phone)) {
            duplicates++;
            continue;
          }
          seen.add(phone);

          if (dncPhones.has(phone) || dncPhones.has(`+1${phone}`)) {
            dncCount++;
            continue;
          }

          leads.push({
            phone,
            name: nameCol ? row[nameCol] || '' : '',
            company: companyCol ? row[companyCol] || '' : '',
          });
        }

        setHeaders(fields);
        setParsedLeads(leads);
        setPreviewRows(data.slice(0, 10));
        setStats({ valid: leads.length, duplicates, dnc: dncCount });
        setState(STATES.preview);
      },
      error(err) {
        setErrorMsg(`Parse error: ${err.message}`);
        setState(STATES.error);
      },
    });
  }, [dncPhones]);

  const handleFile = (file) => {
    if (!file) return;
    if (!file.name.endsWith('.csv')) {
      setErrorMsg('Only .csv files are accepted.');
      setState(STATES.error);
      return;
    }
    processCSV(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => setDragOver(false);

  const handleConfirm = () => {
    onUpload(parsedLeads);
  };

  const handleReset = () => {
    setState(STATES.idle);
    setParsedLeads([]);
    setPreviewRows([]);
    setStats({ valid: 0, duplicates: 0, dnc: 0 });
    setErrorMsg('');
    setHeaders([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  if (state === STATES.preview) {
    return (
      <div className="space-y-4">
        {/* Stats */}
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 text-sm text-accent-green">
            <Check size={15} />
            <span className="font-mono">{stats.valid}</span> valid numbers
          </div>
          {stats.duplicates > 0 && (
            <div className="flex items-center gap-1.5 text-sm text-accent-yellow">
              <AlertCircle size={15} />
              <span className="font-mono">{stats.duplicates}</span> duplicates removed
            </div>
          )}
          {stats.dnc > 0 && (
            <div className="flex items-center gap-1.5 text-sm text-accent-red">
              <AlertCircle size={15} />
              <span className="font-mono">{stats.dnc}</span> on DNC list
            </div>
          )}
        </div>

        {/* Preview table */}
        <div className="overflow-x-auto rounded-lg border border-border-primary">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border-primary bg-bg-tertiary">
                {headers.map((h) => (
                  <th key={h} className="px-3 py-2 text-left text-xs font-medium text-text-secondary uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {previewRows.map((row, i) => (
                <tr key={i} className="border-b border-border-primary/50">
                  {headers.map((h) => (
                    <td key={h} className="px-3 py-2 text-text-primary whitespace-nowrap">
                      {row[h] || '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {previewRows.length < parsedLeads.length && (
            <div className="px-3 py-2 text-xs text-text-secondary bg-bg-tertiary/50">
              Showing first 10 of {parsedLeads.length} rows
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button variant="primary" onClick={handleConfirm}>
            <Check size={15} />
            Confirm {stats.valid} Leads
          </Button>
          <Button variant="ghost" onClick={handleReset}>
            Upload Different File
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        className={cn(
          'flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-10 cursor-pointer transition-colors',
          'bg-bg-tertiary',
          dragOver
            ? 'border-accent-blue bg-accent-blue/10'
            : 'border-border-primary hover:border-text-secondary',
          state === STATES.parsing && 'pointer-events-none opacity-60'
        )}
      >
        {state === STATES.parsing ? (
          <>
            <FileSpreadsheet size={32} className="text-accent-blue animate-pulse" />
            <span className="text-sm text-text-secondary">Parsing CSV...</span>
          </>
        ) : (
          <>
            <Upload size={32} className="text-text-secondary" />
            <span className="text-sm text-text-secondary">
              Drag & drop a CSV file here, or click to browse
            </span>
            <span className="text-xs text-text-tertiary">.csv files only</span>
          </>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />
      </div>

      {state === STATES.error && (
        <div className="flex items-center gap-2 text-sm text-accent-red bg-accent-red/10 rounded-lg px-4 py-3">
          <AlertCircle size={16} />
          {errorMsg}
        </div>
      )}
    </div>
  );
}
