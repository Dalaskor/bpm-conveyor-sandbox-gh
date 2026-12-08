const sum = require('../src/sum');

if (sum(2, 2) !== 4) {
  console.error('sum broken');
  process.exit(1);
}

if (!sum.feedbackForm || sum.feedbackForm.fields.length !== 3) {
  console.error('feedback form missing');
  process.exit(1);
}

if (sum.feedbackForm.submitLabel !== 'Отправить сообщение') {
  console.error('feedback submit label broken');
  process.exit(1);
}

console.log('ok');
