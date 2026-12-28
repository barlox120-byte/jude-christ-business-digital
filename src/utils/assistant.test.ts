import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_FALLBACK_REPLY,
  getAssistantReply,
  normalizeQuestion,
} from './assistant';

test('normalizeQuestion strips accents, lowercases, and normalizes apostrophes', () => {
  assert.equal(normalizeQuestion('  À propos d’Été !  '), "a propos d'ete !");
});

test('getAssistantReply answers price questions with promo amount', () => {
  assert.match(getAssistantReply('Quel est le prix ?'), /15 000 FCFA/);
  assert.match(getAssistantReply('Combien coûte la formation'), /30 000 FCFA/);
});

test('getAssistantReply answers payment and Mobile Money questions', () => {
  assert.match(getAssistantReply('Comment payer par Mobile Money ?'), /Payer la formation/);
});

test('getAssistantReply answers international clients question', () => {
  assert.match(getAssistantReply('Peut-on trouver des clients à l’étranger ?'), /international/i);
});

test('getAssistantReply answers Chariow/MakeTou and greetings', () => {
  assert.match(getAssistantReply('C’est quoi MakeTou ?'), /Chariow et MakeTou/);
  assert.match(getAssistantReply('Bonjour !'), /Prix, paiement, programme/);
});

test('getAssistantReply returns fallback for empty or unknown queries', () => {
  assert.equal(getAssistantReply(''), DEFAULT_FALLBACK_REPLY);
  assert.equal(getAssistantReply('zzzzxxxyyy'), DEFAULT_FALLBACK_REPLY);
});
