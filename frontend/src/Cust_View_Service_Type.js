import { useCallback, useEffect, useState } from 'react';
import Section from './components/Section';
import Eyebrow from './components/Eyebrow';
import Button from './components/Button';
import { useToast } from './components/Toast';
import './styles/portals.css';

function CustViewServiceType() {
  const [types, setTypes] = useState([]);
  const { showToast } = useToast();
  const loadTypes = useCallback(async () => {
    try { const result = await fetch('http://localhost:5000/fetch_type'); setTypes(await result.json()); }
    catch { showToast('Could not load service types. Check the API connection.', 'danger'); }
  }, [showToast]);
  useEffect(() => { loadTypes(); }, [loadTypes]);
  return <main><Section><div className="tf-page-head"><Eyebrow>Customer</Eyebrow><h1 className="tf-page-head__title">Choose a service</h1><p className="tf-page-head__lede">Select the care your vehicle needs, then choose a service centre and a convenient date.</p></div></Section><Section tone="paper-2">{types.length ? <div className="tf-service-grid">{types.map((type) => <article className="tf-service-card" key={type.type_id}><img className="tf-service-card__image" src={`http://localhost:5000/type_img/${type.type_img}`} alt={type.service_type} /><div className="tf-service-card__body"><div><h2 className="tf-service-card__title">{type.service_type}</h2><p className="tf-service-card__price">From ₹{type.price}</p></div><Button to={`/cust_book_service/${type.type_id}`}>Book service</Button></div></article>)}</div> : <p className="tf-table-empty">No service types are available yet.</p>}</Section></main>;
}
export default CustViewServiceType;
