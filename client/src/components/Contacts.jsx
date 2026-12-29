import { useCallback, useEffect, useState } from "react";
import { api } from "../api/client";
import ConfirmModal from "./ConfirmModal";

function Contacts({ notify }) {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [saving, setSaving] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    relationship: "",
    isPrimary: false,
  });

  const loadContacts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await api.getContacts();
      setContacts(data.contacts || []);
    } catch (err) {
      setError(err.message || "Unable to fetch emergency contacts");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const data = await api.getContacts();
        if (active) {
          setContacts(data.contacts || []);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to fetch emergency contacts");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    init();
    return () => {
      active = false;
    };
  }, []);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function openAddForm() {
    setEditingContact(null);
    setFormData({ name: "", phone: "", relationship: "", isPrimary: false });
    setError("");
    setShowForm(true);
  }

  function openEditForm(contact) {
    setEditingContact(contact);
    setFormData({
      name: contact.name || "",
      phone: contact.phone || "",
      relationship: contact.relationship || "",
      isPrimary: contact.isPrimary || false,
    });
    setError("");
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingContact(null);
    setFormData({ name: "", phone: "", relationship: "", isPrimary: false });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const trimmedName = formData.name.trim();
    if (trimmedName.length < 2) {
      setError("Contact name must contain at least 2 characters.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone.trim())) {
      setError("Phone number must contain exactly 10 digits.");
      return;
    }

    const payload = {
      name: trimmedName,
      phone: formData.phone.trim(),
      relationship: formData.relationship.trim() || null,
      isPrimary: formData.isPrimary,
    };

    try {
      setSaving(true);
      if (editingContact) {
        await api.updateContact(editingContact.id, payload);
        notify?.("Emergency contact updated successfully.", "success");
      } else {
        await api.createContact(payload);
        notify?.("Emergency contact added successfully.", "success");
      }

      closeForm();
      await loadContacts();
    } catch (err) {
      setError(err.message || "Unable to save emergency contact");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDeleteContact() {
    if (!pendingDelete) return;

    try {
      setDeleting(true);
      await api.deleteContact(pendingDelete.id);
      notify?.("Emergency contact removed.", "success");
      setPendingDelete(null);
      await loadContacts();
    } catch (err) {
      notify?.(err.message || "Unable to delete emergency contact", "error");
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <section className="contacts-page">
        <div className="contacts-loading">
          <h2>Emergency Contacts</h2>
          <p>Loading your safety network...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="contacts-page">
      <div className="contacts-header">
        <div>
          <span className="contacts-eyebrow">SAFETY NETWORK</span>
          <h2>Emergency Contacts</h2>
          <p>Trusted people Sakhi prepares instant alerts for during an emergency.</p>
        </div>

        <button
          type="button"
          className="add-contact-button"
          onClick={openAddForm}
        >
          + Add Contact
        </button>
      </div>

      {error && <div className="contacts-error">{error}</div>}

      {showForm && (
        <div className="contact-form-card">
          <div className="contact-form-header">
            <div>
              <h3>
                {editingContact ? "Edit Emergency Contact" : "Add Emergency Contact"}
              </h3>
              <p>Add someone you trust to your Sakhi safety network.</p>
            </div>

            <button
              type="button"
              className="close-contact-form"
              onClick={closeForm}
              aria-label="Close contact form"
            >
              ×
            </button>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-input-group">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter contact name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-input-group">
              <label htmlFor="contact-phone">Phone Number</label>
              <input
                id="contact-phone"
                type="tel"
                name="phone"
                placeholder="10-digit phone number"
                value={formData.phone}
                onChange={handleChange}
                maxLength="10"
                pattern="[0-9]{10}"
                required
              />
            </div>

            <div className="contact-input-group">
              <label htmlFor="contact-relationship">Relationship</label>
              <input
                id="contact-relationship"
                type="text"
                name="relationship"
                placeholder="e.g. Mother, Sister, Friend"
                value={formData.relationship}
                onChange={handleChange}
              />
            </div>

            <label className="primary-contact-option">
              <input
                type="checkbox"
                name="isPrimary"
                checked={formData.isPrimary}
                onChange={handleChange}
              />
              <span>Make this my primary emergency contact</span>
            </label>

            <div className="contact-form-actions">
              <button
                type="button"
                className="cancel-contact-button"
                onClick={closeForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="save-contact-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingContact
                    ? "Update Contact"
                    : "Save Contact"}
              </button>
            </div>
          </form>
        </div>
      )}

      {contacts.length === 0 ? (
        <div className="empty-contacts">
          <div className="empty-contact-icon">♡</div>
          <h3>No emergency contacts yet</h3>
          <p>Add someone you trust so Sakhi can prepare alerts when needed.</p>
          <button
            type="button"
            className="empty-add-button"
            onClick={openAddForm}
          >
            + Add Your First Contact
          </button>
        </div>
      ) : (
        <div className="contacts-list">
          {contacts.map((contact) => (
            <div className="contact-card" key={contact.id}>
              <div className="contact-avatar">
                {contact.name?.charAt(0).toUpperCase()}
              </div>

              <div className="contact-info">
                <div className="contact-name-row">
                  <h3>{contact.name}</h3>
                  {contact.isPrimary && (
                    <span className="primary-badge">★ Primary</span>
                  )}
                </div>

                <p className="contact-relationship">
                  {contact.relationship || "Emergency Contact"}
                </p>

                <p className="contact-phone">
                  <a href={`tel:${contact.phone}`} style={{ color: "inherit", textDecoration: "none" }}>
                    ☎ {contact.phone}
                  </a>
                </p>
              </div>

              <div className="contact-actions">
                <a
                  href={`tel:${contact.phone}`}
                  className="edit-contact-button"
                  style={{ textDecoration: "none" }}
                >
                  📞 Call
                </a>
                <button
                  type="button"
                  className="edit-contact-button"
                  onClick={() => openEditForm(contact)}
                >
                  ✏️ Edit
                </button>
                <button
                  type="button"
                  className="delete-contact-button"
                  onClick={() => setPendingDelete(contact)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(pendingDelete)}
        title="Delete emergency contact?"
        message={
          pendingDelete
            ? `Remove ${pendingDelete.name} (${pendingDelete.phone}) from your trusted safety network?`
            : ""
        }
        confirmLabel="Delete Contact"
        cancelLabel="Keep"
        danger
        loading={deleting}
        onConfirm={confirmDeleteContact}
        onCancel={() => setPendingDelete(null)}
      />
    </section>
  );
}

export default Contacts;
