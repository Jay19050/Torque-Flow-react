import '../styles/admin.css';

/* columns: [{ key, header, variant?: 'num' | 'name', align?: 'right', render?: (row) => node }]
   getRowKey is required. `label` names the scroll region for assistive tech. */
function DataTable({ columns, rows, getRowKey, emptyMessage = 'No records found', label }) {
  if (!rows || rows.length === 0) {
    return <p className="tf-table-empty">{emptyMessage}</p>;
  }

  const scrollerProps = { className: 'tf-scroll-x', tabIndex: 0 };
  if (label) {
    scrollerProps.role = 'region';
    scrollerProps['aria-label'] = label;
  }

  return (
    <div {...scrollerProps}>
      <table className="tf-table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} style={c.align === 'right' ? { textAlign: 'right' } : undefined}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={getRowKey(row, i)}>
              {columns.map((c) => (
                <td
                  key={c.key}
                  className={c.variant ? `tf-td--${c.variant}` : undefined}
                  style={c.align === 'right' ? { textAlign: 'right' } : undefined}
                >
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
