import React, { useState, useEffect } from 'react'
import { chatService } from '../services/chat.service'
import '../styles/globals.css'
import { useSnackbar } from "notistack";
const Sources = () => {
    const [documents, setDocuments] = useState([])
    const [loading, setLoading] = useState(true)
  const { enqueueSnackbar } = useSnackbar();
    useEffect(() => {
        const fetchFiles = async () => {
            try {
                const res = await chatService.getFiles()
                // Backend returns { files_by_kb: { kb_id: [file1, file2], ... } }
                if (res.files_by_kb && Array.isArray(res.files_by_kb)) {
                    const allFiles = []
                    let idCounter = 1

                    res.files_by_kb.forEach((kbGroup) => {
                        const category = kbGroup.category; // e.g., "hr_related"

                        if (kbGroup.files && Array.isArray(kbGroup.files)) {
                            kbGroup.files.forEach(file => {
                                // file structure based on user JSON:
                                // { file_name, s3_uri, key, size, last_modified, link }

                                const fileName = file.file_name || file.name || file.key;
                                const uri = file.link || file.s3_uri;
                                const sizeBytes = file.size || 0;
                                const dateStr = file.last_modified;

                                // Format size
                                let sizeStr = '-';
                                if (sizeBytes > 1024 * 1024) sizeStr = (sizeBytes / (1024 * 1024)).toFixed(1) + ' MB';
                                else if (sizeBytes > 1024) sizeStr = (sizeBytes / 1024).toFixed(1) + ' KB';
                                else if (sizeBytes > 0) sizeStr = sizeBytes + ' B';

                                // Format Date
                                let dateDisplay = '-';
                                if (dateStr) {
                                    try {
                                        dateDisplay = new Date(dateStr).toLocaleDateString();
                                    } catch (e) { }
                                }

                                allFiles.push({
                                    id: idCounter++,
                                    name: fileName,
                                    type: fileName.split('.').pop().toUpperCase(),
                                    size: sizeStr,
                                    date: dateDisplay,
                                    kb: category, // Use category name as friendly KB name
                                    uri: uri
                                })
                            })
                        }
                    })
                    setDocuments(allFiles)
                }
            } catch (err) {
                console.error("Failed to fetch files", err)
            } finally {
                setLoading(false)
            }
        }

        fetchFiles()
    }, [])

    const handleView = (doc) => {
        if (doc.uri) {
            // If it's a web URL (S3 presigned or public), open it
            window.open(doc.uri, '_blank')
        } else {
            enqueueSnackbar(`Opening ${doc.name}`, { variant: "info" });
        }
    }

    const handleDownload = (docName) => {
        enqueueSnackbar(`Downloading ${docName}`, { variant: "info" });
    }

    return (
        <div className="page-content" style={{ padding: '32px', background: '#f8fafc', minHeight: '100%' }}>
            {/* Header */}
            <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 600, color: '#1f2937' }}>Sources</h1>
                    <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>Knowledge Base Documents</p>
                </div>
            </div>

            {/* Files List */}
            <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e5e7eb' }}>
                {/* Header Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr 1fr 1fr', padding: '12px 24px', borderBottom: '1px solid #f3f4f6', color: '#6b7280', fontSize: '0.85rem', fontWeight: 500 }}>
                    <div>Name</div>
                    <div>Knowledge Base</div>
                    <div>Type</div>
                    <div style={{ textAlign: 'right' }}>Actions</div>
                </div>

                {loading && <div style={{ padding: '24px', textAlign: 'center', color: '#6b7280' }}>Loading documents...</div>}

                {!loading && documents.length === 0 && <div style={{ padding: '24px', textAlign: 'center', color: '#6b7280' }}>No documents found.</div>}

                {/* Rows */}
                {documents.map((doc) => (
                    <div key={doc.id} style={{
                        display: 'grid',
                        gridTemplateColumns: '3fr 1fr 1fr 1fr',
                        padding: '12px 24px',
                        borderBottom: '1px solid #f9fafb',
                        alignItems: 'center',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        color: '#374151'
                    }}
                        className="file-row"
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{ fontWeight: 500 }}>{doc.name}</span>
                        </div>
                        <div style={{ color: '#6b7280' }}>{doc.kb}</div>
                        <div style={{ color: '#6b7280' }} className="badge">{doc.type}</div>
                        <div style={{ textAlign: 'right', display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                            <button
                                onClick={(e) => { e.stopPropagation(); handleView(doc); }}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#3b82f6', fontSize: '0.9rem' }}
                                title="View"
                            >
                                view
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Sources
