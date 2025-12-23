import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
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
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
    ActivityIcon,
    BarChartIcon,
    MicroscopeIcon,
    MapPinIcon,
    ImageIcon,
    FileTextIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    CheckIcon,
    PlayIcon,
    CheckCircleIcon,
    XCircleIcon,
    UploadIcon,
    XIcon,
    LoaderIcon,
} from 'lucide-react';
import { testTypes, mockGroups } from '@/data/mockData';
import { cn } from '@/lib/utils';

const steps = [
    { id: 1, title: 'Test Type', description: 'Select the type of test' },
    { id: 2, title: 'Details', description: 'Add location, images, and notes' },
    { id: 3, title: 'Run Test', description: 'Execute and view results' },
];

const testTypeIcons: Record<string, React.ElementType> = {
    activity: ActivityIcon,
    'bar-chart': BarChartIcon,
    microscope: MicroscopeIcon,
};

export function NewTestPage() {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = React.useState(1);
    const [selectedType, setSelectedType] = React.useState<string | null>(null);
    const [location, setLocation] = React.useState('');
    const [notes, setNotes] = React.useState('');
    const [groupId, setGroupId] = React.useState<string | null>(null);
    const [images, setImages] = React.useState<string[]>([]);
    const [isRunning, setIsRunning] = React.useState(false);
    const [testResult, setTestResult] = React.useState<'positive' | 'negative' | null>(null);
    const [showResultDialog, setShowResultDialog] = React.useState(false);

    const canProceed = () => {
        if (currentStep === 1) return selectedType !== null;
        if (currentStep === 2) return location.trim() !== '';
        return true;
    };

    const handleNext = () => {
        if (currentStep < 3) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleRunTest = async () => {
        setIsRunning(true);

        // Simulate test running
        await new Promise((resolve) => setTimeout(resolve, 3000));

        // Random result for mock
        const result = Math.random() > 0.7 ? 'positive' : 'negative';
        setTestResult(result);
        setIsRunning(false);
        setShowResultDialog(true);
    };

    const handleImageUpload = (_e: React.ChangeEvent<HTMLInputElement>) => {
        // Mock image upload
        const mockImageUrl = `https://picsum.photos/200?random=${Date.now()}`;
        setImages([...images, mockImageUrl]);
    };

    const removeImage = (index: number) => {
        setImages(images.filter((_, i) => i !== index));
    };

    const groupItems = [
        { label: 'No group', value: 'none' },
        ...mockGroups.map(g => ({ label: g.name, value: g.id }))
    ];

    return (
        <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="mb-8">
                <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')} className="mb-4">
                    <ChevronLeftIcon data-icon="inline-start" className="w-4 h-4" />
                    Back to Dashboard
                </Button>
                <h1 className="text-2xl font-bold text-foreground">New Test</h1>
                <p className="text-sm text-muted-foreground mt-1">
                    Create and run a new bacterial detection test
                </p>
            </div>

            {/* Progress steps */}
            <div className="flex items-center justify-between mb-8">
                {steps.map((step, index) => (
                    <React.Fragment key={step.id}>
                        <div className="flex items-center gap-3">
                            <div
                                className={cn(
                                    'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all',
                                    currentStep > step.id
                                        ? 'bg-primary text-primary-foreground'
                                        : currentStep === step.id
                                            ? 'bg-primary/20 text-primary border-2 border-primary'
                                            : 'bg-muted text-muted-foreground'
                                )}
                            >
                                {currentStep > step.id ? <CheckIcon className="w-5 h-5" /> : step.id}
                            </div>
                            <div className="hidden sm:block">
                                <div className="text-sm font-medium text-foreground">{step.title}</div>
                                <div className="text-xs text-muted-foreground">{step.description}</div>
                            </div>
                        </div>
                        {index < steps.length - 1 && (
                            <div
                                className={cn(
                                    'flex-1 h-0.5 mx-4',
                                    currentStep > step.id ? 'bg-primary' : 'bg-muted'
                                )}
                            />
                        )}
                    </React.Fragment>
                ))}
            </div>

            {/* Step content */}
            <Card>
                <CardContent className="p-6">
                    {/* Step 1: Test Type Selection */}
                    {currentStep === 1 && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-lg font-semibold text-foreground mb-1">Select Test Type</h2>
                                <p className="text-sm text-muted-foreground">
                                    Choose the type of bacterial detection test you want to perform
                                </p>
                            </div>
                            <div className="grid gap-4">
                                {testTypes.map((type) => {
                                    const Icon = testTypeIcons[type.icon] || ActivityIcon;
                                    const isDisabled = type.id !== 'binary';
                                    return (
                                        <button
                                            key={type.id}
                                            onClick={() => !isDisabled && setSelectedType(type.id)}
                                            disabled={isDisabled}
                                            className={cn(
                                                'flex items-start gap-4 p-4 rounded-lg border text-left transition-all',
                                                selectedType === type.id
                                                    ? 'border-primary bg-primary/5 ring-1 ring-primary'
                                                    : 'border-border hover:border-primary/50 hover:bg-muted/50',
                                                isDisabled && 'opacity-50 cursor-not-allowed hover:border-border hover:bg-transparent'
                                            )}
                                        >
                                            <div
                                                className={cn(
                                                    'w-12 h-12 rounded-lg flex items-center justify-center',
                                                    selectedType === type.id
                                                        ? 'bg-primary text-primary-foreground'
                                                        : 'bg-muted text-muted-foreground'
                                                )}
                                            >
                                                <Icon className="w-6 h-6" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-medium text-foreground">{type.name}</span>
                                                    {isDisabled && (
                                                        <Badge variant="secondary" className="text-[10px]">
                                                            Coming Soon
                                                        </Badge>
                                                    )}
                                                </div>
                                                <p className="text-sm text-muted-foreground mt-0.5">{type.description}</p>
                                            </div>
                                            {selectedType === type.id && (
                                                <CheckIcon className="w-5 h-5 text-primary" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Step 2: Test Details */}
                    {currentStep === 2 && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-lg font-semibold text-foreground mb-1">Test Details</h2>
                                <p className="text-sm text-muted-foreground">
                                    Add location, images, and notes for this test
                                </p>
                            </div>
                            <FieldGroup>
                                <Field>
                                    <FieldLabel htmlFor="location">
                                        Location <span className="text-destructive">*</span>
                                    </FieldLabel>
                                    <div className="relative">
                                        <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <Input
                                            id="location"
                                            placeholder="e.g., Processing Line A - Station 1"
                                            value={location}
                                            onChange={(e) => setLocation(e.target.value)}
                                            className="pl-10"
                                            required
                                        />
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Specify the exact location where the swab was taken
                                    </p>
                                </Field>

                                <Field>
                                    <FieldLabel>Images</FieldLabel>
                                    <div className="space-y-3">
                                        {images.length > 0 && (
                                            <div className="flex gap-2 flex-wrap">
                                                {images.map((img, index) => (
                                                    <div key={index} className="relative group">
                                                        <img
                                                            src={img}
                                                            alt={`Swab location ${index + 1}`}
                                                            className="w-20 h-20 object-cover rounded-lg border border-border"
                                                        />
                                                        <button
                                                            onClick={() => removeImage(index)}
                                                            className="absolute -top-2 -right-2 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                                        >
                                                            <XIcon className="w-3 h-3" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                        <label className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 hover:bg-muted/50 transition-colors">
                                            <UploadIcon className="w-5 h-5 text-muted-foreground" />
                                            <span className="text-sm text-muted-foreground">
                                                Click to upload images
                                            </span>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                multiple
                                                className="hidden"
                                                onChange={handleImageUpload}
                                            />
                                        </label>
                                    </div>
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="group">Group (Optional)</FieldLabel>
                                    <Select items={groupItems} value={groupId} onValueChange={setGroupId}>
                                        <SelectTrigger id="group">
                                            <SelectValue placeholder="Select a group" />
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
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="notes">Notes (Optional)</FieldLabel>
                                    <div className="relative">
                                        <FileTextIcon className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                        <Textarea
                                            id="notes"
                                            placeholder="Add any additional notes about this test..."
                                            value={notes}
                                            onChange={(e) => setNotes(e.target.value)}
                                            className="pl-10 min-h-24"
                                        />
                                    </div>
                                </Field>
                            </FieldGroup>
                        </div>
                    )}

                    {/* Step 3: Run Test */}
                    {currentStep === 3 && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-lg font-semibold text-foreground mb-1">Run Test</h2>
                                <p className="text-sm text-muted-foreground">
                                    Review test details and start the analysis
                                </p>
                            </div>

                            {/* Test summary */}
                            <div className="p-4 rounded-lg bg-muted/50 border border-border space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">Test Type</span>
                                    <Badge>{testTypes.find(t => t.id === selectedType)?.name}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">Location</span>
                                    <span className="text-sm font-medium text-foreground">{location}</span>
                                </div>
                                {images.length > 0 && (
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">Images</span>
                                        <span className="text-sm font-medium text-foreground">{images.length} attached</span>
                                    </div>
                                )}
                                {groupId && groupId !== 'none' && (
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-muted-foreground">Group</span>
                                        <span className="text-sm font-medium text-foreground">
                                            {mockGroups.find(g => g.id === groupId)?.name}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Run button */}
                            <div className="flex justify-center">
                                <Button
                                    size="lg"
                                    onClick={handleRunTest}
                                    disabled={isRunning}
                                    className="px-8"
                                >
                                    {isRunning ? (
                                        <>
                                            <LoaderIcon className="w-5 h-5 animate-spin mr-2" />
                                            Analyzing...
                                        </>
                                    ) : (
                                        <>
                                            <PlayIcon data-icon="inline-start" className="w-5 h-5" />
                                            Start Test
                                        </>
                                    )}
                                </Button>
                            </div>

                            {isRunning && (
                                <div className="text-center space-y-2">
                                    <div className="h-2 bg-muted rounded-full overflow-hidden max-w-xs mx-auto">
                                        <div className="h-full bg-primary animate-pulse" style={{ width: '60%' }} />
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        Performing gate and time analysis...
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between mt-6">
                <Button
                    variant="outline"
                    onClick={handleBack}
                    disabled={currentStep === 1}
                >
                    <ChevronLeftIcon data-icon="inline-start" className="w-4 h-4" />
                    Back
                </Button>
                {currentStep < 3 && (
                    <Button onClick={handleNext} disabled={!canProceed()}>
                        Next
                        <ChevronRightIcon data-icon="inline-end" className="w-4 h-4" />
                    </Button>
                )}
            </div>

            {/* Result dialog */}
            <AlertDialog open={showResultDialog} onOpenChange={setShowResultDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <div
                            className={cn(
                                'w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4',
                                testResult === 'positive'
                                    ? 'bg-destructive/20 text-destructive'
                                    : 'bg-green-500/20 text-green-500'
                            )}
                        >
                            {testResult === 'positive' ? (
                                <XCircleIcon className="w-8 h-8" />
                            ) : (
                                <CheckCircleIcon className="w-8 h-8" />
                            )}
                        </div>
                        <AlertDialogTitle className="text-center">
                            Test Result: {testResult === 'positive' ? 'Positive' : 'Negative'}
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-center">
                            {testResult === 'positive'
                                ? 'Bacteria detected. A spike of >20% was detected in the resistance analysis. Please take appropriate action.'
                                : 'No bacteria detected. The resistance levels remain stable with no significant spike detected.'}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogAction onClick={() => navigate('/dashboard')}>
                            Return to Dashboard
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
