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
let returnFocus;

const choices = Array.from(selector.querySelectorAll('button[data-book]'), button => {
  const title = document.getElementById(button.dataset.book);
  const card = title?.closest('.card');
  return {
    button,
    card,
    title,
    hook: card?.querySelector('.hook'),
    artwork: card?.querySelector('.book-heading img'),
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

if (choices.every(({card, title, hook, artwork}) => card && title && hook && artwork)) {
  for (const {button, title, hook, artwork} of choices) {
    button.prepend(cloneArtwork(artwork));

    button.addEventListener('click', event => {
      returnFocus = followup.contains(button) ? help : button;
      resultTitle.textContent = title.textContent;
      resultHeading.setAttribute('aria-label', `Your next read: ${title.textContent}`);
      resultHook.textContent = hook.textContent;
      resultArtwork.replaceChildren(cloneArtwork(artwork));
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
