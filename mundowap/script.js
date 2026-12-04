const copyButton = document.querySelector('#copy-pix');
const copyStatus = document.querySelector('#copy-status');
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('31971094236');
    copyStatus.textContent = 'Chave Pix copiada!';
    copyButton.textContent = 'Chave copiada';
  } catch (_) {
    copyStatus.textContent = 'Não foi possível copiar. Selecione e copie a chave acima: 31971094236.';
  }
});
