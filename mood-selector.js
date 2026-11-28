const selector = document.querySelector('#mood-selector');
const promptPanel = selector.querySelector('.mood-prompt');
const options = selector.querySelector('.mood-options');
const result = selector.querySelector('.mood-result');
const resultHeading = result.querySelector('h2');
const resultTitle = result.querySelector('.mood-result-title');
const resultHook = result.querySelector('.mood-result-hook');
const resultArtwork = result.querySelector('.mood-result-art');
const explore = result.querySelector('.mood-explore');
let previousChoice;

const choices = Array.from(options.querySelectorAll('button[data-book]'), button => {
  const card = document.getElementById(button.dataset.book);
  return {
    button,
    card,
    title: card?.querySelector('h3'),
    hook: card?.querySelector('.hook'),
    artwork: card?.querySelector('.book-heading img'),
  };
});

if (choices.every(({card, title, hook, artwork}) => card && title && hook && artwork)) {
  for (const {button, card, title, hook, artwork} of choices) {
    const thumbnail = artwork.cloneNode();
    thumbnail.removeAttribute('loading');
    button.prepend(thumbnail);

    button.addEventListener('click', () => {
      previousChoice = button;
      resultTitle.textContent = title.textContent;
      resultHeading.setAttribute('aria-label', `Your next read: ${title.textContent}`);
      resultHook.textContent = hook.textContent;
      const illustration = artwork.cloneNode();
      illustration.removeAttribute('loading');
      resultArtwork.replaceChildren(illustration);
      explore.href = `#${card.id}`;
      explore.textContent = `Explore ${title.textContent}`;
      promptPanel.hidden = true;
      result.hidden = false;
      resultHeading.focus();
    });
  }

  result.querySelector('.mood-reset').addEventListener('click', () => {
    result.hidden = true;
    promptPanel.hidden = false;
    previousChoice.focus();
  });

  options.hidden = false;
}
