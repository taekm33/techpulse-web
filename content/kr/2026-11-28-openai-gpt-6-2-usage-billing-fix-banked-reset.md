---
title: "오픈AI, GPT-6.2 사용량 집계 오류 정정 — 아스트라 40%·솔 25% 더 빨리 한도 도달, 보상 '저장형 리셋' 쓰는 법"
summary: "오픈AI가 11월 17일 출시한 GPT-6.2 아스트라·솔의 구독 사용량이 대부분 이용자에게 적게 집계됐다며 이를 바로잡았다. 같은 작업이 이제 요금제 한도를 더 많이 쓰며, 지난주보다 아스트라는 40%, 솔은 25% 빨리 한도에 닿는다. 과거 차액은 청구하지 않고 고·플러스·프로·비즈니스 구독자에게 저장형 리셋 1회를 준다. 리셋 사용 조건(남은 한도 80% 미만), 모바일 앱 미지원, 12월 챗GPT·코덱스 한도 통합까지 공개 자료 분석으로 정리했다."
category: "ai-news"
date: "2026-11-28"
readingTime: 6
tags: ["오픈AI", "OpenAI", "GPT-6.2", "코덱스", "Codex", "챗GPT", "사용 한도", "구독"]
---

<div class="article-tldr">
오픈AI 코덱스·챗GPT 담당 티보 소티오(Thibault Sottiaux)가 <strong>11월 26일(한국 시간 26일 오전)</strong> <a href="https://x.com/thsottiaux/status/2125784147889393806" target="_blank" rel="noopener">X 게시물</a>에서 GPT-6.2 출시 때 "대부분 이용자의 아스트라·솔 사용량이 잘못 할인됐다"고 밝혔다. 오류를 고친 뒤에는 같은 작업이 요금제 한도를 더 많이 쓰고, 지난주와 비교해 <strong>아스트라는 40%, 솔은 25% 더 빨리</strong> 한도에 닿는다. 과거 사용분 차액은 청구하지 않으며, <strong>고·플러스·프로·비즈니스 구독자에게 저장형 리셋(banked reset) 1회</strong>를 준다. 구독료는 그대로다.
</div>

이 글은 오픈AI의 X 공지, 출시 발표문, 오픈AI 도움말 문서와 국내외 보도를 바탕으로 한 공개 자료 분석이다. 정정 전후 사용량을 계정에서 측정하거나 비교하지 않았다.

## 누구에게 중요한가

- **코덱스로 코딩하는 플러스·비즈니스 이용자**: 5시간·주간 한도가 지난주보다 빨리 찬다. 출시 첫 주 체감을 기준으로 잡은 작업 계획은 다시 봐야 한다.
- **프로 구독자**: 주간 한도 하나로 관리되므로, 주 후반에 한도가 바닥나는 시점이 앞당겨질 수 있다.
- **고(Go) 요금제 이용자**: 리셋 보상 대상이다. 리셋을 쓰면 월간 한도가 복구된다.
- **팀 예산 담당자**: 출시 직후 며칠의 사용량으로 좌석 수나 크레딧 예산을 잡았다면 할인된 수치로 측정했을 수 있다.
- **API로 GPT-6.2를 쓰는 개발자**: 이번 정정은 구독 한도 이야기다. API 토큰 단가는 별도 가격표를 따른다.

## 확인된 사실 — 오픈AI 공식 자료 기준

<div class="article-stats">
<strong>대상 모델</strong> GPT-6.2 아스트라, GPT-6.2 솔(11월 17일 출시). 다른 모델은 영향 없음<br/>
<strong>변화</strong> 지난주 대비 한도 도달 속도 아스트라 40%, 솔 25% 빨라짐<br/>
<strong>과거 사용분</strong> 차액 소급 청구 없음<br/>
<strong>보상</strong> 고·플러스·프로·비즈니스 구독자에게 저장형 리셋 1회<br/>
<strong>리셋 사용 조건</strong> 리셋이 덮는 한도 중 하나 이상이 80% 미만 남아야 함, 모바일 앱에서는 불가<br/>
<strong>API 단가(변동 없음)</strong> 아스트라 100만 토큰당 입력 8달러·캐시 입력 0.40달러·출력 40달러, 솔 2달러·0.10달러·10달러
</div>

