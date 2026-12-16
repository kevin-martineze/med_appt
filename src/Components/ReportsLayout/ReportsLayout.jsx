import React from 'react';
import './ReportsLayout.css';

// Reports available for the patient
const REPORTS = [
  { id: 1, doctor: 'Dr. Jiao Yang', speciality: 'Dentist', file: '/patient_report.pdf' },
  { id: 2, doctor: 'Dr. Elizabeth Clark', speciality: 'Gynecologist/Obstetrician', file: '/patient_report.pdf' },
];

// Table of reports with buttons to view and download each one
const ReportsLayout = () => {
  return (
    <div className="reports-container">
      <h1>Reports</h1>
      {REPORTS.length === 0 ? (
        <p className="reports-empty">You have no reports yet.</p>
      ) : (
        <div className="reports-table-wrapper">
          <table className="reports-table">
            <thead>
              <tr>
                <th>Serial Number</th>
                <th>Doctor Name</th>
                <th>Doctor Speciality</th>
                <th>View Report</th>
                <th>Download Report</th>
              </tr>
            </thead>
            <tbody>
              {REPORTS.map((report, index) => (
                <tr key={report.id}>
                  <td>{index + 1}</td>
                  <td>{report.doctor}</td>
                  <td>{report.speciality}</td>
                  <td>
                    {/* Opens the report in a new tab */}
                    <a href={report.file} target="_blank" rel="noreferrer" className="report-link">
                      View Report
                    </a>
                  </td>
                  <td>
                    {/* The download attribute saves the file instead of opening it */}
                    <a href={report.file} download="patient_report.pdf" className="report-link report-link--download">
                      Download Report
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ReportsLayout;
