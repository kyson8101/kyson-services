(function injectDocConfig() {
  const config = window.docConfig || {};

  document.querySelectorAll("[data-field]").forEach((el) => {
    const key = el.dataset.field;
    const value = config[key];

    if (value !== undefined && value !== null && value !== "") {
      el.textContent = value;
    }
  });
})();
