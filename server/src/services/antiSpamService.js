import crypto from 'crypto';

const CHALLENGE_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const MIN_DWELL_MS = 1800; // Humans need at least ~1.8s after page load to fill form

function getSecret() {
  return process.env.ANTI_SPAM_SECRET || 'mindx-can-tho-spam-hmac-2026';
}

function signPayload(dataString) {
  return crypto.createHmac('sha256', getSecret()).update(dataString).digest('hex');
}

export function hashClientIp(req) {
  const rawIp =
    (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';
  return crypto.createHash('sha256').update(`${rawIp}:${getSecret()}`).digest('hex').slice(0, 24);
}

/**
 * Generates an anti-spam math verification token signed with HMAC-SHA256.
 */
export function createSpamChallenge() {
  const left = Math.floor(Math.random() * 8) + 2; // 2..9
  const right = Math.floor(Math.random() * 7) + 1; // 1..7
  const issuedAt = Date.now();
  const nonce = crypto.randomBytes(8).toString('hex');
  const expectedAnswer = String(left + right);
  const payload = `${issuedAt}.${nonce}.${expectedAnswer}`;
  const sig = signPayload(payload);

  return {
    question: `${left} + ${right} = ?`,
    token: `${issuedAt}.${nonce}.${sig}`,
    issuedAt,
  };
}

/**
 * Validates honeypot, dwell time, and HMAC-signed challenge answer.
 */
export function verifySpamCheck({ website, challengeToken, challengeAnswer }) {
  // 1. Honeypot must remain blank
  if (typeof website === 'string' && website.trim().length > 0) {
    return { ok: false, reason: 'Phát hiện hành vi gửi tự động (honeypot).' };
  }

  if (!challengeToken || typeof challengeToken !== 'string') {
    return { ok: false, reason: 'Thiếu mã xác thực chống spam. Vui lòng tải lại biểu mẫu.' };
  }

  const parts = challengeToken.split('.');
  if (parts.length !== 3) {
    return { ok: false, reason: 'Mã xác thực không hợp lệ. Vui lòng thử lại.' };
  }

  const [issuedAtStr, nonce, providedSig] = parts;
  const issuedAt = Number(issuedAtStr);
  const now = Date.now();

  if (!Number.isFinite(issuedAt) || now - issuedAt > CHALLENGE_TTL_MS) {
    return { ok: false, reason: 'Phiên biểu mẫu đã hết hạn. Hệ thống đã tạo câu hỏi mới, vui lòng gửi lại.' };
  }

  if (now - issuedAt < MIN_DWELL_MS) {
    return { ok: false, reason: 'Thao tác quá nhanh. Ba/Mẹ vui lòng kiểm tra lại thông tin trước khi gửi.' };
  }

  const answerNormalized = String(challengeAnswer ?? '').trim();
  if (!answerNormalized) {
    return { ok: false, reason: 'Vui lòng trả lời phép tính xác thực để chống spam.' };
  }

  const expectedSig = signPayload(`${issuedAtStr}.${nonce}.${answerNormalized}`);
  const providedBuf = Buffer.from(providedSig, 'hex');
  const expectedBuf = Buffer.from(expectedSig, 'hex');

  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return { ok: false, reason: 'Kết quả phép tính xác thực chưa đúng. Vui lòng kiểm tra lại.' };
  }

  return { ok: true };
}
