import { useEffect, useState } from "react";
import Header from "../components/Header";
import AddLinkForm from "../components/AddLinkForm";
import LinksTable from "../components/LinksTable";

export default function Home() {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load all links
  async function loadLinks() {
    setLoading(true);
    const res = await fetch("/api/links");
    const data = await res.json();
    setLinks(data);
    setLoading(false);
  }

  useEffect(() => {
    loadLinks();
  }, []);

  // Delete link handler
  async function handleDelete(code) {
    await fetch(`/api/links/${code}`, { method: "DELETE" });
    loadLinks();
  }

  return (
    <>
      <Header />

      <div className="max-w-3xl mx-auto px-4 mt-6">
        <AddLinkForm onAdd={loadLinks} />

        {loading ? (
          <p className="text-center py-10 text-gray-500">Loading...</p>
        ) : (
          <LinksTable links={links} onDelete={handleDelete} />
        )}
      </div>
    </>
  );
}
