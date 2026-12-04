const currentYear = new Date().getFullYear();

export default function Footer({ name }) {
  return (
    <footer className='site-footer'>
      <p className='muted'>© {currentYear} {name}</p>
    </footer>
  );
}
