import * as React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FlaskConicalIcon, UserIcon, MailIcon, PhoneIcon, BuildingIcon, HashIcon, LockIcon, ArrowRightIcon, CheckCircleIcon } from 'lucide-react';

export function SignUpPage() {
    const { signUp } = useAuth();
    const navigate = useNavigate();
    const [step, setStep] = React.useState(1);
    const [isLoading, setIsLoading] = React.useState(false);

    const [userData, setUserData] = React.useState({
        name: '',
        email: '',
        phone: '',
        position: '',
        password: '',
        confirmPassword: '',
    });

    const [orgData, setOrgData] = React.useState({
        name: '',
        number: '',
    });

    const handleUserSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (userData.password !== userData.confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        setStep(2);
    };

    const handleOrgSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await signUp(userData, orgData);
            setStep(3);
            setTimeout(() => {
                navigate('/dashboard');
            }, 2000);
        } catch (error) {
            console.error('Signup failed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />

            {/* Decorative elements */}
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

            <div className="relative w-full max-w-md">
                {/* Logo */}
                <div className="flex items-center justify-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center shadow-lg shadow-primary/25">
                        <FlaskConicalIcon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">LayerLogic</h1>
                        <p className="text-xs text-muted-foreground">Quality Assurance Platform</p>
                    </div>
                </div>

                {/* Progress steps */}
                <div className="flex items-center justify-center gap-2 mb-6">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className="flex items-center gap-2">
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${s < step
                                        ? 'bg-primary text-primary-foreground'
                                        : s === step
                                            ? 'bg-primary/20 text-primary border-2 border-primary'
                                            : 'bg-muted text-muted-foreground'
                                    }`}
                            >
                                {s < step ? <CheckCircleIcon className="w-4 h-4" /> : s}
                            </div>
                            {s < 3 && (
                                <div
                                    className={`w-12 h-0.5 ${s < step ? 'bg-primary' : 'bg-muted'
                                        }`}
                                />
                            )}
                        </div>
                    ))}
                </div>

                <Card className="border-border/50 bg-card/80 backdrop-blur-sm shadow-2xl">
                    {step === 1 && (
                        <>
                            <CardHeader className="text-center">
                                <CardTitle className="text-xl">Create your account</CardTitle>
                                <CardDescription>
                                    Start with your personal information
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleUserSubmit}>
                                    <FieldGroup>
                                        <Field>
                                            <FieldLabel htmlFor="name">Full Name</FieldLabel>
                                            <div className="relative">
                                                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                                <Input
                                                    id="name"
                                                    placeholder="John Doe"
                                                    value={userData.name}
                                                    onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                                                    className="pl-10"
                                                    required
                                                />
                                            </div>
                                        </Field>

                                        <Field>
                                            <FieldLabel htmlFor="email">Email Address</FieldLabel>
                                            <div className="relative">
                                                <MailIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    placeholder="name@company.com"
                                                    value={userData.email}
                                                    onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                                                    className="pl-10"
                                                    required
                                                />
                                            </div>
                                        </Field>

                                        <div className="grid grid-cols-2 gap-4">
                                            <Field>
                                                <FieldLabel htmlFor="phone">Phone</FieldLabel>
                                                <div className="relative">
                                                    <PhoneIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                                    <Input
                                                        id="phone"
                                                        placeholder="+47 123 45 678"
                                                        value={userData.phone}
                                                        onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                                                        className="pl-10"
                                                    />
                                                </div>
                                            </Field>

                                            <Field>
                                                <FieldLabel htmlFor="position">Position</FieldLabel>
                                                <Input
                                                    id="position"
                                                    placeholder="QA Manager"
                                                    value={userData.position}
                                                    onChange={(e) => setUserData({ ...userData, position: e.target.value })}
                                                />
                                            </Field>
                                        </div>

                                        <Field>
                                            <FieldLabel htmlFor="password">Password</FieldLabel>
                                            <div className="relative">
                                                <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                                <Input
                                                    id="password"
                                                    type="password"
                                                    placeholder="••••••••"
                                                    value={userData.password}
                                                    onChange={(e) => setUserData({ ...userData, password: e.target.value })}
                                                    className="pl-10"
                                                    required
                                                    minLength={6}
                                                />
                                            </div>
                                        </Field>

                                        <Field>
                                            <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
                                            <div className="relative">
                                                <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                                <Input
                                                    id="confirmPassword"
                                                    type="password"
                                                    placeholder="••••••••"
                                                    value={userData.confirmPassword}
                                                    onChange={(e) => setUserData({ ...userData, confirmPassword: e.target.value })}
                                                    className="pl-10"
                                                    required
                                                />
                                            </div>
                                        </Field>

                                        <Button type="submit" className="w-full">
                                            Continue
                                            <ArrowRightIcon data-icon="inline-end" className="w-4 h-4" />
                                        </Button>
                                    </FieldGroup>
                                </form>
                            </CardContent>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <CardHeader className="text-center">
                                <CardTitle className="text-xl">Organization Details</CardTitle>
                                <CardDescription>
                                    Set up your organization workspace
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleOrgSubmit}>
                                    <FieldGroup>
                                        <Field>
                                            <FieldLabel htmlFor="orgName">Organization Name</FieldLabel>
                                            <div className="relative">
                                                <BuildingIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                                <Input
                                                    id="orgName"
                                                    placeholder="Fresh Catch Fisheries"
                                                    value={orgData.name}
                                                    onChange={(e) => setOrgData({ ...orgData, name: e.target.value })}
                                                    className="pl-10"
                                                    required
                                                />
                                            </div>
                                        </Field>

                                        <Field>
                                            <FieldLabel htmlFor="orgNumber">Organization Number</FieldLabel>
                                            <div className="relative">
                                                <HashIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                                <Input
                                                    id="orgNumber"
                                                    placeholder="ORG-2024-001"
                                                    value={orgData.number}
                                                    onChange={(e) => setOrgData({ ...orgData, number: e.target.value })}
                                                    className="pl-10"
                                                    required
                                                />
                                            </div>
                                        </Field>

                                        <div className="flex gap-3">
                                            <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
                                                Back
                                            </Button>
                                            <Button type="submit" className="flex-1" disabled={isLoading}>
                                                {isLoading ? 'Creating...' : 'Create Account'}
                                                <ArrowRightIcon data-icon="inline-end" className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </FieldGroup>
                                </form>
                            </CardContent>
                        </>
                    )}

                    {step === 3 && (
                        <>
                            <CardHeader className="text-center">
                                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CheckCircleIcon className="w-8 h-8 text-primary" />
                                </div>
                                <CardTitle className="text-xl">Account Created!</CardTitle>
                                <CardDescription>
                                    Your workspace is ready. Redirecting to dashboard...
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-1 bg-muted rounded-full overflow-hidden">
                                    <div className="h-full bg-primary animate-pulse" style={{ width: '100%' }} />
                                </div>
                            </CardContent>
                        </>
                    )}

                    {step < 3 && (
                        <div className="px-6 pb-6 pt-0 text-center">
                            <p className="text-xs text-muted-foreground">
                                Already have an account?{' '}
                                <Link to="/login" className="text-primary hover:underline font-medium">
                                    Sign in
                                </Link>
                            </p>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}