### 무엇이 바뀌었나

소티오는 게시물에서 "같은 작업이 요금제 사용 한도를 더 많이 쓰게 된다"고 적었다. 동시에 두 모델이 이전 세대인 GPT-6 아스트라와 GPT-6.1 솔보다는 여전히 같은 한도에서 더 오래 쓸 수 있다고 덧붙였다. 오픈AI는 11월 17일 <a href="https://openai.com/index/introducing-gpt-6-2-astra-sol/" target="_blank" rel="noopener">출시 발표문</a>에서 두 모델이 "더 적은 출력 토큰으로 더 나은 결과"를 내 "사용 한도 안에서 더 많은 일을 할 수 있다"고 홍보했다. 그런데 출시 첫 주 이용자가 느낀 여유 중 일부는 모델 효율이 아니라 집계 오류 덕분이었던 셈이다.

두 모델은 챗GPT 워크(Work)와 코덱스에서 쓰이며, <a href="https://learn.chatgpt.com/docs/whats-new/gpt-62-astra-sol" target="_blank" rel="noopener">오픈AI 안내</a>에 따르면 워크와 코덱스는 사용량을 공유한다.

### 저장형 리셋은 어떻게 작동하나

<a href="https://help.openai.com/en/articles/20001498-how-resets-work-in-codex" target="_blank" rel="noopener">오픈AI 도움말 '코덱스 리셋 작동 방식'</a>에 따르면 저장형 리셋은 받는 순간 한도를 채우지 않는다. 계정에 보관했다가 이용자가 고른 시점에 쓴다.

- **사용 위치**: 데스크톱 앱 설정 > 사용량 및 결제(Usage & billing), 웹은 사용량(Usage) 설정. 코덱스 CLI에서는 `/usage` 입력 후 Redeem reset. <strong>모바일 앱에는 이 기능이 없다.</strong>
- **사용 조건**: 리셋이 덮는 한도 중 하나라도 남은 양이 80% 미만이어야 한다. 모두 80% 이상이면 "지금은 리셋이 필요하지 않다"는 안내가 뜨고 리셋은 보관된다.
- **복구 범위**: 고는 월간 한도, 플러스·비즈니스 스탠더드는 5시간·주간 한도, 프로 100·200·500은 주간 한도. 이미지 생성, 파일 업로드, 일반 음성 대화 한도는 바뀌지 않는다.
- **갱신 시각 변화**: 리셋으로 사용 기간이 다시 시작되면 다음 갱신 시각도 바뀐다. 예를 들어 금요일에 끝날 주간 기간을 화요일에 리셋하면 다음 갱신은 그다음 화요일이다. 구독 결제일은 바뀌지 않는다.
- **만료**: 만료 시각은 계정과 공지에 표시된다. 고객지원은 만료된 무료 리셋을 다시 지급하거나 연장하지 않는다고 도움말은 밝혔다.

### 12월에는 챗GPT·코덱스 한도가 하나로

이번 정정과 별개로, <a href="https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits" target="_blank" rel="noopener">오픈AI 도움말</a>은 12월부터 플러스·프로·비즈니스 요금제의 사용 한도를 챗GPT와 코덱스가 함께 쓰고, 토큰 단위로 계산한다고 안내했다. 인스턴트(Instant) 채팅은 이 한도를 쓰지 않는다. 오픈AI는 "대부분의 이용자는 지금보다 더 자주 리셋을 기다리지 않을 것"이라고 예상했지만, 요금제별 통합 한도 수치는 공개하지 않았다.

## 미확인·전망 (사실과 구분)

