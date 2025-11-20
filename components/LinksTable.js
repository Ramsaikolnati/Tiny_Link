export default function LinksTable({ links, onDelete }) {
  const copyToClipboard = (text) =>
    navigator.clipboard.writeText(text);

  return (
    <div className="overflow-x-auto bg-white shadow-md rounded-lg">
      <table className="min-w-full text-left">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 font-medium">Code</th>
            <th className="p-3 font-medium">Target URL</th>
            <th className="p-3 font-medium">Clicks</th>
            <th className="p-3 font-medium">Last Clicked</th>
            <th className="p-3 font-medium">Actions</th>
          </tr>
        </thead>

        <tbody>
          {links.map((link) => (
            <tr key={link.code} className="border-t">
              <td className="p-3 font-mono">{link.code}</td>

              <td className="p-3">
                <a
                  href={link.target_url}
                  target="_blank"
                  className="text-blue-600 hover:underline inline-block max-w-[250px] truncate"
                >
                  {link.target_url}
                </a>
              </td>

              <td className="p-3">{link.clicks}</td>

              <td className="p-3">
                {link.last_clicked
                  ? new Date(link.last_clicked).toLocaleString()
                  : "Never"}
              </td>

              <td className="p-3 flex gap-2">
                <button
                  onClick={() =>
                    copyToClipboard(
                      `${window.location.origin}/${link.code}`
                    )
                  }
                  className="text-blue-600 hover:underline"
                >
                  Copy
                </button>

                <button
                  onClick={() => onDelete(link.code)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {links.length === 0 && (
            <tr>
              <td colSpan="5" className="p-4 text-center text-gray-500">
                No links yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
