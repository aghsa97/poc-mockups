import * as React from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isToday, addDays } from 'date-fns';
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
    ChevronRightIcon,
    PlusIcon,
    CalendarIcon,
    ClockIcon,
    MapPinIcon,
    UserIcon,
    BellIcon,
    RepeatIcon,
    DownloadIcon,
    FileTextIcon,
} from 'lucide-react';
import { mockScheduledTests, mockUsers } from '@/data/mockData';
import { cn } from '@/lib/utils';

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const frequencyItems = [
    { label: 'Once', value: 'once' },
    { label: 'Daily', value: 'daily' },
    { label: 'Weekly', value: 'weekly' },
    { label: 'Monthly', value: 'monthly' },
    { label: 'Yearly', value: 'yearly' },
];

const assigneeItems = [
    { label: 'Unassigned', value: 'none' },
    ...mockUsers.map((u) => ({ label: u.name, value: u.id })),
];

export function CalendarPage() {
    const [currentDate, setCurrentDate] = React.useState(new Date());
    const [selectedDate, setSelectedDate] = React.useState<Date | null>(null);
    const [view, setView] = React.useState<'month' | 'week'>('month');
    const [showScheduleDialog, setShowScheduleDialog] = React.useState(false);
    const [scheduledTests] = React.useState(mockScheduledTests);

    // New test form state
    const [newTest, setNewTest] = React.useState({
        title: '',
        date: format(new Date(), 'yyyy-MM-dd'),
        time: '09:00',
        frequency: 'once',
        location: '',
        assignedTo: 'none',
        notes: '',
        subscribeToNotifications: true,
    });

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Get the first day of the week for the month (adjust for Monday start)
    const startWeekDay = monthStart.getDay();
    const paddingDays = startWeekDay === 0 ? 6 : startWeekDay - 1;

    const getTestsForDate = (date: Date) => {
        return scheduledTests.filter((t) => isSameDay(new Date(t.date), date));
    };

    const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1));
    const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1));

    const handleScheduleTest = () => {
        // Mock save
        setShowScheduleDialog(false);
        setNewTest({
            title: '',
            date: format(new Date(), 'yyyy-MM-dd'),
            time: '09:00',
            frequency: 'once',
            location: '',
            assignedTo: 'none',
            notes: '',
            subscribeToNotifications: true,
        });
    };

    const viewItems = [
        { label: 'Month', value: 'month' },
        { label: 'Week', value: 'week' },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Calendar</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Schedule and manage your upcoming tests
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                        <DownloadIcon data-icon="inline-start" className="w-4 h-4" />
                        Export
                    </Button>
                    <AlertDialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
                        <AlertDialogTrigger render={<Button size="sm" />}>
                            <PlusIcon data-icon="inline-start" className="w-4 h-4" />
                            Schedule Test
                        </AlertDialogTrigger>
                        <AlertDialogContent className="max-w-md">
                            <AlertDialogHeader>
                                <AlertDialogTitle>Schedule New Test</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Create a scheduled test with optional recurrence
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <div className="py-4">
                                <FieldGroup>
                                    <Field>
                                        <FieldLabel htmlFor="schedule-title">Title</FieldLabel>
                                        <Input
                                            id="schedule-title"
                                            placeholder="e.g., Weekly Processing Line Check"
                                            value={newTest.title}
                                            onChange={(e) => setNewTest({ ...newTest, title: e.target.value })}
                                        />
                                    </Field>
                                    <div className="grid grid-cols-2 gap-3">
                                        <Field>
                                            <FieldLabel htmlFor="schedule-date">Date</FieldLabel>
                                            <Input
                                                id="schedule-date"
                                                type="date"
                                                value={newTest.date}
                                                onChange={(e) => setNewTest({ ...newTest, date: e.target.value })}
                                            />
                                        </Field>
                                        <Field>
                                            <FieldLabel htmlFor="schedule-time">Time</FieldLabel>
                                            <Input
                                                id="schedule-time"
                                                type="time"
                                                value={newTest.time}
                                                onChange={(e) => setNewTest({ ...newTest, time: e.target.value })}
                                            />
                                        </Field>
                                    </div>
                                    <Field>
                                        <FieldLabel>Frequency</FieldLabel>
                                        <Select
                                            items={frequencyItems}
                                            value={newTest.frequency}
                                            onValueChange={(v) => setNewTest({ ...newTest, frequency: v || 'once' })}
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    {frequencyItems.map((item) => (
                                                        <SelectItem key={item.value} value={item.value}>
                                                            {item.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </Field>
                                    <Field>
                                        <FieldLabel htmlFor="schedule-location">Location (Optional)</FieldLabel>
                                        <div className="relative">
                                            <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <Input
                                                id="schedule-location"
                                                placeholder="e.g., Processing Line A"
                                                value={newTest.location}
                                                onChange={(e) => setNewTest({ ...newTest, location: e.target.value })}
                                                className="pl-10"
                                            />
                                        </div>
                                    </Field>
                                    <Field>
                                        <FieldLabel>Assigned To (Optional)</FieldLabel>
                                        <Select
                                            items={assigneeItems}
                                            value={newTest.assignedTo}
                                            onValueChange={(v) => setNewTest({ ...newTest, assignedTo: v || 'none' })}
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    {assigneeItems.map((item) => (
                                                        <SelectItem key={item.value} value={item.value}>
                                                            {item.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </Field>
                                    <Field>
                                        <FieldLabel htmlFor="schedule-notes">Notes (Optional)</FieldLabel>
                                        <Textarea
                                            id="schedule-notes"
                                            placeholder="Add any additional notes..."
                                            value={newTest.notes}
                                            onChange={(e) => setNewTest({ ...newTest, notes: e.target.value })}
                                        />
                                    </Field>
                                    <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                                        <input
                                            type="checkbox"
                                            checked={newTest.subscribeToNotifications}
                                            onChange={(e) =>
                                                setNewTest({ ...newTest, subscribeToNotifications: e.target.checked })
                                            }
                                            className="rounded"
                                        />
                                        <div className="flex items-center gap-2">
                                            <BellIcon className="w-4 h-4 text-muted-foreground" />
                                            <div>
                                                <div className="text-sm font-medium text-foreground">
                                                    Subscribe to notifications
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                    Get notified when this test is due
                                                </div>
                                            </div>
                                        </div>
                                    </label>
                                </FieldGroup>
                            </div>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleScheduleTest}>
                                    Schedule Test
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Calendar */}
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader className="flex-row items-center justify-between pb-4">
                            <div className="flex items-center gap-4">
                                <Button variant="ghost" size="icon" onClick={handlePrevMonth}>
                                    <ChevronLeftIcon className="w-4 h-4" />
                                </Button>
                                <h2 className="text-lg font-semibold text-foreground min-w-[180px] text-center">
                                    {format(currentDate, 'MMMM yyyy')}
                                </h2>
                                <Button variant="ghost" size="icon" onClick={handleNextMonth}>
                                    <ChevronRightIcon className="w-4 h-4" />
                                </Button>
                            </div>
                            <Select
                                items={viewItems}
                                value={view}
                                onValueChange={(v) => setView((v as 'month' | 'week') || 'month')}
                            >
                                <SelectTrigger className="w-28">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        {viewItems.map((item) => (
                                            <SelectItem key={item.value} value={item.value}>
                                                {item.label}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </CardHeader>
                        <CardContent>
                            {/* Week day headers */}
                            <div className="grid grid-cols-7 gap-1 mb-2">
                                {weekDays.map((day) => (
                                    <div
                                        key={day}
                                        className="text-center text-xs font-medium text-muted-foreground py-2"
                                    >
                                        {day}
                                    </div>
                                ))}
                            </div>
                            {/* Calendar grid */}
                            <div className="grid grid-cols-7 gap-1">
                                {/* Padding days */}
                                {Array.from({ length: paddingDays }).map((_, i) => (
                                    <div key={`pad-${i}`} className="aspect-square" />
                                ))}
                                {/* Month days */}
                                {monthDays.map((day) => {
                                    const testsOnDay = getTestsForDate(day);
                                    const isSelected = selectedDate && isSameDay(day, selectedDate);
                                    return (
                                        <button
                                            key={day.toISOString()}
                                            onClick={() => setSelectedDate(day)}
                                            className={cn(
                                                'aspect-square p-1 rounded-lg transition-colors text-sm relative',
                                                !isSameMonth(day, currentDate) && 'text-muted-foreground/50',
                                                isToday(day) && 'ring-2 ring-primary',
                                                isSelected && 'bg-primary text-primary-foreground',
                                                !isSelected && 'hover:bg-muted'
                                            )}
                                        >
                                            <span className="block">{format(day, 'd')}</span>
                                            {testsOnDay.length > 0 && (
                                                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                                                    {testsOnDay.slice(0, 3).map((_, i) => (
                                                        <div
                                                            key={i}
                                                            className={cn(
                                                                'w-1 h-1 rounded-full',
                                                                isSelected ? 'bg-primary-foreground' : 'bg-primary'
                                                            )}
                                                        />
                                                    ))}
                                                </div>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar - Upcoming and selected date tests */}
                <div className="space-y-6">
                    {/* Selected date tests */}
                    {selectedDate && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">
                                    {format(selectedDate, 'EEEE, MMMM d')}
                                </CardTitle>
                                <CardDescription>
                                    {getTestsForDate(selectedDate).length} scheduled tests
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                {getTestsForDate(selectedDate).length > 0 ? (
                                    <div className="space-y-3">
                                        {getTestsForDate(selectedDate).map((test) => (
                                            <div
                                                key={test.id}
                                                className="p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                                            >
                                                <div className="font-medium text-sm text-foreground">{test.title}</div>
                                                <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                                    <ClockIcon className="w-3 h-3" />
                                                    {test.time}
                                                </div>
                                                {test.location && (
                                                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                                        <MapPinIcon className="w-3 h-3" />
                                                        {test.location}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-6 text-sm text-muted-foreground">
                                        No tests scheduled for this day
                                    </div>
                                )}
                                <Button
                                    variant="outline"
                                    className="w-full mt-4"
                                    onClick={() => {
                                        setNewTest({ ...newTest, date: format(selectedDate, 'yyyy-MM-dd') });
                                        setShowScheduleDialog(true);
                                    }}
                                >
                                    <PlusIcon data-icon="inline-start" className="w-4 h-4" />
                                    Schedule for this day
                                </Button>
                            </CardContent>
                        </Card>
                    )}

                    {/* Upcoming tests */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Upcoming Tests</CardTitle>
                            <CardDescription>Next 7 days</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {scheduledTests
                                    .filter((t) => {
                                        const testDate = new Date(t.date);
                                        const today = new Date();
                                        const weekAhead = addDays(today, 7);
                                        return testDate >= today && testDate <= weekAhead;
                                    })
                                    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                                    .map((test) => (
                                        <div
                                            key={test.id}
                                            className="p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <div>
                                                    <div className="font-medium text-sm text-foreground">{test.title}</div>
                                                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                                        <CalendarIcon className="w-3 h-3" />
                                                        {format(new Date(test.date), 'EEE, MMM d')} at {test.time}
                                                    </div>
                                                </div>
                                                <Badge variant="outline" className="text-[10px] shrink-0">
                                                    <RepeatIcon className="w-3 h-3 mr-1" />
                                                    {test.frequency}
                                                </Badge>
                                            </div>
                                            {test.assignedTo && (
                                                <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                                                    <UserIcon className="w-3 h-3" />
                                                    {mockUsers.find((u) => u.id === test.assignedTo)?.name || 'Unassigned'}
                                                </div>
                                            )}
                                            {test.subscribers.length > 0 && (
                                                <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                                    <BellIcon className="w-3 h-3" />
                                                    {test.subscribers.length} subscriber{test.subscribers.length > 1 ? 's' : ''}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
