import React from 'react';
import type { BookingActivity, BookingDetails } from '../types';
import { BriefcaseIcon } from '../components/icons';
import { ROOM_DETAILS } from '../constants';

interface MyBookingsPageProps {
    bookings: BookingActivity[];
    userName: string | null;
}

const statusClasses: Record<BookingDetails['status'], { border: string, background: string, text: string }> = {
    pending:   { border: 'border-yellow-500', background: 'bg-yellow-50', text: 'text-yellow-800' },
    confirmed: { border: 'border-green-500',  background: 'bg-green-50',  text: 'text-green-800' },
    cancelled: { border: 'border-red-500',    background: 'bg-red-50',    text: 'text-red-800'   },
    declined:  { border: 'border-gray-500',   background: 'bg-gray-50',   text: 'text-gray-800'  }
};

const BookingCard: React.FC<{ booking: BookingActivity }> = ({ booking }) => {
    const room = ROOM_DETAILS.find(r => r.id === booking.details.roomId);
    if (!room) return null;
    
    const classes = statusClasses[booking.details.status];

    return (
        <div className={`bg-white rounded-lg shadow-md overflow-hidden border-l-4 ${classes.border}`}>
            <div className="p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-800">{room.name}</h3>
                        <p className="text-sm text-gray-500">{booking.details.checkIn} to {booking.details.checkOut}</p>
                    </div>
                    <span className={`mt-2 sm:mt-0 px-3 py-1 text-sm font-semibold rounded-full capitalize ${classes.background} ${classes.text}`}>
                        {booking.details.status}
                    </span>
                </div>
                <div className="mt-4 pt-4 border-t">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div><span className="font-semibold text-gray-600">Confirmation ID:</span> {booking.id}</div>
                        <div><span className="font-semibold text-gray-600">Total Price:</span> ₱{booking.details.price.toLocaleString()}</div>
                        <div><span className="font-semibold text-gray-600">Contact:</span> {booking.details.contactNumber}</div>
                        <div><span className="font-semibold text-gray-600">Email:</span> {booking.details.email}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const MyBookingsPage: React.FC<MyBookingsPageProps> = ({ bookings, userName }) => {
    if (!userName) {
        return <div className="text-center py-20">Please log in to see your bookings.</div>;
    }

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 py-12">
                <div className="mb-10">
                    <h1 className="text-4xl font-bold text-gray-800 text-center">My Bookings</h1>
                    <p className="text-lg text-gray-600 text-center mt-2">Here are all your current and past reservations.</p>
                </div>
                
                {bookings.length > 0 ? (
                    <div className="space-y-6 max-w-4xl mx-auto">
                        {bookings.map(booking => (
                            <BookingCard key={booking.id} booking={booking} />
                        ))}
                    </div>
                ) : (
                     <div className="text-center py-16 bg-white rounded-lg shadow-md max-w-2xl mx-auto">
                        <BriefcaseIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-2xl font-semibold text-gray-800">No Bookings Yet</h3>
                        <p className="text-gray-500 mt-2">You haven't made any bookings. Start exploring to find your perfect stay!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyBookingsPage;