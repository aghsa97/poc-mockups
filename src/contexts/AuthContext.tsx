import * as React from 'react';
import { currentUser, currentOrganization, type User, type Organization } from '@/data/mockData';

interface AuthContextType {
    user: User | null;
    organization: Organization | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    signUp: (userData: Partial<User>, orgData: Partial<Organization>) => Promise<boolean>;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = React.useState<User | null>(null);
    const [organization, setOrganization] = React.useState<Organization | null>(null);

    // Auto-login for demo purposes
    React.useEffect(() => {
        const storedAuth = localStorage.getItem('layerlogic-auth');
        if (storedAuth === 'true') {
            setUser(currentUser);
            setOrganization(currentOrganization);
        }
    }, []);

    const login = async (email: string, _password: string): Promise<boolean> => {
        // Mock login - accept any credentials for demo
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call

        if (email) {
            setUser(currentUser);
            setOrganization(currentOrganization);
            localStorage.setItem('layerlogic-auth', 'true');
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        setOrganization(null);
        localStorage.removeItem('layerlogic-auth');
    };

    const signUp = async (
        userData: Partial<User>,
        orgData: Partial<Organization>
    ): Promise<boolean> => {
        await new Promise(resolve => setTimeout(resolve, 800)); // Simulate API call

        // Mock signup - create user with provided data
        const newUser: User = {
            id: `user-${Date.now()}`,
            name: userData.name || 'New User',
            email: userData.email || '',
            phone: userData.phone || '',
            position: userData.position || '',
            organizationId: `org-${Date.now()}`,
        };

        const newOrg: Organization = {
            id: newUser.organizationId,
            name: orgData.name || 'New Organization',
            number: orgData.number || `ORG-${Date.now()}`,
            ownerId: newUser.id,
            members: [newUser.id],
        };

        setUser(newUser);
        setOrganization(newOrg);
        localStorage.setItem('layerlogic-auth', 'true');
        return true;
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                organization,
                isAuthenticated: !!user,
                login,
                logout,
                signUp,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = React.useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
