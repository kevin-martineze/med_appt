import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import './InstantConsultationBooking/InstantConsultation.css';
import FindDoctorSearch from './FindDoctorSearch/FindDoctorSearch';
import DoctorCard from './DoctorCard/DoctorCard';

// Page to search doctors by specialty and book or cancel appointments
const BookingConsultation = () => {
    const [searchParams] = useSearchParams();
    const [filteredDoctors, setFilteredDoctors] = useState([]);
    const [isSearched, setIsSearched] = useState(false);
    const [error, setError] = useState('');

    // Fetch the doctors and filter them by the specialty in the URL
    useEffect(() => {
        const speciality = searchParams.get('speciality');
        fetch('https://api.npoint.io/9a5543d36f1460da2f63')
            .then((res) => res.json())
            .then((data) => {
                if (speciality) {
                    const filtered = data.filter(
                        (doctor) => doctor.speciality.toLowerCase() === speciality.toLowerCase()
                    );
                    setFilteredDoctors(filtered);
                    setIsSearched(true);
                } else {
                    setFilteredDoctors([]);
                    setIsSearched(false);
                }
            })
            .catch(() => setError('We could not load the doctors. Check your connection and try again.'));
    }, [searchParams]);

    return (
        <center>
            <div className="searchpage-container">
                <FindDoctorSearch />
                <div className="search-results-container">
                    {error && <p role="alert">{error}</p>}
                    {isSearched && (
                        <center>
                            <h2>{filteredDoctors.length} doctors are available</h2>
                            <h3>Book appointments with minimum wait-time & verified doctor details</h3>
                            {filteredDoctors.length > 0 ? (
                                filteredDoctors.map((doctor) => <DoctorCard className="doctorcard" {...doctor} key={doctor.name} />)
                            ) : (
                                <p>No doctors found for this specialty.</p>
                            )}
                        </center>
                    )}
                </div>
            </div>
        </center>
    );
};

export default BookingConsultation;
