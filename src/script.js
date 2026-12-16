// Kopiér-knapper til prompts
const knapper = document.querySelectorAll('.copy-btn');

knapper.forEach((knap) => {
  knap.addEventListener('click', async () => {
    // Find <pre> i samme boks som knappen
    const tekst = knap.parentElement.querySelector('pre').textContent;

    try {
      await navigator.clipboard.writeText(tekst);
      knap.textContent = 'Kopieret!';
    } catch (fejl) {
      knap.textContent = 'Kunne ikke kopiere';
    }

    // Sæt teksten tilbage efter 2 sekunder
    setTimeout(() => {
      knap.textContent = 'Kopiér';
    }, 2000);
  });
});
