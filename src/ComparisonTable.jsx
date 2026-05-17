// src/components/ComparisonTable.jsx
import React from 'react';
import './styles/comparisonTable.css';

const tableData = [
  {
    feature: 'Setup Time',
    altf: 'Instant',
    traditional: 'One to three months',
    coworking: 'Instant',
  },
  {
    feature: 'Privacy',
    altf: 'Full',
    traditional: 'Full',
    coworking: 'Low',
  },
  {
    feature: 'Branding Flexibility',
    altf: 'Available',
    traditional: 'Full',
    coworking: 'None',
  },
  {
    feature: 'Upfront Cost',
    altf: 'Low',
    traditional: 'High capital expense',
    coworking: 'Low',
  },
  {
    feature: 'Lock-in Period',
    altf: 'One to twelve months',
    traditional: 'Three years',
    coworking: 'Monthly',
  },
  {
    feature: 'Admin and Facility Support',
    altf: 'Included',
    traditional: 'Requires vendors',
    coworking: 'Included',
  },
  {
    feature: 'Internet and Utilities',
    altf: 'Included',
    traditional: 'Requires separate setup',
    coworking: 'Included',
  },
];

const ComparisonTable = () => {
  return (
    <section className="ct-section">
      <div className="ct-container">
        <h2>Compare Your Options</h2>
        <div className="ct-table-wrapper">
          <table className="ct-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>alt.f Private Team Room</th>
                <th>Traditional Office Lease</th>
                <th>Open Coworking</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr key={index}>
                  <td>{row.feature}</td>
                  <td>{row.altf}</td>
                  <td>{row.traditional}</td>
                  <td>{row.coworking}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;
