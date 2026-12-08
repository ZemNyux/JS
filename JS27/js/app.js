// Проект JS27: логіка витягнута з inline-скрипту index.html в окремий файл
  const form = document.querySelector('#petForm');
  const resultDiv = document.querySelector('#formResult');

  // валідація полів
  const validators = {
    name: (value) => {
      if (!value.trim()) return 'Ім’я тварини обов’язкове';
      if (value.length < 2) return 'Ім’я має містити мінімум 2 символи';
      if (value.length > 50) return 'Ім’я не має перевищувати 50 символів';
      if (!/^[a-zA-Zа-яА-Я\s-]+$/.test(value)) return 'Ім’я може містити тільки букви, пробіли та дефіс';
      return '';
    },
    status: (value) => {
      if (!value) return 'Виберіть статус';
      if (!['available', 'pending', 'sold'].includes(value)) return 'Недопустимий статус';
      return '';
    },
    category: (value) => {
      if (value && value.length > 50) return 'Категорія не має перевищувати 50 символів';
      if (value && !/^[a-zA-Zа-яА-Я\s-]+$/.test(value)) return 'Категорія може містити тільки букви, пробіли та дефіс';
      return '';
    },
    photos: (files) => {
      const maxFiles = 5;
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (files.length > maxFiles) return `Максимум ${maxFiles} файлів`;
      for (let file of files) {
        if (!file.type.startsWith('image/')) return 'Дозволені тільки зображення';
        if (file.size > maxSize) return 'Максимальний розмір файлу 5MB';
      }
      return '';
    },
    tags: (value) => {
      const tags = value.split(',').map(tag => tag.trim()).filter(tag => tag);
      if (tags.some(tag => tag.length > 30)) return 'Кожен тег не має перевищувати 30 символів';
      if (tags.length > 10) return 'Максимум 10 тегів';
      if (tags.some(tag => !/^[a-zA-Zа-яА-Я0-9\s-]+$/.test(tag))) return 'Теги можуть містити тільки букви, цифри, пробіли та дефіс';
      return '';
    }
  };

  function clearErrors() {
    document.querySelectorAll('.error').forEach(el => el.textContent = '');
    document.querySelectorAll('.field-error').forEach(el => el.classList.remove('field-error'));
  }

  function showError(fieldId, message) {
    const errorDiv = document.querySelector(`#${fieldId}Error`);
    const field = document.querySelector(`#${fieldId}`);
    errorDiv.textContent = message;
    field.classList.add('field-error');
  }

  // валідація форми
  function validateForm() {
    clearErrors();
    let isValid = true;

    for (const [field, validator] of Object.entries(validators)) {
      const value = field === 'photos'
        ? form.querySelector(`#${field}`).files
        : form.querySelector(`#${field}`).value;
      const error = validator(value);
      if (error) {
        showError(field, error);
        isValid = false;
      }
    }

    return isValid;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    resultDiv.innerHTML = '<p>Надсилання...</p>';

    try {
      // збираємо дані
      const name = form.querySelector('#name').value;
      const status = form.querySelector('#status').value;
      const category = form.querySelector('#category').value;
      const photos = form.querySelector('#photos').files;
      const tags = form.querySelector('#tags').value
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag)
        .map(tag => ({ name: tag }));

      // перетворення файлів у base64 (для прикладу, у реальному додатку краще використовувати FormData для завантаження файлів)
      const photoUrls = await Promise.all(
        Array.from(photos).map(file =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.readAsDataURL(file);
          })
        )
      );

      const data = {
        name,
        status,
        category: category ? { name: category } : {},
        photoUrls: photoUrls.length > 0 ? photoUrls : [],
        tags: tags.length > 0 ? tags : []
      };

      const response = await fetch('https://petstore.swagger.io/v2/pet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(`HTTP помилка! статус: ${response.status}`);
      }

      const result = await response.json();
      resultDiv.innerHTML = `
        <p>Тварину успішно додано:</p>
        <pre>${JSON.stringify(result, null, 2)}</pre>
      `;
    } catch (error) {
      resultDiv.innerHTML = `<p class="error">Помилка: ${error.message}</p>`;
    }
  });
