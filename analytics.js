(() => {
  const GA_MEASUREMENT_ID = "G-7B714QQYS5";
  const isValidMeasurementId = /^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID)
    && GA_MEASUREMENT_ID !== "G-XXXXXXXXXX";

  if (!isValidMeasurementId || !/^https?:$/i.test(window.location.protocol)) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(tag);
})();
