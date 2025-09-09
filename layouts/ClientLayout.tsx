import React from 'react';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import BookingSidebar from '../components/booking/BookingSidebar';
import AuthModal from '../components/auth/AuthModal';
import type { UserRole, ClientView, RoomInfo } from '../types';
import type { SearchCriteria } from '../types';

interface ClientLayoutProps {
    children: React.ReactNode;
    onNavigate: (view: ClientView) => void;
    userRole: UserRole | null;
    userName: string | null;
    onLogin: (email: string) => void;
    onSignup: (name: string, email: string) => void;
    onLogout: () => void;
    onSwitchToAdmin: () => void;
    isBookingSidebarOpen: boolean;
    onBookNowClick: () => void;
    onSearch: (criteria: SearchCriteria) => void;
    isAuthModalOpen: boolean;
    onOpenAuthModal: () => void;
    onCloseAuthModal: () => void;
    hasConfirmedBookings: boolean;
    onSelectRoom: (room: RoomInfo) => void;
}

const ClientLayout: React.FC<ClientLayoutProps> = ({
    children,
    onNavigate,
    userRole,
    userName,
    onLogin,
    onSignup,
    onLogout,
    onSwitchToAdmin,
    isBookingSidebarOpen,
    onBookNowClick,
    onSearch,
    isAuthModalOpen,
    onOpenAuthModal,
    onCloseAuthModal,
    hasConfirmedBookings,
    onSelectRoom
}) => {
    return (
        <div className="flex flex-col min-h-screen font-sans bg-gray-50">
            <Header
                onNavigate={onNavigate}
                userRole={userRole}
                userName={userName}
                onLogout={onLogout}
                onSwitchToAdmin={onSwitchToAdmin}
                onBookNowClick={onBookNowClick}
                onOpenAuthModal={onOpenAuthModal}
                hasConfirmedBookings={hasConfirmedBookings}
                onSelectRoom={onSelectRoom}
            />
            <main className="flex-grow">
                {children}
            </main>
            <Footer />
            <BookingSidebar 
                isOpen={isBookingSidebarOpen}
                onClose={onBookNowClick}
                onSearch={onSearch}
            />
            {isAuthModalOpen && (
                <AuthModal
                    onClose={onCloseAuthModal}
                    onLogin={onLogin}
                    onSignup={onSignup}
                />
            )}
        </div>
    );
};

export default ClientLayout;