import { Link } from 'react-router-dom';
import { PageHeader } from '../../components/layout/PageHeader';
import './commitments.css';

const suppliers = [
  {
    name: 'noissue',
    url: 'https://noissue.co',
    note: 'Recycled, FSC-certified kraft mailers and compostable tissue, stickers, and tape.',
  },
  {
    name: 'EcoEnclose',
    url: 'https://www.ecoenclose.com',
    note: 'Recycled and recyclable shipping boxes and curbside-recyclable product bags.',
  },
  {
    name: 'JusTea',
    url: 'https://justea.com',
    note: 'Farmer-direct, fair trade, and organic tea sourcing as an example of our sourcing goals.',
  },
];

export function CommitmentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="OUR COMMITMENTS / COURSE DEMO"
        title={
          <>
            Gentle on you, <em>gentle on the planet.</em>
          </>
        }
        description="The packaging and sourcing practices Moss & Mind would aim for if it launched for real."
      />
      <div className="commitments-content container">
        <section aria-labelledby="commitments-intro">
          <h2 id="commitments-intro">A concept with good intentions</h2>
          <p>
            Moss & Mind is a CP340 course concept, so nothing here describes an existing supplier
            relationship or a certification we hold. These are the practices we propose for a real
            launch, and the suppliers below are examples we researched.
          </p>
        </section>
        <section aria-labelledby="commitments-packaging">
          <h2 id="commitments-packaging">Packaging that can be recycled or composted</h2>
          <ul>
            <li>Ship in recycled, FSC-certified kraft mailers and boxes instead of virgin plastic.</li>
            <li>Use compostable tissue, stickers, and tape where suppliers certify them.</li>
            <li>Right-size every package so we ship less empty space and less material.</li>
          </ul>
        </section>
        <section aria-labelledby="commitments-sourcing">
          <h2 id="commitments-sourcing">Tea sourced with care</h2>
          <ul>
            <li>Prefer fair trade and organic teas, bought directly from farmers where possible.</li>
            <li>Offer loose-leaf options to cut down on single-use packaging.</li>
          </ul>
        </section>
        <section aria-labelledby="commitments-suppliers">
          <h2 id="commitments-suppliers">Suppliers we researched</h2>
          <ul>
            {suppliers.map((supplier) => (
              <li key={supplier.name}>
                <a href={supplier.url} target="_blank" rel="noopener noreferrer">
                  {supplier.name}
                </a>
                : {supplier.note}
              </li>
            ))}
          </ul>
          <p>
            Check each supplier's own site for current products and certifications. We have no
            agreement with any of them.
          </p>
        </section>
        <Link className="text-link" to="/collection">
          Browse the collection
        </Link>
      </div>
    </>
  );
}
