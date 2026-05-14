const ThemeToggle = ({ theme, onToggle }) => {
  return (
    <button className="btn secondary" onClick={onToggle} aria-label="Toggle theme">
      {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
};

export default ThemeToggle;
