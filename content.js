chrome.runtime.onMessage.addListener((req) => {
  if (req.action !== 'autofill') return;

  const data = {
    name: 'Niya Grace',
    email: 'niya@email.com',
    phone: '98798000000',
    skills:
      'MCA Graduate | MERN Stack | Python | Javascript | SQL | Frontend Developer',
  };

  document.querySelectorAll('input, textarea').forEach((el) => {
    const text = (
      el.placeholder +
      el.name +
      el.id +
      (el.labels?.[0]?.innerText || '')
    ).toLowerCase();

    if (text.includes('name')) el.value = data.name;
    if (text.includes('email')) el.value = data.email;
    if (text.includes('phone') || text.includes('mobile'))
      el.value = data.phone;
    if (text.includes('skill') || text.includes('experience'))
      el.value = data.skills;

    el.dispatchEvent(new Event('input', { bubbles: true }));
  });

  alert('Form Autofilled!');
});
