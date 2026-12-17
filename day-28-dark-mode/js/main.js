// First: find the switch.
const toggleSwitch = document.querySelector('.theme-switch input');
// Next: check whether a theme was saved on an earlier visit. 
const savedTheme = localStorage.getItem('theme');

// Is the device itself set to dark mode or light mode? 
const deviceIsDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme);

  if (savedTheme === 'dark') {
    toggleSwitch.checked = true;
  }
} else if (deviceIsDark) {
  toggleSwitch.checked = true;
}

/*
    If the switch is checked, set the document to dark theme;
    if it isn't, set it to light theme. (Then, remember the choice.)
*/
function switchTheme(e) {
  if (e.target.checked) {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
  }
}

toggleSwitch.addEventListener('change', switchTheme);