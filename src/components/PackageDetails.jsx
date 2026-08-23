import { useState } from 'react';

export default function PackageDetails({ pkg }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <ul className="package-features">
        {pkg.features.map((f, i) => <li key={i}>{f}</li>)}
      </ul>
      <div className="accordion-wrapper" style={{ marginBottom: '1rem' }}>
        <button className={`accordion-toggle ${expanded ? 'expanded' : ''}`} onClick={() => setExpanded(!expanded)}>
          View Full Details 
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div className={`accordion-content ${expanded ? 'expanded' : ''}`}>
          {pkg.detailedSections && Object.entries(pkg.detailedSections).map(([key, items]) => {
            const sectionName = key.replace(/([A-Z])/g, ' $1').trim();
            return (
              <div key={key}>
                <div className="accordion-section-title" style={{textTransform: 'capitalize'}}>{sectionName}</div>
                <ul style={{marginBottom: '1rem', paddingLeft: 0, listStyle: 'none'}}>
                  {items.map((item, i) => (
                    <li key={i}>
                      <strong style={{ color: 'var(--color-text-main)' }}>{item.title}</strong><br/>
                      {item.description}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          
          <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px dashed var(--color-border)' }}>
            <div style={{
              background: 'var(--color-surface)',
              padding: '1rem',
              borderRadius: '0.5rem',
              borderLeft: '3px solid var(--color-accent)',
              marginBottom: '1rem',
              textAlign: 'left'
            }}>
              <h5 style={{ color: 'var(--color-accent)', margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>Built-Up Area Measurement Guidelines</h5>
              <ol style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--color-text-main)', fontSize: '0.8rem', lineHeight: 1.5 }}>
                <li>Ground floor area will be considered as site area for measurement of built up area.</li>
                <li>All other floors will be considered as slab area including balconies and utilities, common areas and staircase for measurement of built up area.</li>
                <li>All double heights inside the building will be considered as full built up areas and no deduction for slab will be made in the measurements of built up area.</li>
                <li>Terrace area lift machine room, water tank, staircase head room etc will be measured as slab areas.</li>
              </ol>
            </div>

            <div style={{
              background: 'var(--color-surface)',
              padding: '1rem',
              borderRadius: '0.5rem',
              borderLeft: '3px solid #4b6f93',
              textAlign: 'left'
            }}>
              <h5 style={{ color: '#4b6f93', margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>Standard Client Terms & Scope of Work</h5>
              <div style={{ color: 'var(--color-text-main)', fontSize: '0.8rem', lineHeight: 1.5 }}>
                <p style={{ margin: '0 0 0.5rem 0' }}><strong>Sanctions & Utilities:</strong> Governmental Liaisoning, plan approvals, BESCOM deposits, BWSSB connections, and temporary site utilities are under the client's scope.</p>
                <p style={{ margin: 0 }}><strong>Taxes & Validity:</strong> Quoted rates are exclusive of GST (Standard 18% applicable). Rates reflect current market indexes and are subject to final contract signing.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
