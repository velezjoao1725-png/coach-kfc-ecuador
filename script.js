document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll("[data-target]");

  counters.forEach(counter => {
    const target = Number(counter.getAttribute("data-target"));
    counter.innerText = target;
  });
});