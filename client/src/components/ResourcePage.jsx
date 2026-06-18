import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PageHeader } from "./ui/PageHeader";
import { DataTable } from "./ui/Table";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Modal, ModalActions } from "./ui/Modal";
import { Pagination } from "./ui/Pagination";
import { resourceApi } from "../services/resourceService";

export function ResourcePage({
  title,
  breadcrumb,
  endpoint,
  columns,
  fields,
  canCreate = true,
  canEdit = true,
  canDelete = true,
  getInitialForm = () => ({}),
  mapRow,
  embedded = false,
  onDataChange,
  headerBanner,
  extraParams = {},
  prefillSubject = null,
}) {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(getInitialForm());
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await resourceApi.list(endpoint, { page, search, limit: 8, ...extraParams });
      const rows = mapRow ? res.data.map(mapRow) : res.data;
      setItems(rows);
      setTotalPages(res.pagination?.totalPages || 1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [page, search, endpoint, JSON.stringify(extraParams)]);

  const openCreate = () => {
    setEditing(null);
    const initial = { ...getInitialForm() };
    if (prefillSubject) {
      initial.subject = prefillSubject._id;
      if (prefillSubject.course?._id) initial.course = prefillSubject.course._id;
    }
    setForm(initial);
    setOpen(true);
  };

  const openEdit = (row) => {
    setEditing(row);
    const flat = { ...getInitialForm(), ...row };
    fields.forEach((field) => {
      if (row[field.name]?._id) flat[field.name] = row[field.name]._id;
    });
    setForm(flat);
    setOpen(true);
  };

  const notifyChange = () => {
    load();
    onDataChange?.();
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = { ...form };
      fields.forEach((field) => {
        if (field.type === "number" && payload[field.name] !== "") {
          payload[field.name] = Number(payload[field.name]);
        }
      });
      if (editing?._id) await resourceApi.update(endpoint, editing._id, payload);
      else await resourceApi.create(endpoint, payload);
      toast.success(editing ? "Updated successfully" : "Created successfully");
      setOpen(false);
      notifyChange();
    } catch (err) {
      toast.error(err.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    try {
      await resourceApi.remove(endpoint, id);
      toast.success("Deleted");
      notifyChange();
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  const actionColumn = (canEdit || canDelete) ? {
    key: "actions",
    label: "Actions",
    render: (row) => (
      <div className="table-actions">
        {canEdit && <Button variant="outline" onClick={() => openEdit(row)}>Edit</Button>}
        {canDelete && <Button variant="danger" onClick={() => handleDelete(row._id)}>Delete</Button>}
      </div>
    ),
  } : null;

  const tableColumns = actionColumn ? [...columns, actionColumn] : columns;

  return (
    <div className={embedded ? "embedded-resource" : "stack-24"}>
      {!embedded ? (
        <PageHeader
          breadcrumb={breadcrumb}
          title={title}
          actions={canCreate ? <Button onClick={openCreate}>Add New</Button> : null}
        />
      ) : (
        <div className="embedded-resource-header">
          <h3>{title}</h3>
          {canCreate && <Button onClick={openCreate}>Add New</Button>}
        </div>
      )}

      {headerBanner}

      <div className={embedded ? "toolbar" : "card toolbar"}>
        <Input
          label="Search"
          placeholder="Search records..."
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />
      </div>

      <div className={embedded ? "table-card" : "card table-card"}>
        <DataTable columns={tableColumns} rows={items} loading={loading} />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>

      <Modal
        open={open}
        title={editing ? `Edit ${title}` : `Add ${title}`}
        onClose={() => setOpen(false)}
        footer={<ModalActions onCancel={() => setOpen(false)} onSave={handleSave} loading={saving} />}
      >
        <div className="form-grid">
          {fields.map((field) => {
            const value = form[field.name] ?? "";
            const onChange = (e) => setForm((prev) => ({ ...prev, [field.name]: e.target.value }));

            if (field.type === "select") {
              return (
                <label key={field.name} className="field">
                  <span className="field-label">{field.label}</span>
                  <select className="field-input" value={value} onChange={onChange}>
                    <option value="">Select...</option>
                    {field.options?.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </label>
              );
            }

            if (field.type === "textarea") {
              return (
                <label key={field.name} className="field">
                  <span className="field-label">{field.label}</span>
                  <textarea className="field-input field-textarea" value={value} onChange={onChange} />
                </label>
              );
            }

            return (
              <label key={field.name} className="field">
                <span className="field-label">{field.label}</span>
                <input className="field-input" type={field.type || "text"} value={value} onChange={onChange} />
              </label>
            );
          })}
        </div>
      </Modal>
    </div>
  );
}