- **"40% 더 빨리"의 정확한 의미**: 오픈AI는 정정 전후 차감 비율을 공개하지 않았다. 소모 속도가 1.4배가 됐다고 읽으면 같은 한도로 할 수 있는 아스트라 작업량은 약 71%(1÷1.4), 솔은 80%(1÷1.25)가 된다. 이는 이 글의 계산이며, <a href="https://www.tokenpost.kr/news/ai/445036" target="_blank" rel="noopener">토큰포스트</a>도 이 수치만으로 가능한 작업 수가 그만큼 줄었다고 단정할 수 없다고 짚었다.
- **오류 원인과 기간**: 무엇이 잘못 계산됐는지, 어떤 이용자가 영향을 받지 않았는지는 밝혀지지 않았다(<strong>미확인</strong>).
- **엔터프라이즈·에듀**: 보상 대상 요금제 목록에 없다. 이들 워크스페이스가 과소 집계 대상이었는지도 공지에 없다(<strong>미확인</strong>).
- **한도 초과 크레딧 단가**: <a href="https://www.infoworld.com/article/4253883/openais-gpt%E2%80%916-2-correction-means-you-get-less-ai-for-the-same-fee.html" target="_blank" rel="noopener">인포월드</a>는 오픈AI 문서를 인용해, 한도를 넘긴 GPT-6.2 사용을 크레딧으로 결제하면 2027년 2월 28일까지 표준 요율의 3배, 3월 1일부터 6배가 든다고 보도했다. 이 글에서 해당 오픈AI 원문은 확인하지 못했다.
- **비즈니스 요금제 추가 혜택**: 일부 해외 보도는 비즈니스 이용자에게 연말까지 패스트 모드를 무료로 준다고 전했지만, 이 글에서 확인한 오픈AI 공지와 도움말에는 없었다(<strong>미확인</strong>).
- **국내 조건**: 구독료는 바뀌지 않는다고 오픈AI는 밝혔다. 국내 원화 결제 금액이 따로 조정되는지, 보상 리셋 지급 시점이 국가별로 다른지는 <strong>미확인</strong>이다. 리셋 화면에 표시되는 만료·갱신 시각이 어느 시간대 기준인지도 계정 화면에서 확인해야 한다.

## 국내 이용자에게 미치는 영향

국내 매체도 26~27일 잇달아 보도했다. <a href="https://www.digitaltoday.co.kr/news/articleView.html?idxno=718631" target="_blank" rel="noopener">디지털투데이</a>는 일반 대화보다 연산을 많이 쓰는 코딩 작업에서 한도 소진이 두드러질 수 있다고 전했다. 실제로 영향이 큰 쪽은 코덱스로 긴 에이전트 작업을 돌리는 개발자다. 출시 첫 주에 "한도가 넉넉해졌다"고 느껴 작업량을 늘렸다면, 이번 주부터는 같은 작업에서 한도가 더 빨리 찬다.

요금은 오르지 않았지만, 같은 돈으로 할 수 있는 일의 양은 줄었다. 구독 한도는 회사가 집계 방식을 바꾸면 달라질 수 있다는 점도 이번에 드러났다. 팀 단위로 쓴다면 한 주의 체감보다 여러 주의 사용량 기록을 기준으로 예산을 잡는 편이 안전하다.

<div class="article-callout tip">
<strong>지금 할 수 있는 일</strong><br/>
1. <strong>리셋 확인</strong>: PC 웹이나 데스크톱 앱의 사용량 화면에서 "1 reset available" 같은 표시와 만료 시각을 확인한다. 휴대폰 앱에서는 보이지 않는다.<br/>
2. <strong>아껴 두기</strong>: 리셋은 남은 한도가 80% 미만일 때만 쓸 수 있고, 쓰면 다음 갱신 시각이 바뀐다. 정기 갱신이 곧 돌아온다면 아껴 두고, 마감 직전 한도가 바닥났을 때 쓰는 편이 효과가 크다. 만료 전에는 꼭 쓴다.<br/>
3. <strong>모델 나눠 쓰기</strong>: 아스트라의 차감 폭이 솔보다 크다. 코드 리뷰·작은 수정은 솔, 여러 서비스에 걸친 버그 추적처럼 어려운 작업만 아스트라로 돌리는 식으로 나눈다.<br/>
4. <strong>사용량 기록</strong>: 대표 작업 몇 개를 정해 같은 모델·추론 수준으로 돌린 뒤 사용량 화면의 감소폭을 적어 둔다. 12월 한도 통합 뒤에도 같은 방식으로 다시 비교한다.<br/>
5. <strong>한도가 자주 막힌다면</strong>: 구독 상향, 추가 크레딧, API 중 무엇이 싼지 같은 작업 기준으로 비교한다. API는 구독 한도와 별개로 토큰당 과금된다.
</div>

## 한계

이 글은 11월 28일 확인한 소티오의 X 게시물, 오픈AI 출시 발표문과 도움말 3건, ChatGPT 안내 문서, 인포월드·비즈니스인사이더·더넥스트웹·디지털투데이·토큰포스트 보도에 근거했다. 계정에서 정정 전후 사용량을 측정하지 않았고, 리셋 만료 기간과 요금제별 실제 작업 가능량은 계정마다 다를 수 있다. 오픈AI가 추가 설명을 내면 내용이 바뀔 수 있다.

<p><em>최종 확인일 2026-11-28.</em></p>

<div class="article-callout info">
<strong>출처 (공식·1차 자료 / 보도·해설 구분)</strong><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://x.com/thsottiaux/status/2125784147889393806" target="_blank" rel="noopener">Thibault Sottiaux(오픈AI) X 게시물 — GPT-6.2 과금 오류 정정 공지 (2026-11-26)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://openai.com/index/introducing-gpt-6-2-astra-sol/" target="_blank" rel="noopener">OpenAI — Introducing GPT-6.2 Astra and Sol (2026-11-17)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://learn.chatgpt.com/docs/whats-new/gpt-62-astra-sol" target="_blank" rel="noopener">ChatGPT Learn — GPT-6.2</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://help.openai.com/en/articles/20001498-how-resets-work-in-codex" target="_blank" rel="noopener">OpenAI Help Center — How resets work in Codex</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits" target="_blank" rel="noopener">OpenAI Help Center — Understanding ChatGPT and Codex usage limits</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan" target="_blank" rel="noopener">OpenAI Help Center — Using Codex with your ChatGPT plan</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.infoworld.com/article/4253883/openais-gpt%E2%80%916-2-correction-means-you-get-less-ai-for-the-same-fee.html" target="_blank" rel="noopener">InfoWorld — OpenAI's GPT-6.2 correction means you get less AI for the same fee</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.businessinsider.com/openai-token-billing-cost-discount-mistake-sol-astra-2026-11" target="_blank" rel="noopener">Business Insider — OpenAI billing error means new AI model users will hit limits faster</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://thenextweb.com/news/openai-billing-mistake-gpt-6-2-usage-limits" target="_blank" rel="noopener">The Next Web — OpenAI fixes a GPT-6.2 billing mistake</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.digitaltoday.co.kr/news/articleView.html?idxno=718631" target="_blank" rel="noopener">디지털투데이 — 오픈AI, GPT-6.2 출시 당시 과금 오류 인정…사용 한도 최대 40% 빨리 닳는다</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.tokenpost.kr/news/ai/445036" target="_blank" rel="noopener">토큰포스트 — 오픈AI, 아스트라 한도 40% 빨리 소진…초기화 제공</a>
</div>

<div class="article-keypoints">
<ul>
<li>오픈AI, GPT-6.2 아스트라·솔 출시 때부터 구독 사용량이 대부분 이용자에게 적게 집계됐다고 인정하고 정정</li>
<li>지난주 대비 한도 도달 속도 아스트라 40%, 솔 25% 빨라짐 — 구독료와 API 단가는 그대로</li>
<li>과거 차액 청구 없음, 고·플러스·프로·비즈니스 구독자에게 저장형 리셋 1회 지급</li>
<li>리셋은 남은 한도 80% 미만일 때 웹·데스크톱·CLI에서만 사용 가능(모바일 앱 불가), 쓰면 다음 갱신 시각이 바뀜</li>
<li>12월부터 플러스·프로·비즈니스는 챗GPT·코덱스 한도 통합, 정정 전후 차감 비율·원인·국내 원화 조정 여부는 미확인</li>
</ul>
</div>
