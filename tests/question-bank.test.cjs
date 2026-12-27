'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { hasReviewMetadata, normalizeQuestion, parseCSV } = require('../question-bank.js');

const reviewedQuestion = {
  exam: 'UPSC CSE',
  year: 2024,
  paper: 'GS Paper II',
  subject: 'Polity',
  question: 'Which article provides for the Finance Commission?',
  options: ['Article 263', 'Article 280', 'Article 324', 'Article 356'],
  answerIndex: 1,
  explanation: 'Article 280 provides for the Finance Commission.',
  sourceUrl: 'https://upsc.gov.in/exam-documents/question-papers/',
  verifiedBy: 'Site reviewer',
  reviewedAt: '2026-12-27',
  verified: true,
};

test('CSV import handles BOMs, escaped quotes, commas, and multiline fields', () => {
  const csv = '\uFEFFexam,year,paper,subject,question,optionA,optionB,optionC,optionD,answerIndex,explanation,sourceUrl,verifiedBy,reviewedAt,verified\r\n' +
    'UPSC,2024,GS II,Polity,"Question, with ""quotes""\nand a newline",A,B,C,D,1,Explanation,,,,false\r\n';
  const [row] = parseCSV(csv);

  assert.equal(row.question, 'Question, with "quotes"\nand a newline');
  assert.equal(row.answerIndex, '1');
  assert.equal(row.verified, 'false');
});

test('CSV parser rejects malformed quotes and missing required columns', () => {
  assert.throws(() => parseCSV('question,optionA,optionB,optionC,optionD,answerIndex\n"unfinished,A,B,C,D,0'), /unterminated/);
  assert.throws(() => parseCSV('question,optionA\nq,A'), /missing required columns/);
});

test('verified questions require valid source, review date, and exam metadata', () => {
  const normalized = normalizeQuestion(reviewedQuestion);
  assert.equal(normalized.verified, true);
  assert.equal(hasReviewMetadata(normalized), true);

  const incomplete = normalizeQuestion({ ...reviewedQuestion, sourceUrl: '' });
  assert.equal(incomplete.verified, false);
  assert.equal(hasReviewMetadata(incomplete), false);
  assert.equal(normalizeQuestion({ ...reviewedQuestion, year: 'not-a-year' }).verified, false);
  assert.equal(normalizeQuestion({ ...reviewedQuestion, sourceUrl: 'javascript:alert(1)' }).verified, false);
});

test('textual false never becomes verified and incomplete questions are rejected', () => {
  assert.equal(normalizeQuestion({ ...reviewedQuestion, verified: 'false' }).verified, false);
  assert.equal(normalizeQuestion({ ...reviewedQuestion, options: ['A', '', 'C', 'D'] }), null);
  assert.equal(normalizeQuestion({ ...reviewedQuestion, options: ['A', 2, 'C', 'D'] }), null);
  assert.equal(normalizeQuestion({ ...reviewedQuestion, answerIndex: '' }), null);
  assert.equal(normalizeQuestion({ ...reviewedQuestion, answerIndex: true }), null);
});
