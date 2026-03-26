import { useState, useRef, useMemo } from 'react';
import Papa from 'papaparse';
import { Plus, Trash2, Upload, Search } from 'lucide-react';
import { useDNC, useAddDNC, useRemoveDNC } from '../../hooks/useDNC';
import { formatPhone, formatDate } from '../../lib/utils';
import Button from '../ui/Button';
import DataTable from '../ui/DataTable';

export default function DNCManager() {
  const [search, setSearch] = useState('');
  const [showAddInput, setShowAddInput] = useState(false);
  const [newPhone, setNewPhone] = useState('');
  const [newReason, setNewReason] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const fileInputRef = useRef(null);

  const { data: dncList, isLoading } = useDNC(search);
  const addDNC = useAddDNC();
  const removeDNC = useRemoveDNC();

  const phoneRegex = /^\+?1?\d{10,11}$/;

  function validatePhone(phone) {
    const cleaned = phone.replace(/[\s\-()]/g, '');
    return phoneRegex.test(cleaned);
  }

  function handleAddNumber() {
    const cleaned = newPhone.replace(/[\s\-()]/g, '');
    if (!validatePhone(cleaned)) {
      setPhoneError('Invalid phone format. Use 10-11 digits (e.g. 2125551234).');
      return;
    }
    setPhoneError('');
    addDNC.mutate(
      { phone: cleaned, reason: newReason || 'manual' },
      {
        onSuccess: () => {
          setNewPhone('');
          setNewReason('');
          setShowAddInput(false);
        },
      }
    );
  }

  function handleRemove(id, phone) {
    if (window.confirm(`Remove ${formatPhone(phone)} from DNC list?`)) {
      removeDNC.mutate(id);
    }
  }

  function handleCSVUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const rows = results.data;
        rows.forEach((row) => {
          const phone = row.phone || row.Phone || row.number || row.Number || '';
          const reason = row.reason || row.Reason || 'csv_import';
          const cleaned = phone.replace(/[\s\-()]/g, '');
          if (validatePhone(cleaned)) {
            addDNC.mutate({ phone: cleaned, reason });
          }
        });
      },
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  const columns = useMemo(
    () => [
      {
        accessorKey: 'phone',
        header: 'Phone',
        cell: ({ getValue }) => (
          <span className="font-mono text-text-primary">{formatPhone(getValue())}</span>
        ),
      },
      {
        accessorKey: 'reason',
        header: 'Reason',
        cell: ({ getValue }) => (
          <span className="text-text-secondary capitalize">{getValue() || '—'}</span>
        ),
      },
      {
        accessorKey: 'created_at',
        header: 'Date Added',
        cell: ({ getValue }) => (
          <span className="text-text-secondary">{formatDate(getValue())}</span>
        ),
      },
      {
        id: 'actions',
        header: 'Actions',
        enableSorting: false,
        cell: ({ row }) => (
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              handleRemove(row.original.id, row.original.phone);
            }}
            className="text-accent-red hover:text-accent-red/80"
          >
            <Trash2 size={14} />
          </Button>
        ),
      },
    ],
    []
  );

  return (
    <div className="space-y-4">
      {/* Header actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search phone numbers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-bg-tertiary border border-border-primary text-text-primary placeholder:text-text-secondary text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            onChange={handleCSVUpload}
            className="hidden"
          />
          <Button
            variant="secondary"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={14} />
            Bulk CSV
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowAddInput(!showAddInput)}
          >
            <Plus size={14} />
            Add Number
          </Button>
        </div>
      </div>

      {/* Add number form */}
      {showAddInput && (
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-3 p-4 rounded-lg bg-bg-tertiary border border-border-primary">
          <div className="flex-1 w-full sm:w-auto">
            <label className="block text-xs text-text-secondary mb-1">Phone Number</label>
            <input
              type="text"
              placeholder="2125551234"
              value={newPhone}
              onChange={(e) => {
                setNewPhone(e.target.value);
                setPhoneError('');
              }}
              className="w-full px-3 py-2 rounded-lg bg-bg-primary border border-border-primary text-text-primary placeholder:text-text-secondary text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
            />
            {phoneError && (
              <p className="text-xs text-accent-red mt-1">{phoneError}</p>
            )}
          </div>
          <div className="flex-1 w-full sm:w-auto">
            <label className="block text-xs text-text-secondary mb-1">Reason (optional)</label>
            <input
              type="text"
              placeholder="e.g. requested, complaint"
              value={newReason}
              onChange={(e) => setNewReason(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-bg-primary border border-border-primary text-text-primary placeholder:text-text-secondary text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
            />
          </div>
          <Button
            variant="primary"
            size="md"
            onClick={handleAddNumber}
            loading={addDNC.isPending}
          >
            Add to DNC
          </Button>
        </div>
      )}

      {/* Data table */}
      <div className="rounded-lg border border-border-primary bg-bg-secondary overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-text-secondary">Loading DNC list...</div>
        ) : (
          <DataTable
            data={dncList || []}
            columns={columns}
            pageSize={25}
            emptyTitle="No DNC numbers"
            emptyDescription="Your Do Not Call list is empty."
          />
        )}
      </div>
    </div>
  );
}
