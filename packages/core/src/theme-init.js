// Runs in the head, before the stylesheets, so the stored theme never flashes.
try {
  const theme = localStorage.getItem("kd-theme");
  if (theme === "dark" || theme === "light")
    document.documentElement.dataset.theme = theme;
} catch {
  // Blocked storage: the page follows the device
}
