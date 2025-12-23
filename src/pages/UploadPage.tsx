import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UploadIcon, FileIcon, XIcon, CheckCircleIcon, ArrowRightIcon, FolderOpenIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface UploadedFile {
    id: string;
    name: string;
    size: number;
    status: 'uploading' | 'processing' | 'ready' | 'error';
    progress: number;
}

export function UploadPage() {
    const navigate = useNavigate();
    const [isDragging, setIsDragging] = React.useState(false);
    const [files, setFiles] = React.useState<UploadedFile[]>([]);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); };
    const handleDragLeave = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(false); };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        handleFiles(Array.from(e.dataTransfer.files));
    };

    const handleFiles = (newFiles: File[]) => {
        const pdfFiles = newFiles.filter(f => f.type === 'application/pdf');
        const uploaded: UploadedFile[] = pdfFiles.map(f => ({
            id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            name: f.name, size: f.size, status: 'uploading', progress: 0,
        }));
        setFiles(prev => [...prev, ...uploaded]);
        uploaded.forEach(file => {
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 30;
                if (progress >= 100) {
                    clearInterval(interval);
                    setFiles(prev => prev.map(f => f.id === file.id ? { ...f, progress: 100, status: 'processing' } : f));
                    setTimeout(() => setFiles(prev => prev.map(f => f.id === file.id ? { ...f, status: 'ready' } : f)), 1500);
                } else {
                    setFiles(prev => prev.map(f => f.id === file.id ? { ...f, progress } : f));
                }
            }, 200);
        });
    };

    const removeFile = (id: string) => setFiles(prev => prev.filter(f => f.id !== id));
    const formatSize = (bytes: number) => bytes < 1024 ? `${bytes} B` : bytes < 1048576 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / 1048576).toFixed(1)} MB`;
    const readyFiles = files.filter(f => f.status === 'ready');

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-foreground">Upload Legacy Files</h1>
                <p className="text-sm text-muted-foreground mt-1">Import external test results from PDF files</p>
            </div>
            <Card className="mb-6">
                <CardContent className="p-0">
                    <div onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
                        className={cn('border-2 border-dashed rounded-lg p-12 text-center transition-all cursor-pointer',
                            isDragging ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50')}
                        onClick={() => fileInputRef.current?.click()}>
                        <input ref={fileInputRef} type="file" accept=".pdf" multiple className="hidden" onChange={e => handleFiles(Array.from(e.target.files || []))} />
                        <div className={cn('w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4', isDragging ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground')}>
                            <UploadIcon className="w-8 h-8" />
                        </div>
                        <div className="text-lg font-medium text-foreground mb-1">{isDragging ? 'Drop files here' : 'Drag and drop PDF files'}</div>
                        <div className="text-sm text-muted-foreground mb-4">or click to browse files</div>
                        <Badge variant="secondary">PDF files only</Badge>
                    </div>
                </CardContent>
            </Card>
            {files.length > 0 && (
                <Card>
                    <CardHeader><CardTitle className="text-base">Uploaded Files ({readyFiles.length}/{files.length} ready)</CardTitle></CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {files.map(file => (
                                <div key={file.id} className="flex items-center gap-4 p-3 rounded-lg border border-border bg-muted/30">
                                    <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', file.status === 'ready' ? 'bg-green-500/20 text-green-500' : 'bg-primary/20 text-primary')}>
                                        {file.status === 'ready' ? <CheckCircleIcon className="w-5 h-5" /> : <FileIcon className="w-5 h-5" />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2"><span className="text-sm font-medium truncate">{file.name}</span><span className="text-xs text-muted-foreground">{formatSize(file.size)}</span></div>
                                        {file.status !== 'ready' && <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden"><div className="h-full bg-primary transition-all" style={{ width: `${file.progress}%` }} /></div>}
                                    </div>
                                    <Button variant="ghost" size="icon-sm" onClick={() => removeFile(file.id)}><XIcon className="w-4 h-4" /></Button>
                                </div>
                            ))}
                        </div>
                        {readyFiles.length > 0 && <Button className="w-full mt-6" onClick={() => navigate('/upload/preview')}>Continue to Extraction<ArrowRightIcon data-icon="inline-end" className="w-4 h-4" /></Button>}
                    </CardContent>
                </Card>
            )}
            {files.length === 0 && <Card><CardContent className="py-12 text-center"><FolderOpenIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground" /><p className="text-sm text-muted-foreground">No files uploaded yet</p></CardContent></Card>}
        </div>
    );
}
