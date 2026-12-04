const submissionDetails = document.querySelector('#submission-details');
const submittedData = new URLSearchParams(window.location.search);
const fields = [['Name', 'name'], ['Email', 'email'], ['Topic', 'topic'], ['Question', 'message']];

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};
    return entities[character];
  });
}

if (submissionDetails) {
  const hasSubmission = fields.some(([, key]) => submittedData.has(key));
  if (hasSubmission) {
    const listItems = fields.map(([label, key]) => {
      const value = submittedData.get(key) || 'Not provided';
      return `<div class="submitted-field"><dt>${label}</dt><dd>${escapeHTML(value)}</dd></div>`;
    }).join('');
    submissionDetails.innerHTML = `<dl class="submission-list">${listItems}</dl>`;
  } else {
    submissionDetails.textContent = 'No form information was submitted. Please use the contact form first.';
  }
}
