export default function EditFront({
  thread,
  editForm,
  setEditForm,
  setThreads,
  threads,
  setEditingThreadId,
  updateThread
}) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl">
      <input
        type="text"
        value={editForm.title}
        onChange={e => setEditForm({ ...editForm, title: e.target.value })}
        className="w-full p-2 mb-2 rounded text-black"
        placeholder="Titre"
      />
      <textarea
        value={editForm.content}
        onChange={e => setEditForm({ ...editForm, content: e.target.value })}
        className="w-full p-2 mb-2 rounded text-black"
        placeholder="Contenu"
      />
      <div className="flex gap-2">
        <button
          className="bg-green-600 text-white px-3 py-1 rounded"
          onClick={async () => {
            await updateThread(thread.id, editForm);
            const updated = threads.map(t =>
              t.id === thread.id ? { ...t, ...editForm } : t
            );
            setThreads(updated);
            setEditingThreadId(null);
          }}
        >
          Enregistrer
        </button>
        <button
          className="bg-red-600 text-white px-3 py-1 rounded"
          onClick={() => setEditingThreadId(null)}
        >
          Annuler
        </button>
      </div>
    </div>
  );
}
