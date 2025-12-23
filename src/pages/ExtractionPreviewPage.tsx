import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldLabel } from '@/components/ui/field';
import { ChevronLeftIcon, CheckCircleIcon, FileTextIcon, EditIcon, SaveIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ExtractedData {
    sampleId: string;
    date: string;
    location: string;
    result: 'positive' | 'negative';
    labName: string;
    notes: string;
    confidence: number;
}

const mockExtractedData: ExtractedData = {
    sampleId: '2024-EXT-156',
    date: '2024-11-15',
    location: 'External Lab - Sample #2024-156',
    result: 'negative',
    labName: 'Nordic Testing Laboratory',
    notes: 'Routine external verification sample',
    confidence: 0.94,
};

export function ExtractionPreviewPage() {
    const navigate = useNavigate();
    const [data, setData] = React.useState(mockExtractedData);
    const [isEditing, setIsEditing] = React.useState(false);
    const [isSaving, setIsSaving] = React.useState(false);

    const handleSave = async () => {
        setIsSaving(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsSaving(false);
        navigate('/dashboard');
    };

    const getConfidenceColor = (conf: number) => {
        if (conf >= 0.9) return 'text-green-500 bg-green-500/20';
        if (conf >= 0.7) return 'text-amber-500 bg-amber-500/20';
        return 'text-destructive bg-destructive/20';
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="mb-6">
                <Button variant="ghost" size="sm" onClick={() => navigate('/upload')} className="mb-4">
                    <ChevronLeftIcon data-icon="inline-start" className="w-4 h-4" />Back to Upload
                </Button>
                <h1 className="text-2xl font-bold text-foreground">Extraction Preview</h1>
                <p className="text-sm text-muted-foreground mt-1">Review and edit extracted test data</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                {/* PDF Preview */}
                <Card>
                    <CardHeader className="flex-row items-center justify-between">
                        <CardTitle className="text-base flex items-center gap-2">
                            <FileTextIcon className="w-4 h-4" />Original Document
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="aspect-[3/4] bg-muted rounded-lg border border-border flex items-center justify-center">
                            <div className="text-center p-8">
                                <FileTextIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                                <div className="text-sm font-medium text-foreground">test_report_2024_156.pdf</div>
                                <div className="text-xs text-muted-foreground mt-1">PDF preview would appear here</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Extracted Data */}
                <Card>
                    <CardHeader className="flex-row items-center justify-between">
                        <CardTitle className="text-base">Extracted Data</CardTitle>
                        <div className="flex items-center gap-2">
                            <Badge className={cn('text-xs', getConfidenceColor(data.confidence))}>
                                {(data.confidence * 100).toFixed(0)}% confidence
                            </Badge>
                            <Button variant="ghost" size="icon-sm" onClick={() => setIsEditing(!isEditing)}>
                                <EditIcon className="w-4 h-4" />
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Field>
                            <FieldLabel>Sample ID</FieldLabel>
                            {isEditing ? (
                                <Input value={data.sampleId} onChange={e => setData({ ...data, sampleId: e.target.value })} />
                            ) : (
                                <div className="p-2 bg-muted/50 rounded text-sm">{data.sampleId}</div>
                            )}
                        </Field>
                        <Field>
                            <FieldLabel>Test Date</FieldLabel>
                            {isEditing ? (
                                <Input type="date" value={data.date} onChange={e => setData({ ...data, date: e.target.value })} />
                            ) : (
                                <div className="p-2 bg-muted/50 rounded text-sm">{data.date}</div>
                            )}
                        </Field>
                        <Field>
                            <FieldLabel>Location/Source</FieldLabel>
                            {isEditing ? (
                                <Input value={data.location} onChange={e => setData({ ...data, location: e.target.value })} />
                            ) : (
                                <div className="p-2 bg-muted/50 rounded text-sm">{data.location}</div>
                            )}
                        </Field>
                        <Field>
                            <FieldLabel>Result</FieldLabel>
                            <div className="flex items-center gap-2">
                                <Badge variant={data.result === 'positive' ? 'destructive' : 'default'}>
                                    {data.result === 'positive' ? 'Positive' : 'Negative'}
                                </Badge>
                                {data.result === 'negative' && <CheckCircleIcon className="w-4 h-4 text-green-500" />}
                            </div>
                        </Field>
                        <Field>
                            <FieldLabel>Lab Name</FieldLabel>
                            {isEditing ? (
                                <Input value={data.labName} onChange={e => setData({ ...data, labName: e.target.value })} />
                            ) : (
                                <div className="p-2 bg-muted/50 rounded text-sm">{data.labName}</div>
                            )}
                        </Field>
                        <Field>
                            <FieldLabel>Notes</FieldLabel>
                            {isEditing ? (
                                <Input value={data.notes} onChange={e => setData({ ...data, notes: e.target.value })} />
                            ) : (
                                <div className="p-2 bg-muted/50 rounded text-sm">{data.notes || '-'}</div>
                            )}
                        </Field>
                        <div className="pt-4 border-t border-border flex gap-3">
                            <Button variant="outline" className="flex-1" onClick={() => navigate('/upload')}>Cancel</Button>
                            <Button className="flex-1" onClick={handleSave} disabled={isSaving}>
                                <SaveIcon data-icon="inline-start" className="w-4 h-4" />
                                {isSaving ? 'Saving...' : 'Save to Dashboard'}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
