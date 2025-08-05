import { useEffect, useState } from "react";
import type { Link } from "../types/Link";
import styles from "./LinkForm.module.css";

interface Props {
  onAdd: (link: Link) => void;
  onDelete: (title: Link["title"]) => void;
  links: Link[];
  onUpdate: (link: Link) => void;
  editingLink: Link | null;
}

export default function LinkForm({
  onAdd,
  onDelete,
  onUpdate,
  editingLink,
  links,
}: Props) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredLinks, setSearchLinks] = useState<Link[]>([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (editingLink) {
      setTitle(editingLink.title);
      setUrl(editingLink.url);
      setDescription(editingLink.description || "");
      setTags(editingLink.tags.join(","));
    }
  }, [editingLink]);

  const handleUpdate = () => {
    if (!title || !url) {
      alert("Title and URL are required to update");
      return;
    }

    const updatedLink: Link = {
      title,
      url,
      description,
      tags: tags.split(",").map((tag) => tag.trim().toLowerCase()),
    };

    onUpdate(updatedLink);
    setTitle("");
    setUrl("");
    setDescription("");
    setTags("");
    setSearchLinks([]);
  };

  const handleSearch = () => {
    if (!searchTerm) {
      setSearchLinks([]);
      alert("Link does not exist");
      return;
    }

    const lowerSearch = searchTerm.toLowerCase();

    const results = links.filter((link) => {
      return (
        link.title.toLowerCase().includes(lowerSearch) ||
        link.description?.toLowerCase().includes(lowerSearch) ||
        link.tags.some((tag) => tag.toLowerCase().includes(lowerSearch))
      );
    });

    setSearchLinks(results);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newLink: Link = {
      title,
      url,
      description,
      tags: tags.split(",").map((tag) => tag.trim().toLowerCase()),
    };

    onAdd(newLink);
    setTitle("");
    setUrl("");
    setDescription("");
    setTags("");
  };

  return (
    <>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          required
        />
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="URL"
          required
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        />
        <input
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="Tags (comma-separated)"
        />

        {editingLink ? (
          <button className={styles.button} type="button" onClick={handleUpdate}>
            Update Link
          </button>
        ) : (
          <button className={styles.button} type="submit">Add Link</button>
        )}

        <button className={styles.button} type="button" onClick={() => onDelete(title)}>
          Delete
        </button>
      </form>

      <div style={{ marginTop: "1rem" }}>
        <input
          type="text"
           value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search links..."
        />
        <button className={styles.button} type="button" onClick={handleSearch}>
          Search
        </button>

        {filteredLinks.length > 0 && (
          <ul>
            {filteredLinks.map((link, i) => (
              <li key={`${link.title}-${i}`}>
                <strong>{link.title}</strong> - <a href={link.url}>{link.url}</a>
                <p>{link.description}</p>
                <small>{link.tags.join(", ")}</small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
