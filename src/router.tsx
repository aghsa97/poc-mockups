import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { LoginPage } from '@/pages/LoginPage';
import { SignUpPage } from '@/pages/SignUpPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { NewTestPage } from '@/pages/NewTestPage';
import { TestDetailPage } from '@/pages/TestDetailPage';
import { CalendarPage } from '@/pages/CalendarPage';
import { UploadPage } from '@/pages/UploadPage';
import { ExtractionPreviewPage } from '@/pages/ExtractionPreviewPage';

export const router = createBrowserRouter([
    {
        path: '/login',
        element: <LoginPage />,
    },
    {
        path: '/signup',
        element: <SignUpPage />,
    },
    {
        path: '/',
        element: <AppLayout />,
        children: [
            {
                index: true,
                element: <Navigate to="/dashboard" replace />,
            },
            {
                path: 'dashboard',
                element: <DashboardPage />,
            },
            {
                path: 'tests/new',
                element: <NewTestPage />,
            },
            {
                path: 'tests/:id',
                element: <TestDetailPage />,
            },
            {
                path: 'calendar',
                element: <CalendarPage />,
            },
            {
                path: 'upload',
                element: <UploadPage />,
            },
            {
                path: 'upload/preview',
                element: <ExtractionPreviewPage />,
            },
        ],
    },
]);
