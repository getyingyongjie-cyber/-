// Reject obvious filler locally. The model checks whether the remaining text asks a meaningful question.
export function validComparisonQuestion(value) {
  if (typeof value !== 'string' || value.trim().length > 300) return false;
  const text = value.normalize('NFKC').trim().toLowerCase();
  const letters = text.match(/\p{L}/gu) || [];
  if (letters.length < 4 || new Set(letters).size < 3) return false;
  const compact = letters.join('');
  if (/^[零〇一二三四五六七八九十百千万壹贰叁肆伍陆柒捌玖拾]+$/u.test(compact)) return false;
  const meaningfulText = text.replace(/\b(?:asdf+|qwer\w*|zxcv\w*|hjkl\w*|abcd+|test(?:ing)?)\b/gi, '');
  const words = meaningfulText.match(/\p{L}+/gu) || [];
  if (/\p{Script=Han}|\p{Script=Hiragana}|\p{Script=Katakana}|\p{Script=Hangul}/u.test(meaningfulText)) {
    return compact.length >= 4 && !/^(?:测试|随便写|随便打|什么都行|我是测试)+$/u.test(compact);
  }
  if (/\p{Script=Thai}|\p{Script=Lao}|\p{Script=Khmer}|\p{Script=Myanmar}/u.test(meaningfulText)) {
    return words.join('').length >= 6;
  }
  return words.length >= 2 && words.some(word => word.length >= 2);
}
