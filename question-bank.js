(function (root) {
  'use strict';

  function parseCSV(text) {
    if (typeof text !== 'string') throw new TypeError('CSV content must be text.');

    const input = text.replace(/^\uFEFF/, '');
    const rows = [];
    let row = [];
    let field = '';
    let quoted = false;
    let afterQuote = false;

    const pushField = () => {
      row.push(field);
      field = '';
      afterQuote = false;
    };
    const pushRow = () => {
      pushField();
      if (row.some(value => value.trim())) rows.push(row);
      row = [];
    };

    for (let i = 0; i < input.length; i++) {
      const current = input[i];
      const next = input[i + 1];

      if (quoted) {
        if (current === '"' && next === '"') {
          field += '"';
          i++;
        } else if (current === '"') {
          quoted = false;
          afterQuote = true;
        } else {
          field += current;
        }
      } else if (afterQuote && current !== ',' && current !== '\r' && current !== '\n' && !/\s/.test(current)) {
        throw new Error('Unexpected character after a quoted CSV field.');
      } else if (current === '"') {
        if (field.trim()) throw new Error('Unexpected quote in an unquoted CSV field.');
        quoted = true;
      } else if (current === ',') {
        pushField();
      } else if (current === '\n' || current === '\r') {
        if (current === '\r' && next === '\n') i++;
        pushRow();
      } else if (!afterQuote) {
        field += current;
      }
    }

    if (quoted) throw new Error('CSV ends with an unterminated quoted field.');
    if (field || row.length || afterQuote) pushRow();
    if (!rows.length) throw new Error('CSV is empty or missing a header row.');

    const headers = rows.shift().map(header => header.trim());
    if (headers.some(header => !header)) throw new Error('CSV headers cannot be empty.');
    if (new Set(headers).size !== headers.length) throw new Error('CSV headers must be unique.');

    const required = ['question', 'optionA', 'optionB', 'optionC', 'optionD', 'answerIndex'];
    const missing = required.filter(header => !headers.includes(header));
    if (missing.length) throw new Error(`CSV is missing required columns: ${missing.join(', ')}.`);

    return rows.map(values => Object.fromEntries(
      headers.map((header, index) => [header, (values[index] || '').trim()])
    ));
  }

  function text(value) {
    if (typeof value === 'string') return value.trim();
    if (typeof value === 'number' && Number.isFinite(value)) return String(value);
    return '';
  }

  function isExplicitTrue(value) {
    return value === true || (typeof value === 'string' && value.trim().toLowerCase() === 'true');
  }

  function isHttpUrl(value) {
    try {
      const url = new URL(value);
      return (url.protocol === 'http:' || url.protocol === 'https:') &&
        Boolean(url.hostname) && !url.username && !url.password;
    } catch {
      return false;
    }
  }

  function isIsoDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    try {
      return new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;
    } catch {
      return false;
    }
  }

  function hasReviewMetadata(question) {
    const year = Number(text(question.year));
    return ['exam', 'paper', 'subject', 'verifiedBy'].every(key => text(question[key])) &&
      Number.isInteger(year) && year >= 1900 && year <= 2100 &&
      isHttpUrl(text(question.sourceUrl)) &&
      isIsoDate(text(question.reviewedAt));
  }

  function normalizeQuestion(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;

    const question = typeof value.question === 'string' ? value.question.trim() : '';
    const options = Array.isArray(value.options)
      ? value.options.map(option => typeof option === 'string' ? option.trim() : '')
      : [];
    const rawAnswer = value.answerIndex;
    const answerIndex = typeof rawAnswer === 'number'
      ? rawAnswer
      : typeof rawAnswer === 'string' && /^[0-3]$/.test(rawAnswer.trim())
        ? Number(rawAnswer.trim())
        : -1;

    if (!question || options.length !== 4 || options.some(option => !option) ||
        !Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex > 3) {
      return null;
    }

    const normalized = {
      exam: text(value.exam),
      year: text(value.year),
      paper: text(value.paper),
      subject: text(value.subject),
      question,
      options,
      answerIndex,
      explanation: text(value.explanation),
      sourceUrl: text(value.sourceUrl),
      verifiedBy: text(value.verifiedBy),
      reviewedAt: text(value.reviewedAt),
    };
    normalized.verified = isExplicitTrue(value.verified) && hasReviewMetadata(normalized);
    return normalized;
  }

  const api = { parseCSV, normalizeQuestion, hasReviewMetadata, isExplicitTrue };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.QuestionBank = api;
})(globalThis);
