import { NextPage } from 'next';

const Home: NextPage = () => {
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui', background: '#f8fafc', minHeight: '100vh' }}>
      <h1>SolarLead RO</h1>
      <p>Get matched with available solar installers in your area.</p>
      <p>Demand is exploding. Qualified installers are scarce. We connect them fast.</p>
      <form style={{ maxWidth: '400px', marginTop: '2rem' }}>
        <label>County / City</label>
        <input placeholder="e.g. Bucuresti or Cluj" style={{ display: 'block', width: '100%', padding: '0.5rem', margin: '0.5rem 0' }} />
        <label>Average monthly electricity bill (RON)</label>
        <input type="number" placeholder="500" style={{ display: 'block', width: '100%', padding: '0.5rem', margin: '0.5rem 0' }} />
        <label>Roof type</label>
        <select style={{ display: 'block', width: '100%', padding: '0.5rem', margin: '0.5rem 0' }}>
          <option>Pitched roof</option>
          <option>Flat roof</option>
          <option>Not sure</option>
        </select>
        <button type="submit" style={{ padding: '0.75rem 1.5rem', background: '#16a34a', color: 'white', border: 'none', borderRadius: '4px' }}>
          Get free quotes
        </button>
      </form>
    </div>
  );
};

export default Home;
