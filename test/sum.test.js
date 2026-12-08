const sum = require('../src/sum');

if (sum(2, 2) !== 4) {
  console.error('sum broken');
  process.exit(1);
}

if (!sum.contactsPage || sum.contactsPage.path !== '/contacts') {
  console.error('contacts page missing');
  process.exit(1);
}

if (sum.contactsPage.heading !== 'Контакты') {
  console.error('contacts heading broken');
  process.exit(1);
}

const feedbackForm = sum.contactsPage.feedbackForm;
if (!feedbackForm || feedbackForm.fields.length !== 3) {
  console.error('feedback form missing');
  process.exit(1);
}

if (feedbackForm.submitLabel !== 'Отправить сообщение') {
  console.error('feedback submit label broken');
  process.exit(1);
}

if (feedbackForm.successMessage !== 'Спасибо! Мы получили ваше сообщение.') {
  console.error('feedback success message broken');
  process.exit(1);
}

console.log('ok');
