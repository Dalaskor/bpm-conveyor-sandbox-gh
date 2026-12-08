const sum = require('../src/sum');
const contactsPage = require('../src/contacts');

if (sum(2, 2) !== 4) {
  console.error('sum broken');
  process.exit(1);
}

if (sum.contactsPage !== contactsPage) {
  console.error('contacts page not wired into app');
  process.exit(1);
}

if (contactsPage.path !== '/contacts') {
  console.error('contacts page missing');
  process.exit(1);
}

if (contactsPage.heading !== 'Контакты') {
  console.error('contacts heading broken');
  process.exit(1);
}

const feedbackForm = contactsPage.feedbackForm;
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
