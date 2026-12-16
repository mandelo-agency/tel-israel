import { useState } from 'react';
import { Button, Field, Flex, Modal, Typography } from '@strapi/design-system';
import { useAuth, useFetchClient } from '@strapi/strapi/admin';
import { useLocation } from 'react-router-dom';
import { isRedirectAdministrator, MAX_CSV_BYTES, REDIRECT_UID } from '../redirects/csv';

const ENDPOINT = '/redirect-transfer';
type Preview = { ready: number; skipped: number; issues: { line: number; message: string }[]; fingerprint: string };

export function RedirectCsvAction() {
  const { pathname } = useLocation();
  const allowed = useAuth('RedirectCsvAction', state => isRedirectAdministrator(state.user));
  return allowed && pathname.endsWith(`/collection-types/${REDIRECT_UID}`) ? <RedirectCsvDialog /> : null;
}

function RedirectCsvDialog() {
  const client = useFetchClient();
  const [file, setFile] = useState<File>();
  const [preview, setPreview] = useState<Preview>();
  const [created, setCreated] = useState<number>();
  const [busy, setBusy] = useState<'check' | 'import' | 'export'>();
  const [error, setError] = useState('');

  async function run(action: NonNullable<typeof busy>) {
    setBusy(action);
    setError('');
    try {
      if (action === 'export') {
        const { data } = await client.get(`${ENDPOINT}/export`);
        const href = URL.createObjectURL(new Blob([data.data.csv], { type: 'text/csv;charset=utf-8' }));
        const link = document.createElement('a');
        link.href = href;
        link.download = 'redirects.csv';
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(href), 1000);
        return;
      }
      if (!file) return;
      if (file.size > MAX_CSV_BYTES) throw new Error('Use a CSV file under 512 KB.');
      const csv = await file.text();
      if (action === 'check') {
        setPreview(undefined);
        setCreated(undefined);
        const { data } = await client.post(`${ENDPOINT}/preview`, { csv });
        setPreview(data.data);
      } else if (preview?.ready) {
        const { data } = await client.post(`${ENDPOINT}/import`, { csv, fingerprint: preview.fingerprint });
        setPreview(undefined);
        setCreated(data.data.created);
      }
    } catch (e) {
      if (action === 'import') setPreview(undefined);
      const failure = e as { response?: { data?: { error?: { message?: string } } }; message?: string };
      setError(failure.response?.data?.error?.message ?? failure.message ?? 'Could not transfer redirects. Try again.');
    } finally {
      setBusy(undefined);
    }
  }

  return <Modal.Root>
    <Modal.Trigger><Button type="button" variant="secondary" size="S">Import or export CSV</Button></Modal.Trigger>
    <Modal.Content>
      <Modal.Header><Modal.Title>Redirects CSV</Modal.Title></Modal.Header>
      <Modal.Body>
        <Flex direction="column" alignItems="stretch" gap={4}>
          <Typography tag="p">Check a CSV before saving new redirects as drafts. Use relative paths for pages on this site. Rows with errors are skipped.</Typography>
          <Field.Root name="redirects-csv" hint="Use the columns from, to, statusCode and host. Only from and to are required. Up to 1,000 rows and 512 KB.">
            <Field.Label>CSV file</Field.Label>
            <Field.Input type="file" accept=".csv,text/csv" disabled={!!busy} onChange={e => {
              setFile((e.target as HTMLInputElement).files?.[0]); setPreview(undefined); setCreated(undefined); setError('');
            }} />
            <Field.Hint />
          </Field.Root>
          {error && <Typography tag="p" textColor="danger600" role="alert">{error}</Typography>}
          {preview && <Flex direction="column" alignItems="stretch" gap={2} aria-live="polite">
            <Typography fontWeight="bold">{preview.ready} ready · {preview.skipped} duplicates · {preview.issues.length} with errors</Typography>
            {preview.issues.slice(0, 20).map(issue => <Typography key={issue.line} tag="p" textColor="danger600">Line {issue.line}. {issue.message}</Typography>)}
            {preview.issues.length > 20 && <Typography tag="p">Showing the first 20 errors.</Typography>}
          </Flex>}
          {created !== undefined && <Flex gap={3} aria-live="polite">
            <Typography tag="p" fontWeight="bold">{created} redirect drafts saved. Publish them when ready.</Typography>
            <Button type="button" variant="tertiary" size="S" onClick={() => window.location.reload()}>Reload list</Button>
          </Flex>}
          <Flex gap={2}>
            <Button type="button" variant="secondary" disabled={!!busy} loading={busy === 'export'} onClick={() => void run('export')}>Export CSV</Button>
            <Typography variant="pi">Includes the latest saved values and drafts.</Typography>
          </Flex>
        </Flex>
      </Modal.Body>
      <Modal.Footer>
        <Modal.Close><Button type="button" variant="tertiary">Close</Button></Modal.Close>
        <Flex gap={2}>
          <Button type="button" variant="secondary" disabled={!file || !!busy} loading={busy === 'check'} onClick={() => void run('check')}>Check CSV</Button>
          <Button type="button" disabled={!preview?.ready || !!busy} loading={busy === 'import'} onClick={() => void run('import')}>Save drafts</Button>
        </Flex>
      </Modal.Footer>
    </Modal.Content>
  </Modal.Root>;
}
