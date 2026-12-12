const { STATUSES, PRIORITIES } = require('../config');

/**
 * Validation Middleware (İsteğe Bağlı 02)
 * title, description, priority, assignee (ve status, dueDate) alanlarını doğrular.
 * Hata varsa 400 Bad Request ve açıklayıcı mesajlar döner.
 */
function validate(body, isUpdate) {
  const errors = [];
  const allowed = ['title', 'description', 'status', 'priority', 'assignee', 'project', 'dueDate'];

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return ['İstek gövdesi bir JSON nesnesi olmalıdır'];
  }

  const unknown = Object.keys(body).filter((k) => !allowed.includes(k));
  if (unknown.length) errors.push(`Bilinmeyen alan(lar): ${unknown.join(', ')}`);

  if (isUpdate && Object.keys(body).length === 0) {
    errors.push('Güncellemek için en az bir alan gönderilmelidir');
  }

  const has = (f) => body[f] !== undefined;

  // title
  if (!isUpdate && !has('title')) {
    errors.push('title alanı zorunludur');
  } else if (has('title')) {
    if (typeof body.title !== 'string' || body.title.trim().length < 3) {
      errors.push('title en az 3 karakterlik bir metin olmalıdır');
    } else if (body.title.trim().length > 100) {
      errors.push('title en fazla 100 karakter olabilir');
    }
  }

  // description
  if (has('description')) {
    if (typeof body.description !== 'string') {
      errors.push('description bir metin olmalıdır');
    } else if (body.description.length > 1000) {
      errors.push('description en fazla 1000 karakter olabilir');
    }
  }

  // priority
  if (has('priority') && !PRIORITIES.includes(body.priority)) {
    errors.push(`priority şu değerlerden biri olmalıdır: ${PRIORITIES.join(', ')}`);
  }

  // status
  if (has('status') && !STATUSES.includes(body.status)) {
    errors.push(`status şu değerlerden biri olmalıdır: ${STATUSES.join(', ')}`);
  }

  // assignee
  if (!isUpdate && !has('assignee')) {
    errors.push('assignee alanı zorunludur');
  } else if (has('assignee')) {
    if (typeof body.assignee !== 'string' || body.assignee.trim().length < 2) {
      errors.push('assignee en az 2 karakterlik bir metin olmalıdır');
    }
  }

  // project
  if (has('project') && typeof body.project !== 'string') {
    errors.push('project bir metin olmalıdır');
  }

  // dueDate (YYYY-MM-DD)
  if (has('dueDate') && body.dueDate !== null) {
    if (typeof body.dueDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(body.dueDate) || isNaN(Date.parse(body.dueDate))) {
      errors.push('dueDate YYYY-MM-DD formatında geçerli bir tarih olmalıdır');
    }
  }

  return errors;
}

function makeValidator(isUpdate) {
  return (req, res, next) => {
    const errors = validate(req.body, isUpdate);
    if (errors.length) {
      return res.status(400).json({
        success: false,
        message: 'Doğrulama hatası',
        errors,
      });
    }
    next();
  };
}

module.exports = {
  validateCreateTask: makeValidator(false),
  validateUpdateTask: makeValidator(true),
};
