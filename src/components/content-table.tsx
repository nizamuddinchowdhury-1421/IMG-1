export function ContentTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: string[];
  rows: string[][];
}) {
  return (
    <figure className="overflow-x-auto rounded-lg bg-elevated/60 shadow-[var(--shadow-border)]">
      <figcaption className="px-4 pt-3 text-xs font-medium uppercase tracking-wider text-subtle">
        {caption}
      </figcaption>
      <table className="mt-2 w-full min-w-[28rem] text-left text-sm">
        <thead>
          <tr className="border-b border-border text-muted">
            {headers.map((h) => (
              <th key={h || "empty"} className="px-4 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border/60 last:border-0">
              {row.map((cell, j) => (
                <td
                  key={`${i}-${j}`}
                  className={
                    j === 0
                      ? "px-4 py-2.5 font-medium text-fg"
                      : "px-4 py-2.5 text-muted"
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
