document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("getDirectionsBtn");

  if (!btn) return;

  btn.addEventListener("click", (e) => {
    e.preventDefault();

    const address = "Reshoppit, Silkeborgvej 41, 8000 Aarhus, Denmark";
    //safe url code

    const encodedAddress = encodeURIComponent(address);

    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    window.open(googleMapsUrl, "_blank");
  });
});