import { useEffect, useState } from "react";

const API_URL = "https://sakhi-women-empowerment-platform-tczc-66owadqlq.vercel.app";

function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    relationship: "",
    isPrimary: false,
  });

  const token = localStorage.getItem("sakhi_token");

  // ==========================================
  // LOAD CONTACTS
  // ==========================================

  async function loadContacts() {
    try {
      setLoading(true);
      setError("");

      if (!token) {
        setError("Please login again.");
        return;
      }

      const response = await fetch(`${API_URL}/api/contacts`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to fetch emergency contacts"
        );
      }

      setContacts(data.contacts || []);
    } catch (err) {
      console.error("Load contacts error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadContacts();
  }, []);

  // ==========================================
  // FORM HANDLING
  // ==========================================

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function openAddForm() {
    setEditingContact(null);

    setFormData({
      name: "",
      phone: "",
      relationship: "",
      isPrimary: false,
    });

    setError("");
    setMessage("");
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
    setMessage("");
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingContact(null);

    setFormData({
      name: "",
      phone: "",
      relationship: "",
      isPrimary: false,
    });
  }

  // ==========================================
  // ADD / UPDATE CONTACT
  // ==========================================

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setMessage("");

    if (!formData.name.trim()) {
      setError("Please enter the contact name.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError("Phone number must contain exactly 10 digits.");
      return;
    }

    try {
      setSaving(true);

      const url = editingContact
        ? `${API_URL}/api/contacts/${editingContact.id}`
        : `${API_URL}/api/contacts`;

      const method = editingContact ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone,
          relationship: formData.relationship.trim(),
          isPrimary: formData.isPrimary,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to save emergency contact"
        );
      }

      setMessage(
        editingContact
          ? "Emergency contact updated successfully."
          : "Emergency contact added successfully."
      );

      closeForm();

      await loadContacts();
    } catch (err) {
      console.error("Save contact error:", err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // ==========================================
  // DELETE CONTACT
  // ==========================================

  async function handleDelete(contactId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this emergency contact?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setMessage("");

      const response = await fetch(
        `${API_URL}/api/contacts/${contactId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to delete emergency contact"
        );
      }

      setMessage("Emergency contact deleted successfully.");

      await loadContacts();
    } catch (err) {
      console.error("Delete contact error:", err);
      setError(err.message);
    }
  }

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <section className="contacts-page">
        <div className="contacts-loading">
          <h2>Emergency Contacts</h2>
          <p>Loading contacts...</p>
        </div>
      </section>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <section className="contacts-page">

      {/* HEADER */}

      <div className="contacts-header">
        <div>
          <span className="contacts-eyebrow">
            SAFETY NETWORK
          </span>

          <h2>Emergency Contacts</h2>

          <p>
            People Sakhi can contact during an emergency.
          </p>
        </div>

        <button
          type="button"
          className="add-contact-button"
          onClick={openAddForm}
        >
          + Add Contact
        </button>
      </div>

      {/* SUCCESS MESSAGE */}

      {message && (
        <div className="contacts-success">
          {message}
        </div>
      )}

      {/* ERROR MESSAGE */}

      {error && (
        <div className="contacts-error">
          {error}
        </div>
      )}

      {/* ADD / EDIT FORM */}

      {showForm && (
        <div className="contact-form-card">

          <div className="contact-form-header">
            <div>
              <h3>
                {editingContact
                  ? "Edit Emergency Contact"
                  : "Add Emergency Contact"}
              </h3>

              <p>
                Add someone you trust to your Sakhi safety network.
              </p>
            </div>

            <button
              type="button"
              className="close-contact-form"
              onClick={closeForm}
            >
              ×
            </button>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            {/* NAME */}

            <div className="contact-input-group">
              <label htmlFor="contact-name">
                Name
              </label>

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

            {/* PHONE */}

            <div className="contact-input-group">
              <label htmlFor="contact-phone">
                Phone Number
              </label>

              <input
                id="contact-phone"
                type="tel"
                name="phone"
                placeholder="10 digit phone number"
                value={formData.phone}
                onChange={handleChange}
                maxLength="10"
                required
              />
            </div>

            {/* RELATIONSHIP */}

            <div className="contact-input-group">
              <label htmlFor="contact-relationship">
                Relationship
              </label>

              <input
                id="contact-relationship"
                type="text"
                name="relationship"
                placeholder="e.g. Mother, Father, Friend"
                value={formData.relationship}
                onChange={handleChange}
              />
            </div>

            {/* PRIMARY */}

            <label className="primary-contact-option">
              <input
                type="checkbox"
                name="isPrimary"
                checked={formData.isPrimary}
                onChange={handleChange}
              />

              <span>
                Make this my primary emergency contact
              </span>
            </label>

            {/* BUTTONS */}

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

      {/* CONTACT LIST */}

      {contacts.length === 0 ? (
        <div className="empty-contacts">

          <div className="empty-contact-icon">
            ♡
          </div>

          <h3>No emergency contacts yet</h3>

          <p>
            Add someone you trust so Sakhi can reach
            them when needed.
          </p>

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
            <div
              className="contact-card"
              key={contact.id}
            >

              {/* AVATAR */}

              <div className="contact-avatar">
                {contact.name
                  ?.charAt(0)
                  .toUpperCase()}
              </div>

              {/* INFORMATION */}

              <div className="contact-info">

                <div className="contact-name-row">

                  <h3>{contact.name}</h3>

                  {contact.isPrimary && (
                    <span className="primary-badge">
                      ★ Primary
                    </span>
                  )}

                </div>

                <p className="contact-relationship">
                  {contact.relationship ||
                    "Emergency Contact"}
                </p>

                <p className="contact-phone">
                  ☎ {contact.phone}
                </p>

              </div>

              {/* ACTIONS */}

              <div className="contact-actions">

                <button
                  type="button"
                  className="edit-contact-button"
                  onClick={() =>
                    openEditForm(contact)
                  }
                >
                  ✏️ Edit
                </button>

                <button
                  type="button"
                  className="delete-contact-button"
                  onClick={() =>
                    handleDelete(contact.id)
                  }
                >
                  🗑️ Delete
                </button>

              </div>

            </div>
          ))}

        </div>
      )}

    </section>
  );
}

export default Contacts;