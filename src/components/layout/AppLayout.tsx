import * as React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    LayoutDashboardIcon,
    FlaskConicalIcon,
    CalendarIcon,
    UploadIcon,
    LogOutIcon,
    UserIcon,
    SettingsIcon,
    BellIcon,
    MenuIcon,
    XIcon,
    ChevronDownIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboardIcon },
    { path: '/tests/new', label: 'New Test', icon: FlaskConicalIcon },
    { path: '/calendar', label: 'Calendar', icon: CalendarIcon },
    { path: '/upload', label: 'Upload', icon: UploadIcon },
];

export function AppLayout() {
    const { user, organization, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    // Redirect to login if not authenticated
    React.useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login');
        }
    }, [isAuthenticated, navigate]);

    if (!isAuthenticated) {
        return null;
    }

    return (
        <div className="bg-background min-h-screen flex flex-col">
            {/* Header */}
            <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/60 rounded-lg flex items-center justify-center">
                                <FlaskConicalIcon className="w-5 h-5 text-primary-foreground" />
                            </div>
                            <div className="hidden sm:block">
                                <div className="text-sm font-semibold text-foreground">LayerLogic</div>
                                <div className="text-xs text-muted-foreground">{organization?.name}</div>
                            </div>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-1">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    className={({ isActive }) =>
                                        cn(
                                            'flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg transition-colors',
                                            isActive
                                                ? 'bg-primary/10 text-primary'
                                                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                        )
                                    }
                                >
                                    <item.icon className="w-4 h-4" />
                                    {item.label}
                                </NavLink>
                            ))}
                        </nav>

                        {/* Right side */}
                        <div className="flex items-center gap-2">
                            {/* Notifications */}
                            <Button variant="ghost" size="icon" className="relative">
                                <BellIcon className="w-4 h-4" />
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
                            </Button>

                            {/* User menu */}
                            <DropdownMenu>
                                <DropdownMenuTrigger
                                    render={
                                        <Button variant="ghost" size="sm" className="gap-2">
                                            <div className="w-6 h-6 bg-gradient-to-br from-primary to-primary/60 rounded-full flex items-center justify-center">
                                                <span className="text-[10px] font-medium text-primary-foreground">
                                                    {user?.name?.charAt(0) || 'U'}
                                                </span>
                                            </div>
                                            <span className="hidden sm:inline text-xs">{user?.name?.split(' ')[0]}</span>
                                            <ChevronDownIcon className="w-3 h-3 text-muted-foreground" />
                                        </Button>
                                    }
                                />
                                <DropdownMenuContent align="end" className="w-56">
                                    <DropdownMenuGroup>
                                        <DropdownMenuLabel>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-medium">{user?.name}</span>
                                                <span className="text-xs text-muted-foreground">{user?.email}</span>
                                            </div>
                                        </DropdownMenuLabel>
                                    </DropdownMenuGroup>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuGroup>
                                        <DropdownMenuItem>
                                            <UserIcon className="w-4 h-4" />
                                            Profile
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                            <SettingsIcon className="w-4 h-4" />
                                            Settings
                                        </DropdownMenuItem>
                                    </DropdownMenuGroup>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuGroup>
                                        <DropdownMenuItem
                                            variant="destructive"
                                            onClick={() => {
                                                logout();
                                                navigate('/login');
                                            }}
                                        >
                                            <LogOutIcon className="w-4 h-4" />
                                            Sign Out
                                        </DropdownMenuItem>
                                    </DropdownMenuGroup>
                                </DropdownMenuContent>
                            </DropdownMenu>

                            {/* Mobile menu button */}
                            <Button
                                variant="ghost"
                                size="icon"
                                className="md:hidden"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            >
                                {mobileMenuOpen ? <XIcon className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-border bg-card/95 backdrop-blur-sm">
                        <nav className="px-4 py-3 space-y-1">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({ isActive }) =>
                                        cn(
                                            'flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors',
                                            isActive
                                                ? 'bg-primary/10 text-primary'
                                                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                        )
                                    }
                                >
                                    <item.icon className="w-4 h-4" />
                                    {item.label}
                                </NavLink>
                            ))}
                        </nav>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className="flex-1">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                    <Outlet />
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-border py-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
                        <span>© 2024 LayerLogic. All rights reserved.</span>
                        <span>Quality Assurance Testing Platform v1.0</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
