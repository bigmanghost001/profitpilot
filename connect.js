const providerOptions = document.querySelectorAll('.provider-option');
const continueButton = document.getElementById('connectContinue');
const status = document.getElementById('connectStatus');
let selectedProvider = '';

providerOptions.forEach(option => {
  option.addEventListener('click', () => {
    selectedProvider = option.dataset.provider;
    providerOptions.forEach(item => item.setAttribute('aria-pressed', String(item === option)));
    continueButton.disabled = false;
    status.textContent = `${selectedProvider} selected. This preview will not connect an account.`;
  });
});

continueButton.addEventListener('click', () => {
  if (!selectedProvider) return;
  status.textContent = `Account authorization for ${selectedProvider} is not available in this prototype.`;
});
