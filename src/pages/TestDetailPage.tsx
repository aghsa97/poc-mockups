import * as React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
    ChevronLeftIcon,
    CheckCircleIcon,
    XCircleIcon,
    MapPinIcon,
    CalendarIcon,
    UserIcon,
    FolderIcon,
    ImageIcon,
    FileTextIcon,
    TrendingUpIcon,
    ExternalLinkIcon,
    TrashIcon,
    PlusIcon,
} from 'lucide-react';
import { mockTests, mockGroups, mockUsers, testTypes } from '@/data/mockData';
import { cn } from '@/lib/utils';

export function TestDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [selectedGroup, setSelectedGroup] = React.useState<string | null>(null);

    const test = mockTests.find((t) => t.id === id);

    if (!test) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                <XCircleIcon className="w-16 h-16 text-muted-foreground mb-4" />
                <h2 className="text-xl font-semibold text-foreground mb-2">Test Not Found</h2>
                <p className="text-sm text-muted-foreground mb-4">
                    The test you're looking for doesn't exist or has been deleted.
                </p>
                <Link to="/dashboard">
                    <Button>Return to Dashboard</Button>
                </Link>
            </div>
        );
    }

    const testType = testTypes.find((t) => t.id === test.type);
    const creator = mockUsers.find((u) => u.id === test.createdBy);
    const group = test.groupId ? mockGroups.find((g) => g.id === test.groupId) : null;

    React.useEffect(() => {
        if (test.groupId) {
            setSelectedGroup(test.groupId);
        }
    }, [test.groupId]);

    const groupItems = [
        { label: 'No group', value: 'none' },
        ...mockGroups.map((g) => ({ label: g.name, value: g.id })),
    ];

    return (
        <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-6">
                <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-4">
                    <ChevronLeftIcon data-icon="inline-start" className="w-4 h-4" />
                    Back
                </Button>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-bold text-foreground">Test Details</h1>
                            {test.isExternal && (
                                <Badge variant="outline">
                                    <ExternalLinkIcon className="w-3 h-3 mr-1" />
                                    External
                                </Badge>
                            )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                            {test.location}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <AlertDialog>
                            <AlertDialogTrigger render={<Button variant="destructive" size="sm" />}>
                                <TrashIcon data-icon="inline-start" className="w-4 h-4" />
                                Delete
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Delete Test?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete the test
                                        and all associated data.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => navigate('/dashboard')}>
                                        Delete
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Main content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Result card */}
                    <Card
                        className={cn(
                            'overflow-hidden',
                            test.result === 'positive'
                                ? 'border-destructive/50'
                                : test.result === 'negative'
                                    ? 'border-green-500/50'
                                    : ''
                        )}
                    >
                        <CardHeader
                            className={cn(
                                'pb-4',
                                test.result === 'positive'
                                    ? 'bg-destructive/5'
                                    : test.result === 'negative'
                                        ? 'bg-green-500/5'
                                        : 'bg-primary/5'
                            )}
                        >
                            <div className="flex items-center gap-4">
                                <div
                                    className={cn(
                                        'w-16 h-16 rounded-xl flex items-center justify-center',
                                        test.result === 'positive'
                                            ? 'bg-destructive/20 text-destructive'
                                            : test.result === 'negative'
                                                ? 'bg-green-500/20 text-green-500'
                                                : 'bg-primary/20 text-primary'
                                    )}
                                >
                                    {test.status === 'completed' ? (
                                        test.result === 'positive' ? (
                                            <XCircleIcon className="w-8 h-8" />
                                        ) : (
                                            <CheckCircleIcon className="w-8 h-8" />
                                        )
                                    ) : (
                                        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                                    )}
                                </div>
                                <div>
                                    <CardTitle className="text-xl">
                                        {test.status === 'completed'
                                            ? test.result === 'positive'
                                                ? 'Bacteria Detected'
                                                : 'No Bacteria Detected'
                                            : 'Test In Progress'}
                                    </CardTitle>
                                    <CardDescription className="mt-1">
                                        {test.status === 'completed'
                                            ? test.result === 'positive'
                                                ? 'Positive detection confirmed. Please take appropriate action.'
                                                : 'Negative result. Area is clean.'
                                            : 'Analyzing sample data...'}
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        {test.gateAnalysis && (
                            <CardContent className="pt-6">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium text-foreground">Gate Analysis</span>
                                        <Badge
                                            variant={test.gateAnalysis.spikeDetected ? 'destructive' : 'default'}
                                        >
                                            {test.gateAnalysis.spikeDetected
                                                ? `Spike: +${test.gateAnalysis.spikePercentage}%`
                                                : 'No Spike'}
                                        </Badge>
                                    </div>
                                    {/* Mock chart */}
                                    <div className="h-40 bg-muted/50 rounded-lg border border-border p-4 relative">
                                        <div className="absolute inset-4 flex items-end justify-between gap-1">
                                            {test.gateAnalysis.channel1.map((value, i) => (
                                                <div key={i} className="flex-1 flex flex-col gap-1">
                                                    <div
                                                        className="bg-primary/60 rounded-t"
                                                        style={{ height: `${(value / 200) * 100}%` }}
                                                    />
                                                    <div
                                                        className="bg-muted-foreground/30 rounded-t"
                                                        style={{ height: `${(test.gateAnalysis!.channel2[i] / 200) * 100}%` }}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-center gap-6 text-xs">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded bg-primary/60" />
                                            <span className="text-muted-foreground">Channel 1 (with bacteria)</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded bg-muted-foreground/30" />
                                            <span className="text-muted-foreground">Channel 2 (control)</span>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        )}
                        {test.isExternal && test.confidence && (
                            <CardContent className="pt-0">
                                <div className="p-3 rounded-lg bg-muted/50 border border-border">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">Extraction Confidence</span>
                                        <span className="text-sm font-medium text-foreground">
                                            {(test.confidence * 100).toFixed(0)}%
                                        </span>
                                    </div>
                                    <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary rounded-full"
                                            style={{ width: `${test.confidence * 100}%` }}
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        )}
                    </Card>

                    {/* Notes */}
                    {test.notes && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-base">
                                    <FileTextIcon className="w-4 h-4" />
                                    Notes
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">{test.notes}</p>
                            </CardContent>
                        </Card>
                    )}

                    {/* Images */}
                    {test.images.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-base">
                                    <ImageIcon className="w-4 h-4" />
                                    Attached Images
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-3 gap-3">
                                    {test.images.map((img, index) => (
                                        <img
                                            key={index}
                                            src={img}
                                            alt={`Swab location ${index + 1}`}
                                            className="aspect-square object-cover rounded-lg border border-border"
                                        />
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Test info */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Test Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                                    <TrendingUpIcon className="w-4 h-4 text-muted-foreground" />
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground">Test Type</div>
                                    <div className="text-sm font-medium text-foreground">
                                        {testType?.name || 'Binary Detection'}
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                                    <MapPinIcon className="w-4 h-4 text-muted-foreground" />
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground">Location</div>
                                    <div className="text-sm font-medium text-foreground">{test.location}</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                                    <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground">Created</div>
                                    <div className="text-sm font-medium text-foreground">
                                        {format(new Date(test.createdAt), 'MMM d, yyyy • HH:mm')}
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                                    <UserIcon className="w-4 h-4 text-muted-foreground" />
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground">Created By</div>
                                    <div className="text-sm font-medium text-foreground">
                                        {creator?.name || 'Unknown'}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Group assignment */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <FolderIcon className="w-4 h-4" />
                                Group Assignment
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <Select
                                items={groupItems}
                                value={selectedGroup}
                                onValueChange={setSelectedGroup}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Assign to group" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        {groupItems.map((item) => (
                                            <SelectItem key={item.value} value={item.value}>
                                                {item.label}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                            {group && (
                                <p className="text-xs text-muted-foreground">
                                    Currently in: <span className="font-medium">{group.name}</span>
                                </p>
                            )}
                            <Button variant="outline" size="sm" className="w-full">
                                <PlusIcon data-icon="inline-start" className="w-4 h-4" />
                                Create New Group
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
