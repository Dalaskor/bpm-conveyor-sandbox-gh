const sum = (a, b) => a + b;
const diff = (a, b) => a - b;

const contactsPage = {
  path: '/contacts',
  heading: 'Контакты',
  feedbackForm: {
    title: 'Форма обратной связи',
    fields: [
      { name: 'name', label: 'Имя', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'message', label: 'Сообщение', type: 'textarea', required: true },
    ],
    submitLabel: 'Отправить сообщение',
    successMessage: 'Спасибо! Мы получили ваше сообщение.',
  },
};

module.exports = Object.assign(sum, { diff, contactsPage });
