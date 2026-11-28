import type { Place } from './catalog';

export function placeNarration(
  p: Pick<Place, 'name' | 'description' | 'address'>,
) {
  return `${p.name}. ${p.description} 주소: ${p.address}. 검토 전 관광 자료이며 현재 운영시간과 요금은 공식 안내에서 확인해 주세요.`;
}
