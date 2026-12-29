// 상담 신청 보내기. 접수 주소는 index.html의 <form data-endpoint="...">에 넣습니다.
{
  const form = document.getElementById('consult-form');
  const status = document.getElementById('form-status');
  const button = form.querySelector('button[type=submit]');
  const endpoint = form.dataset.endpoint;
  const preview = endpoint === 'preview';

  // 접수 주소가 없으면 양식 대신 이메일만 보여 줍니다.
  if (endpoint) {
    form.hidden = false;
    document.getElementById('consult-direct').hidden = true;
  }

  const phone = form.elements.phone;
  phone.addEventListener('input', () => phone.setCustomValidity(''));
  const say = (text, kind) => {
    status.textContent = text;
    status.className = kind;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    if (phone.value.replace(/\D/g, '').length < 9) {
      phone.setCustomValidity('연락받으실 전화번호를 끝까지 입력해 주세요.');
      phone.reportValidity();
      return;
    }
    if (preview) {
      say('미리보기 화면이라 실제로 접수되지는 않았습니다.', 'ok');
      return;
    }
    const data = new FormData(form);
    const body = new URLSearchParams({
      name: data.get('name'), phone: data.get('phone'), shop: data.get('shop'),
      service: data.getAll('service').join(', '), message: data.get('message'),
      agree: data.get('agree') || '', website: data.get('website'),
    });
    button.disabled = true;
    button.textContent = '보내는 중';
    say('', '');
    try {
      const res = await fetch(endpoint, { method: 'POST', body, signal: AbortSignal.timeout(30000) });
      const result = await res.json();
      if (!result.ok) throw new Error(result.error);
      form.reset();
      say('상담 신청이 접수됐습니다. 남겨 주신 번호로 연락드리겠습니다.', 'ok');
    } catch (err) {
      say('신청을 보내지 못했습니다. 잠시 후 다시 시도하시거나 narasysj@gmail.com으로 문의해 주세요.', 'bad');
    } finally {
      button.disabled = false;
      button.textContent = '상담 신청하기';
    }
  });
}
