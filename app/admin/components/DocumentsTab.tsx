import React, { useEffect, useState } from "react";
import { getDocuments, deleteDocument, deleteDocuments } from "../../actions/documentActions";
import { Button } from "./ui-elements";

export default function DocumentsTab() {
    const [documents, setDocuments] = useState<any[]>([]);
    const [uploadingDoc, setUploadingDoc] = useState(false);
    const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

    useEffect(() => {
        loadDocuments();
    }, []);

    async function loadDocuments() {
        const docs = await getDocuments();
        setDocuments(docs);
    }

    async function handleDocumentUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploadingDoc(true);
        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch("/api/documents/upload", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            if (data.success) {
                alert(`Документ загружен! ${data.chunksProcessed} чанков создано.`);
                loadDocuments();
            } else {
                alert("Ошибка загрузки: " + data.error);
            }
        } catch (error) {
            console.error(error);
            alert("Ошибка загрузки");
        } finally {
            setUploadingDoc(false);
        }
    }

    async function handleDeleteDocument(id: number) {
        if (!confirm("Вы уверены что хотите удалить этот документ?")) return;
        const res = await deleteDocument(id);
        if (res.success) {
            loadDocuments();
        } else {
            alert("Ошибка удаления");
        }
    }

    async function handleDeleteGroup(ids: number[]) {
        if (!confirm(`Вы уверены что хотите удалить эти ${ids.length} документы?`)) return;
        const res = await deleteDocuments(ids);
        if (res.success) {
            loadDocuments();
        } else {
            alert("Ошибка удаления");
        }
    }

    const toggleGroup = (groupName: string) => {
        setExpandedGroups(prev => ({
            ...prev,
            [groupName]: !prev[groupName]
        }));
    };

    return (
        <section className="mb-8 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <h2 className="text-xl font-semibold mb-4 text-cyan-300">Управление документами</h2>

            <div className="mb-6 space-y-4">
                <div className="flex flex-col gap-2">
                    <label className="block text-sm font-medium text-slate-300">
                        Загрузить документ (PDF, DOCX, TXT)
                    </label>

                    <label className="inline-flex items-center cursor-pointer">
                        <span
                            className="
                bg-cyan-900/30 text-cyan-300
                px-4 py-2 rounded-full text-sm font-semibold
                hover:bg-cyan-900/50 transition
            "
                        >
                            Выбрать файл
                        </span>

                        <input
                            type="file"
                            accept=".pdf,.docx,.txt"
                            onChange={handleDocumentUpload}
                            disabled={uploadingDoc}
                            className="hidden"
                        />
                    </label>

                    {uploadingDoc && (
                        <p className="text-cyan-400 animate-pulse text-sm">
                            Обработка документа... Пожалуйста, подождите.
                        </p>
                    )}
                </div>


                {/* Collapsible Document Groups */}
                <div className="mt-4 space-y-2">
                    {Object.entries(
                        documents.reduce<Record<string, any[]>>((acc, doc) => {
                            const baseName = doc.filename.replace(/\.[^/.]+$/, "");
                            if (!acc[baseName]) acc[baseName] = [];
                            acc[baseName].push(doc);
                            return acc;
                        }, {})
                    ).map(([groupName, groupDocs]) => (
                        <div key={groupName} className="border border-slate-700 rounded-md overflow-hidden">
                            <div className="flex items-center bg-slate-800 hover:bg-slate-700 border-b border-slate-700 last:border-0">
                                <button
                                    onClick={() => toggleGroup(groupName)}
                                    className="flex-grow p-3 text-left flex justify-between items-center"
                                >
                                    <span className="font-medium text-slate-200">{groupName}</span>
                                    <span className="text-slate-400 text-sm mr-4">
                                        {expandedGroups[groupName] ? '▼' : '▶'} {groupDocs.length} file{groupDocs.length !== 1 ? 's' : ''}
                                    </span>
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDeleteGroup(groupDocs.map(d => d.id));
                                    }}
                                    className="px-4 py-3 text-red-400 hover:text-red-300 hover:bg-slate-600/50 border-l border-slate-700 transition-colors"
                                    title="Delete entire group"
                                >
                                    Удалить группу
                                </button>
                            </div>
                            {expandedGroups[groupName] && (
                                <div className="bg-slate-800/50 p-2 space-y-1">
                                    {groupDocs.map(doc => (
                                        <div key={doc.id} className="px-3 py-2 bg-slate-700/50 rounded flex justify-between items-center">
                                            <span>{doc.filename}</span>
                                            <button
                                                onClick={() => handleDeleteDocument(doc.id)}
                                                className="text-red-400 hover:text-red-300 text-sm"
                                            >
                                                Удалить
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {documents.length === 0 && (
                <div className="text-center text-slate-500 p-8 border border-slate-700 rounded-lg bg-slate-800/50">
                    Документы еще не загружены.
                </div>
            )}
        </section>
    );
}
