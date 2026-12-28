# Layout Shift

- 2026.04

## 설명

- 배너 삽입, 크기를 지정하지 않은 이미지 삽입, 글자 크기 변경으로 발생하는 레이아웃 시프트 구현
- 레이아웃 시프트가 발생할 때마다 `PerformanceObserver` 로 측정한 점수를 표시

## [CLS(Cumulative Layout Shift)](https://web.dev/articles/cls)

- 예상하지 못한 레이아웃 시프트를 점수로 나타낸 지표이며, 0.1 이하를 권장
- 나중에 표시할 배너와 이미지의 공간을 미리 확보하면 레이아웃 시프트 방지 가능

## 참고

- [`layout-shift`](https://developer.mozilla.org/en-US/docs/Web/API/LayoutShift) 는 지원하지 않는 브라우저가 있어 `supportedEntryTypes` 로 먼저 확인
