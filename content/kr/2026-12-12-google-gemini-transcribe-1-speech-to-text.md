---
title: "구글 '제미나이 트랜스크라이브 1·라이브 1' 공개 — 녹음 8시간 한 번에, 1시간 약 0.19달러로 3.5보다 저렴"
summary: "구글이 12월 10일(현지 시간) 음성-텍스트 변환 모델 '제미나이 트랜스크라이브 1'(녹음 파일용)과 '트랜스크라이브 라이브 1'(실시간용)을 공개했다. 8월에 나온 3.5 트랜스크라이브의 후속으로, 녹음 파일은 한 요청에 최대 8시간까지 처리하고 유료 요금은 3.5보다 낮아졌다. 두 모델 문서 모두 한국어(ko-KR)를 지원 언어로 적었지만 한국어 정확도 수치는 공개되지 않았다. 국내 개발자·콜센터·영상 제작자가 따져 볼 조건을 공개 자료 분석으로 정리했다."
category: "ai-news"
date: "2026-12-12"
readingTime: 6
tags: ["구글", "제미나이", "Gemini Transcribe 1", "음성 인식", "STT", "Gemini API", "유튜브 자막"]
---

<div class="article-tldr">
구글이 <strong>12월 10일(미국 시간, 한국 시간 11일)</strong> 음성 인식 모델 두 종을 내놨다. <a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/" target="_blank" rel="noopener">구글 발표문</a>에 따르면 <strong>제미나이 트랜스크라이브 1</strong>은 녹음 파일을 최대 <strong>8시간</strong>까지 한 번에 받아쓰고, <strong>트랜스크라이브 라이브 1</strong>은 음성 상담봇·전화 통화처럼 실시간 음성을 처리한다. 지난 8월 정식 출시된 3.5 트랜스크라이브의 후속이다. <a href="https://aistudio.google.com/docs/pricing" target="_blank" rel="noopener">Gemini API 요금표</a> 기준 트랜스크라이브 1은 오디오 1분에 약 0.0032달러(1시간 약 0.19달러)로, 3.5 트랜스크라이브(1분 약 0.005달러)보다 싸다. 두 모델 문서 모두 한국어를 지원 언어로 적었다.
</div>

이 글은 구글 블로그, Gemini API 모델 문서·요금표, 국내외 보도를 바탕으로 한 공개 자료 분석이다. 모델을 호출해 정확도나 속도를 재지 않았다. 아래 성능 수치는 구글이 발표하거나 인용한 값이다.

## 누구에게 중요한가

- **회의록·인터뷰 받아쓰기 서비스를 만드는 개발자**: 긴 녹음을 잘라서 보내던 작업이 줄어든다. 한 요청에 8시간까지 넣을 수 있고 단어 단위 타임스탬프가 나온다.
- **콜센터·음성 상담봇 운영사**: 라이브 1은 8kHz 전화 음성을 받는다. 구글은 짧고 시끄러운 대답이나 영문·숫자가 섞인 코드(예약 번호 같은 것)를 말하는 도중에 끊지 않도록 설계했다고 밝혔다.
- **유튜브 영상 제작자**: 구글은 유튜브 자동 자막(쇼츠 포함)에 이 모델을 쓴다고 밝혔다. 국내 채널에 언제 적용되는지는 아래 '미확인'에 정리했다.
- **3.5 트랜스크라이브를 이미 쓰는 팀**: 모델 이름만 바꿔도 유료 단가가 내려간다. 다만 결과 품질은 자기 음성 데이터로 다시 확인해야 한다.

## 확인된 사실 — 구글 공식 자료 기준

<div class="article-stats">
<strong>발표</strong> 2026년 12월 10일(미국 시간), 구글 블로그<br/>
<strong>모델 ID</strong> gemini-transcribe-1(녹음 파일) / gemini-transcribe-live-1(실시간)<br/>
<strong>상태</strong> 두 모델 모두 문서상 'Stable'(정식)<br/>
<strong>지원 언어</strong> 트랜스크라이브 1은 93개, 라이브 1은 88개. 두 문서 모두 한국어(ko-KR) 포함<br/>
<strong>녹음 길이</strong> 트랜스크라이브 1은 요청당 최대 8시간. 화자 분리는 15분 이하 녹음에서 최대 8명<br/>
<strong>실시간 세션</strong> 라이브 1은 연속 스트리밍 최대 10분, 8kHz·16kHz 16비트 PCM 입력<br/>
<strong>맞춤 용어</strong> 요청당 최대 1000개 단어 목록(고유명사·전문용어 인식 보정)<br/>
<strong>제공처</strong> Gemini API·구글 AI 스튜디오(즉시), 기업용 Gemini for business(정식), 제미나이 앱·유튜브 자막, 크롬·안티그래비티(순차 적용)
</div>

### 두 모델의 역할 차이

<a href="https://aistudio.google.com/docs/models/gemini-transcribe-1" target="_blank" rel="noopener">트랜스크라이브 1 모델 문서</a>는 이 모델을 녹음된 오디오용으로 규정한다. 단어 단위 타임스탬프, 언어 자동 감지, 한 녹음 안에서 언어가 바뀌는 경우(코드 스위칭)를 지원한다. 화자 분리는 15분 이하 녹음에서만 되므로, 그보다 긴 녹음은 화자 분리를 끄거나 15분 단위로 잘라야 한다고 문서는 안내한다. 구글은 3.5 트랜스크라이브보다 녹음 파일 처리가 약 30% 빨라졌다고 밝혔다.

<a href="https://aistudio.google.com/docs/models/gemini-transcribe-live-1" target="_blank" rel="noopener">라이브 1 모델 문서</a>는 반대로 실시간 스트리밍 전용이다. 한 세션은 10분까지 이어지고, 더 길면 다시 연결해야 한다. 화자 분리와 단어 타임스탬프는 지원하지 않으며, 필요하면 통화가 끝난 뒤 녹음을 트랜스크라이브 1로 다시 돌리라고 안내한다. 구글은 파이프캣(Pipecat), 아고라(Agora), 라이브킷(LiveKit), 스트림(Stream) 같은 음성 에이전트 개발 도구가 라이브 1을 붙이고 있다고 밝혔다.

### 요금 — 유료 등급 기준

| 모델 | 오디오 입력(100만 토큰) | 텍스트 출력(100만 토큰) | 1분 환산(입력+출력) |
|---|---|---|---|
| 트랜스크라이브 1 | 1.25달러 | 7.50달러 | 약 0.0032달러 |
| 트랜스크라이브 라이브 1 | 2.50달러 | 15.00달러 | 약 0.0064달러 |
| (이전) 3.5 트랜스크라이브 | 2.00달러 | 12.00달러 | 약 0.005달러 |

1분 환산은 요금표에 적힌 분당 입력·출력 값을 더한 것이다. 트랜스크라이브 1로 1시간 녹음을 받아쓰면 약 0.19달러로, 같은 계산으로 3.5 트랜스크라이브(약 0.30달러)보다 3분의 1가량 싸다. 무료 등급도 있지만, 요금표는 무료 등급 데이터가 구글 제품 개선에 쓰이고 유료 등급 데이터는 쓰이지 않는다고 적었다.

### 구글이 발표한 성능 (자체 발표·인용, 독립 검증 전)

구글 블로그는 외부 평가 사이트 수치를 인용했다. 아티피셜 애널리시스(Artificial Analysis) 기준 단어 오류율(WER)은 트랜스크라이브 1이 2.2%로 이전 모델의 2.6%에서 낮아졌고, 라이브 1은 실시간 부문 2.6%로 3위라고 했다. 보이스 아레나(Voice Arena)에서는 라이브 1이 실시간 부문 단어 오류율과 고유명사·숫자 같은 개체 정확도에서 1위, 녹음 파일 부문에서 3위라고 밝혔다. 다국어 평가 FLEURS에서는 주요 25개 언어 가운데 19개가 오류율 5% 미만이라고 했지만, 25개 언어 목록과 언어별 수치는 발표문에 없다.

## 미확인·전망 (사실과 구분)

- **한국어 정확도**: 두 모델 문서가 한국어를 지원 언어로 적은 것은 확인했다. 그러나 한국어 단어 오류율이나 FLEURS 25개 언어에 한국어가 들어갔는지는 공개 자료에서 찾지 못했다(<strong>미확인</strong>). 국내 매체 <a href="https://www.aitimes.kr/news/articleView.html?idxno=43153" target="_blank" rel="noopener">인공지능신문</a> 보도도 한국어 성능은 다루지 않았다.
- **국내 유튜브·제미나이 앱 적용 시점**: 구글은 유튜브 자동 자막과 제미나이 앱에 쓴다고 밝혔지만 국가별 적용 일정은 밝히지 않았다(<strong>미확인</strong>). 크롬과 안티그래비티는 '적용 중'이라고만 했다.
- **외부 평가의 조건**: 위 순위는 구글이 골라 인용한 평가다. 잡음이 많은 국내 통화, 사투리, 한·영 혼용 회의에서 같은 결과가 나오는지는 제3자 측정이 필요하다.
- **3.5 트랜스크라이브 종료 일정**: 요금표는 3.5를 이전 세대로 표시하고 트랜스크라이브 1을 권장하지만, 서비스 종료일은 이 글에서 확인하지 못했다(<strong>미확인</strong>).

## 국내 이용자 조건

- **원화 가격**: Gemini API 요금표는 달러로만 표시된다. 원화 요금표는 없으며 실제 청구액은 결제 수단의 환율에 따라 달라진다.
- **시간대**: 발표는 미국 시간 12월 10일, 국내 보도는 한국 시간 11일 낮부터 나왔다.
- **전화 음성**: 일반 전화망 음성은 8kHz 협대역으로 녹음되는 경우가 많다. 라이브 1이 8kHz를 받는다는 점은 확인됐지만, 한국어 전화 음성 품질 수치는 없다.
- **개인정보**: 상담 녹취에는 이름·전화번호 같은 개인정보가 들어간다. 무료 등급 데이터는 구글 제품 개선에 쓰일 수 있다고 요금표가 밝혔으므로, 실제 고객 음성은 유료 등급에서 처리하고 사내 개인정보 처리 기준을 먼저 검토하는 편이 안전하다.
- **기업 계약**: 구글은 Gemini for business에서 API와 콘솔로 정식 제공한다고 밝혔다. 국내 기업 계정에서 바로 쓸 수 있는지는 계약 형태에 따라 다르므로 구글 클라우드 담당자에게 확인해야 한다.

<div class="article-callout tip">
<strong>지금 할 수 있는 선택</strong><br/>
1. <strong>자기 데이터로 비교</strong>: 사내 회의 녹음 10~20개(비식별 처리)를 3.5 트랜스크라이브와 트랜스크라이브 1에 각각 넣어 한국어 오류율과 고유명사 인식을 비교한다. 단가가 내려간 만큼 비교 비용도 작다.<br/>
2. <strong>맞춤 용어 목록 만들기</strong>: 회사명·제품명·사람 이름을 최대 1000개까지 넣을 수 있다. 자주 틀리는 단어부터 목록에 올린다.<br/>
3. <strong>긴 녹음 처리 방식 정하기</strong>: 화자 구분이 꼭 필요하면 15분 단위로 자르고, 필요 없으면 8시간까지 한 번에 보낸다. 잘라낸 구간 사이에서 화자 번호가 이어지는지는 공개 문서에서 확인하지 못했으므로 후처리를 준비한다.<br/>
4. <strong>실시간과 사후 처리 나누기</strong>: 상담봇 응답에는 라이브 1을, 통화가 끝난 뒤 화자 구분·타임스탬프가 필요한 기록에는 트랜스크라이브 1을 쓰는 2단계 구성을 검토한다.<br/>
5. <strong>무료 등급은 시험용으로만</strong>: 고객 음성은 유료 등급에서 처리한다.
</div>

## 한계

이 글은 12월 12일 확인한 구글 블로그, Gemini API 모델 문서 두 건과 요금표, 디지털트렌드·인공지능신문 보도에 근거했다. 모델을 실행해 정확도·속도를 재지 않았다. 성능 순위는 구글이 인용한 외부 평가이며, 요금과 제한은 바뀔 수 있다.

<p><em>최종 확인일 2026-12-12.</em></p>

<div class="article-callout info">
<strong>출처 (공식·1차 자료 / 보도·해설 구분)</strong><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/" target="_blank" rel="noopener">Google — Gemini Transcribe 1 and Gemini Transcribe Live 1 발표 (2026-12-10)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://aistudio.google.com/docs/models/gemini-transcribe-1" target="_blank" rel="noopener">Gemini API 문서 — gemini-transcribe-1 모델</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://aistudio.google.com/docs/models/gemini-transcribe-live-1" target="_blank" rel="noopener">Gemini API 문서 — gemini-transcribe-live-1 모델</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://aistudio.google.com/docs/pricing" target="_blank" rel="noopener">Gemini Developer API 요금표</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.aitimes.kr/news/articleView.html?idxno=43153" target="_blank" rel="noopener">인공지능신문 — 구글, 차세대 음성인식 AI 모델 2종 공개 (2026-12-11)</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.digitaltrends.com/home-theater/gooogles-new-transcription-ai-models-will-make-sure-gemini-hears-you-right-and-youtubes-captions-arent-a-mess/" target="_blank" rel="noopener">Digital Trends — Google's new transcription AI models (2026-12-10)</a>
</div>

<div class="article-keypoints">
<ul>
<li>구글, 12월 10일 음성 인식 모델 트랜스크라이브 1(녹음 파일)과 라이브 1(실시간) 공개, 둘 다 문서상 정식(Stable)</li>
<li>트랜스크라이브 1은 93개 언어·요청당 최대 8시간, 화자 분리는 15분 이하에서 최대 8명</li>
<li>유료 단가 1분 약 0.0032달러(1시간 약 0.19달러)로 3.5 트랜스크라이브보다 약 3분의 1 저렴</li>
<li>두 모델 문서 모두 한국어 지원 명시, 한국어 정확도 수치와 국내 유튜브 적용 시점은 미확인</li>
<li>고객 음성은 유료 등급에서 처리하고, 자기 녹음으로 3.5와 비교한 뒤 전환 결정</li>
</ul>
</div>
