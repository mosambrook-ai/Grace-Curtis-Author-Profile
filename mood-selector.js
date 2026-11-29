const selector = document.querySelector('#mood-selector');
const promptPanel = selector.querySelector('.mood-prompt');
const directOptions = promptPanel.querySelector('.mood-options');
const help = promptPanel.querySelector('.mood-help');
const followup = selector.querySelector('.mood-followup');
const followupHeading = followup.querySelector('h2');
const result = selector.querySelector('.mood-result');
const resultHeading = result.querySelector('h2');
const resultTitle = result.querySelector('.mood-result-title');
const resultHook = result.querySelector('.mood-result-hook');
const resultArtwork = result.querySelector('.mood-result-illustration');
const frontierHat = result.querySelector('.mood-frontier-hat');
const explore = result.querySelector('.mood-explore');
const publisher = result.querySelector('.mood-publisher');
const artworkLibrary = selector.querySelector('#mood-artwork').content;
let returnFocus;

const choices = Array.from(selector.querySelectorAll('button[data-book]'), button => {
  const title = document.getElementById(button.dataset.book);
  const card = title?.closest('.card');
  const artwork = artworkLibrary.querySelector(`[data-book="${button.dataset.book}"]`);
  return {
    button,
    title,
    hook: card?.querySelector('.hook'),
    artwork: artwork?.querySelector('img'),
    landscape: artwork?.querySelector('.book-landscape'),
    publisherLink: card?.querySelector('.pub'),
  };
});

function showPanel(panel) {
  for (const state of [promptPanel, followup, result]) state.hidden = state !== panel;
}

function focusHeading(heading, event) {
  heading.classList.toggle('keyboard-arrival', event.detail === 0);
  heading.focus();
}

function cloneArtwork(artwork) {
  const illustration = artwork.cloneNode();
  illustration.removeAttribute('loading');
  return illustration;
}

if (choices.every(({title, hook, artwork, landscape, publisherLink}) =>
  title && hook && artwork && landscape && publisherLink)) {
  for (const {button, title, hook, artwork, landscape, publisherLink} of choices) {
    button.prepend(cloneArtwork(artwork));

    button.addEventListener('click', event => {
      returnFocus = followup.contains(button) ? help : button;
      resultTitle.textContent = title.textContent;
      resultHeading.setAttribute('aria-label', `Your next read: ${title.textContent}`);
      resultHook.textContent = hook.textContent;
      const destination = cloneArtwork(landscape);
      destination.sizes = '(max-width: 36rem) 200px, 340px';
      resultArtwork.replaceChildren(destination);
      publisher.href = publisherLink.href;
      publisher.textContent = 'View at publisher';
      publisher.setAttribute('aria-label', publisherLink.getAttribute('aria-label'));
      frontierHat.hidden = title.id !== 'frontier';
      explore.href = `#${title.id}`;
      explore.textContent = `Explore ${title.textContent}`;
      showPanel(result);
      focusHeading(resultHeading, event);
    });
  }

  help.addEventListener('click', event => {
    showPanel(followup);
    focusHeading(followupHeading, event);
  });

  followup.querySelector('.mood-back').addEventListener('click', () => {
    showPanel(promptPanel);
    help.focus();
  });

  result.querySelector('.mood-reset').addEventListener('click', () => {
    showPanel(promptPanel);
    returnFocus.focus();
  });

  directOptions.hidden = false;
  help.hidden = false;
}
