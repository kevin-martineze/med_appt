import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './FindDoctorSearch.css';

// Specialties offered in the search list
const initSpeciality = [
    'Dentist', 'Gynecologist/obstetrician', 'General Physician', 'Dermatologist', 'Ear-nose-throat (ent) Specialist', 'Homeopath', 'Ayurveda'
];

// Search bar to find doctors by specialty for appointment booking
const FindDoctorSearch = () => {
    const [doctorResultHidden, setDoctorResultHidden] = useState(true);
    const [searchDoctor, setSearchDoctor] = useState('');
    const navigate = useNavigate();

    // Only show the specialties that match what the user typed
    const specialities = initSpeciality.filter((speciality) =>
        speciality.toLowerCase().includes(searchDoctor.toLowerCase())
    );

    // Navigate with the selected specialty as a search parameter
    const handleDoctorSelect = (speciality) => {
        setSearchDoctor(speciality);
        setDoctorResultHidden(true);
        navigate(`/booking-consultation?speciality=${encodeURIComponent(speciality)}`);
    };

    return (
        <div className="finddoctor">
            <center>
                <h1>Find a doctor at your own ease</h1>
                <div>
                    <i style={{ color: '#2190FF', fontSize: '10rem' }} className="fa fa-user-md" aria-hidden="true"></i>
                </div>
                <div className="home-search-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div className="doctor-search-box">
                        <input
                            type="text"
                            className="search-doctor-input-box"
                            placeholder="Search doctors by specialty, for example Dentist"
                            aria-label="Search doctors by specialty"
                            onFocus={() => setDoctorResultHidden(false)}
                            onBlur={() => setDoctorResultHidden(true)}
                            value={searchDoctor}
                            onChange={(e) => setSearchDoctor(e.target.value)}
                        />
                        <div className="findiconimg">
                            <img className="findIcon" src="/images/search.svg" alt="" />
                        </div>
                        <div className="search-doctor-input-results" hidden={doctorResultHidden}>
                            {specialities.length > 0 ? (
                                specialities.map((speciality) => (
                                    <div className="search-doctor-result-item" key={speciality} onMouseDown={() => handleDoctorSelect(speciality)}>
                                        <span><img src="/images/search.svg" alt="" style={{ height: '10px', width: '10px' }} width="12" /></span>
                                        <span>{speciality}</span>
                                        <span>SPECIALITY</span>
                                    </div>
                                ))
                            ) : (
                                <div className="search-doctor-result-item"><span></span><span>No specialty matches your search.</span><span></span></div>
                            )}
                        </div>
                    </div>
                </div>
            </center>
        </div>
    );
};

export default FindDoctorSearch;
