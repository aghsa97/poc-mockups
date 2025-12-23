import * as React from 'react';
import { Link } from 'react-router-dom';
import { format, subDays, addDays } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    FlaskConicalIcon,
    CalendarIcon,
    UploadIcon,
    TrendingUpIcon,
    TrendingDownIcon,
    ClockIcon,
    CheckCircleIcon,
    XCircleIcon,
    AlertCircleIcon,
    ChevronRightIcon,
    PlusIcon,
    FolderIcon,
    ExternalLinkIcon,
} from 'lucide-react';
import { mockTests, mockScheduledTests, mockGroups, getTestStats } from '@/data/mockData';

export function DashboardPage() {
    const stats = getTestStats();

    return (
        <div className="space-y-8">
            {/* Page header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Monitor your quality assurance testing activities
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Link to="/upload">
                        <Button variant="outline" size="sm">
                            <UploadIcon data-icon="inline-start" className="w-4 h-4" />
                            Upload Files
                        </Button>
                    </Link>
                    <Link to="/tests/new">
                        <Button size="sm">
                            <PlusIcon data-icon="inline-start" className="w-4 h-4" />
                            New Test
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatsCard
                    title="Total Tests"
                    value={stats.total}
                    subtitle="All completed tests"
                    icon={FlaskConicalIcon}
                    trend={{ value: 12, isPositive: true }}
                />
                <StatsCard
                    title="Positive Rate"
                    value={`${stats.positiveRate}%`}
                    subtitle={`${stats.positive} positive detected`}
                    icon={AlertCircleIcon}
                    trend={{ value: 2.3, isPositive: false }}
                    variant="warning"
                />
                <StatsCard
                    title="Tests Running"
                    value={stats.pending}
                    subtitle="Currently in progress"
                    icon={ClockIcon}
                    variant="info"
                />
                <StatsCard
                    title="Scheduled"
                    value={stats.scheduled}
                    subtitle="Upcoming tests"
                    icon={CalendarIcon}
                    variant="success"
                />
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Recent tests */}
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader className="flex-row items-center justify-between">
                            <div>
                                <CardTitle>Recent Tests</CardTitle>
                                <CardDescription>Latest test results and status</CardDescription>
                            </div>
                            <Link to="/tests/new">
                                <Button variant="ghost" size="sm">
                                    View All
                                    <ChevronRightIcon data-icon="inline-end" className="w-4 h-4" />
                                </Button>
                            </Link>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {mockTests.slice(0, 5).map((test) => (
                                    <Link
                                        key={test.id}
                                        to={`/tests/${test.id}`}
                                        className="flex items-center gap-4 p-3 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors group"
                                    >
                                        <div
                                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${test.status === 'completed'
                                                    ? test.result === 'positive'
                                                        ? 'bg-destructive/10 text-destructive'
                                                        : 'bg-green-500/10 text-green-500'
                                                    : 'bg-primary/10 text-primary'
                                                }`}
                                        >
                                            {test.status === 'completed' ? (
                                                test.result === 'positive' ? (
                                                    <XCircleIcon className="w-5 h-5" />
                                                ) : (
                                                    <CheckCircleIcon className="w-5 h-5" />
                                                )
                                            ) : (
                                                <ClockIcon className="w-5 h-5 animate-pulse" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-medium text-foreground truncate">
                                                    {test.location}
                                                </span>
                                                {test.isExternal && (
                                                    <Badge variant="outline" className="text-[10px] px-1.5">
                                                        <ExternalLinkIcon className="w-3 h-3 mr-1" />
                                                        External
                                                    </Badge>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <span className="text-xs text-muted-foreground">
                                                    {format(new Date(test.createdAt), 'MMM d, yyyy • HH:mm')}
                                                </span>
                                                {test.groupId && (
                                                    <Badge variant="secondary" className="text-[10px] px-1.5">
                                                        <FolderIcon className="w-3 h-3 mr-1" />
                                                        {mockGroups.find(g => g.id === test.groupId)?.name}
                                                    </Badge>
                                                )}
                                            </div>
                                        </div>
                                        <Badge
                                            variant={
                                                test.status === 'completed'
                                                    ? test.result === 'positive'
                                                        ? 'destructive'
                                                        : 'default'
                                                    : 'secondary'
                                            }
                                        >
                                            {test.status === 'completed'
                                                ? test.result === 'positive'
                                                    ? 'Positive'
                                                    : 'Negative'
                                                : 'Running'}
                                        </Badge>
                                        <ChevronRightIcon className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                                    </Link>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Upcoming tests calendar */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader className="flex-row items-center justify-between">
                            <div>
                                <CardTitle>Upcoming Tests</CardTitle>
                                <CardDescription>Scheduled for this week</CardDescription>
                            </div>
                            <Link to="/calendar">
                                <Button variant="ghost" size="icon-sm">
                                    <CalendarIcon className="w-4 h-4" />
                                </Button>
                            </Link>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {mockScheduledTests.map((scheduled) => (
                                    <div
                                        key={scheduled.id}
                                        className="p-3 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
                                    >
                                        <div className="flex items-start justify-between gap-2">
                                            <div>
                                                <div className="text-sm font-medium text-foreground">
                                                    {scheduled.title}
                                                </div>
                                                <div className="text-xs text-muted-foreground mt-0.5">
                                                    {scheduled.location}
                                                </div>
                                            </div>
                                            <Badge variant="outline" className="text-[10px] shrink-0">
                                                {scheduled.frequency}
                                            </Badge>
                                        </div>
                                        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                                            <CalendarIcon className="w-3 h-3" />
                                            {format(new Date(scheduled.date), 'MMM d')} at {scheduled.time}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Link to="/calendar" className="block mt-4">
                                <Button variant="outline" className="w-full">
                                    <PlusIcon data-icon="inline-start" className="w-4 h-4" />
                                    Schedule Test
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>

                    {/* Quick actions */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-2">
                                <Link to="/tests/new">
                                    <Button variant="outline" className="w-full h-auto py-3 flex-col gap-1">
                                        <FlaskConicalIcon className="w-5 h-5" />
                                        <span className="text-xs">New Test</span>
                                    </Button>
                                </Link>
                                <Link to="/upload">
                                    <Button variant="outline" className="w-full h-auto py-3 flex-col gap-1">
                                        <UploadIcon className="w-5 h-5" />
                                        <span className="text-xs">Upload</span>
                                    </Button>
                                </Link>
                                <Link to="/calendar">
                                    <Button variant="outline" className="w-full h-auto py-3 flex-col gap-1">
                                        <CalendarIcon className="w-5 h-5" />
                                        <span className="text-xs">Calendar</span>
                                    </Button>
                                </Link>
                                <Button variant="outline" className="w-full h-auto py-3 flex-col gap-1">
                                    <FolderIcon className="w-5 h-5" />
                                    <span className="text-xs">Groups</span>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

interface StatsCardProps {
    title: string;
    value: number | string;
    subtitle: string;
    icon: React.ElementType;
    trend?: { value: number; isPositive: boolean };
    variant?: 'default' | 'warning' | 'success' | 'info';
}

function StatsCard({ title, value, subtitle, icon: Icon, trend, variant = 'default' }: StatsCardProps) {
    const variantStyles = {
        default: 'from-primary/10 to-primary/5 text-primary',
        warning: 'from-amber-500/10 to-amber-500/5 text-amber-500',
        success: 'from-green-500/10 to-green-500/5 text-green-500',
        info: 'from-blue-500/10 to-blue-500/5 text-blue-500',
    };

    return (
        <Card className="overflow-hidden">
            <CardContent className="p-4">
                <div className="flex items-start justify-between">
                    <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br ${variantStyles[variant]}`}
                    >
                        <Icon className="w-5 h-5" />
                    </div>
                    {trend && (
                        <div
                            className={`flex items-center gap-0.5 text-xs font-medium ${trend.isPositive ? 'text-green-500' : 'text-destructive'
                                }`}
                        >
                            {trend.isPositive ? (
                                <TrendingUpIcon className="w-3 h-3" />
                            ) : (
                                <TrendingDownIcon className="w-3 h-3" />
                            )}
                            {trend.value}%
                        </div>
                    )}
                </div>
                <div className="mt-3">
                    <div className="text-2xl font-bold text-foreground">{value}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{subtitle}</div>
                </div>
            </CardContent>
        </Card>
    );
}
