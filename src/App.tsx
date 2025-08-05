import { useState } from "react";
import type { Link } from "./types/Link";
import LinkForm from "./components/LinkForm";

export default function App() {
  const [links, setLinks] = useState<Link[]>([]);
  const [editingLink, setEditingLink] = useState<Link | null>(null);

  const handleAddLink = (link: Link) => {
    setLinks((prev) => [...prev, link]);
  };

  const handleDelete = (title: string) => {
    setLinks((links) => links.filter((link) => link.title !== title));
  };

  const handleUpdateLink = (updated: Link) => {
    setLinks((prevLinks) =>
      prevLinks.map((link) =>
        link.title === updated.title ? updated : link
      )
    );
    setEditingLink(null);
  };

  return (
    <div>
      <h1>Link Manager</h1>
      <LinkForm
        onAdd={handleAddLink}
        onDelete={handleDelete}
        onUpdate={handleUpdateLink}
        editingLink={editingLink}
        links={links}
      />
      <ul>
        {links.map((link, index) => (
          <li key={index}>
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              <strong>{link.title}</strong>
            </a>
            <p>{link.description}</p>
            <small>Tags: {link.tags}</small>
            <button onClick={() => handleDelete(link.title)}>Delete</button>
            <button onClick={() => setEditingLink(link)}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
