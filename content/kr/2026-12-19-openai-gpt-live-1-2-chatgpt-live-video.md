---
title: "챗GPT 음성, 이제 카메라 보며 대화한다 — GPT-Live-1.2 공개, 플러스 월 2만9000원부터"
summary: "오픈AI가 12월 18일(미국 시간) 듣고 말하면서 동시에 보는 음성 모델 GPT-Live-1.2를 공개했다. 실시간 영상과 휴대폰 화면 공유는 플러스 이상 유료 요금제의 iOS·안드로이드 앱에서 쓸 수 있고, 무료·고 이용자는 음성만 쓴다. 한국 요금 페이지는 월 2만9000원인 플러스에 이 기능을 포함했다. 필요한 앱 버전, 사용량, 영상 보관 조건, 오픈AI가 인정한 오류와 안전 평가 결과를 공개 자료 분석으로 정리했다."
category: "ai-news"
date: "2026-12-19"
readingTime: 6
tags: ["오픈AI", "챗GPT", "GPT-Live-1.2", "음성 AI", "실시간 영상", "화면 공유"]
---

<div class="article-tldr">
오픈AI가 <strong>12월 18일(미국 시간)</strong> 음성 모델 <strong>GPT-Live-1.2</strong>를 내놨다. <a href="https://openai.com/ko-KR/index/introducing-gpt-live-1-2/" target="_blank" rel="noopener">오픈AI 발표문</a>에 따르면 챗GPT가 말하고 듣는 도중에도 카메라 영상이나 공유된 휴대폰 화면을 계속 본다. 영상과 화면 공유는 <strong>플러스·프로·비즈니스·엔터프라이즈</strong> 요금제의 <strong>iOS·안드로이드 앱</strong>에서만 된다. 무료와 고(Go) 이용자는 음성 전용인 'GPT-Live-1.2 Quip'을 쓴다. 순차 적용 중이라 유료 이용자도 카메라 버튼이 늦게 보일 수 있다.
</div>

이 글은 오픈AI 발표문, 도움말, 시스템 카드, 한국 요금 페이지와 언론 보도를 바탕으로 한 공개 자료 분석이다. 기능을 실행해 보거나 성능을 재지 않았다.

## 누구에게 중요한가

- **플러스·프로 이용자**: 추가 요금 없이 쓸 수 있다. <a href="https://chatgpt.com/ko-KR/pricing/" target="_blank" rel="noopener">한국 요금 페이지</a>는 플러스(월 2만9000원) 항목에 '실시간 비디오가 지원되는 음성 대화'를 적어 두었다.
- **무료·고(월 1만3000원) 이용자**: 음성 모델은 바뀌지만 카메라와 화면 공유는 없다. 이 기능만 보고 고 요금제를 결제하면 안 된다.
- **시각장애인과 저시력 이용자**: 시각 보조 앱 비마이아이즈(Be My Eyes)가 이 모델을 시험하고 있다. 다만 오픈AI는 위험 감지용으로 의존하지 말라고 밝혔다(아래 참고).
- **음성 서비스를 만드는 개발자**: 같은 모델을 API로 쓸 수 있고, 영상이 켜지면 분당 요금이 올라간다.

## 확인된 사실 — 오픈AI 공식 자료 기준

<div class="article-stats">
<strong>발표</strong> 2026년 12월 18일(미국 시간)<br/>
<strong>영상·화면 공유 대상</strong> 플러스, 프로, 비즈니스, 엔터프라이즈(회사 관리자 설정에 따라 다름)<br/>
<strong>기기</strong> iOS·안드로이드 앱. 웹, 데스크톱, 코덱스, dot 통화에서는 불가<br/>
<strong>앱 버전</strong> 1.2026.314 이상. 안드로이드의 Work에서는 1.2026.335 이상<br/>
<strong>새 목소리</strong> 15종 추가. 영어(영국·인도·호주·아일랜드), 이집트 아랍어, 중국어, 스페인어(스페인), 튀르키예어<br/>
<strong>API 요금</strong> 음성 분당 0.05달러, 영상 포함 분당 0.07달러, 대기 분당 0.02달러
</div>

### 무엇이 달라졌나

<a href="/2026-07-09-openai-gpt-live-full-duplex-voice/">7월에 나온 GPT-Live-1</a>은 듣기와 말하기를 동시에 했지만 영상은 지원하지 않았다. 1.2는 여기에 영상을 더했다. 카메라에 비친 장면이 바뀌면 답변 도중에도 반응을 조정하고, 필요하면 먼저 말을 건다. 오픈AI는 가구 조립 단계 확인, 메뉴판과 표지판 번역, 앱 설정 안내를 사용 예로 들었다.

챗GPT의 실시간 영상 자체가 처음은 아니다. <a href="https://thenextweb.com/news/gpt-live-1-2-chatgpt-live-video-screen-sharing" target="_blank" rel="noopener">TNW</a>는 2024년 12월 '고급 음성 모드'에 먼저 들어갔다고 전했다. <a href="https://help.openai.com/en/articles/20001274-chatgpt-voice" target="_blank" rel="noopener">오픈AI 도움말</a>에 따르면 고급 음성과 표준 음성은 12월 11일 설정에서 사라졌고, 일부 이용자는 영상을 켤 때 아직 고급 음성으로 연결된다.

### 요금제별 차이

| 요금제 | 한국 표시 가격(월) | 음성 모델 | 영상·화면 공유 | 사용량(도움말 기준) |
|---|---|---|---|---|
| 무료 | 0원 | 1.2 Quip | 불가 | 제한적, 바뀔 수 있음 |
| 고 | 1만3000원 | 1.2 Quip | 불가 | 24시간 동안 3시간 |
| 플러스 | 2만9000원 | 1.2 | 가능 | 5시간·주간 한도에서 차감(순차 적용) |
| 프로 | 15만9000원부터 | 1.2 | 가능 | 챗GPT·코덱스 공용 주간 한도에서 차감 |

<a href="https://help.openai.com/en/articles/6825453-chatgpt-release-notes" target="_blank" rel="noopener">12월 18일 릴리스 노트</a>는 플러스·프로·비즈니스에서 영상을 켜도 한도가 더 빨리 줄지는 않는다고 밝혔다. 반면 도움말에는 영상과 화면 공유에 별도 한도가 있을 수 있다는 문구도 있다. 구체적인 분 단위 한도는 공개되지 않았다.

## 한국어는 어디까지 확인됐나

- **한국어 목소리는 이미 있다.** 도움말의 라이브 음성 목록에 한국어용 '햇살(Haetsal)'과 '한울(Hanul)'이 올라 있다. 이번에 챗GPT에 추가된 15종에는 한국어가 없다.
- **인식 언어를 한국어로 고정할 수 있다.** 설정 > 음성 > 언어에서 주로 쓰는 언어를 고르면 된다.
- **영상 속 한글을 얼마나 정확히 읽는지는 <strong>미확인</strong>이다.** 발표문과 시스템 카드에 한국어 영상 성능 수치가 없다.
- **한국은 별도로 제외되지 않았다.** 발표문은 '모든' 유료 이용자가 대상이라고 했고 한국 요금 페이지에도 기능이 표시돼 있다. 다만 도움말은 지역과 앱 버전에 따라 선택지가 다를 수 있다고 했다.

## 오픈AI가 인정한 오류와 안전 한계

- **틀린 확인**: 빠른 움직임을 놓치거나, 작은 글씨를 잘못 읽거나, 건너뛴 단계를 끝냈다고 말할 수 있다.
- **감시용으로 쓰지 말 것**: <a href="https://deploymentsafety.openai.com/gpt-live-1-2" target="_blank" rel="noopener">시스템 카드</a>는 주변을 계속 지켜보거나 긴급 상황을 알리는 용도로 의존해서는 안 된다고 적었다.
- **영상 안전 평가**: 일부러 어려운 사례만 모은 자체 평가에서 안전한 응답 비율은 93.8%로, 이전 고급 음성 모드의 76.5%보다 높았다. 그러나 과거 공격 시험에서 가져온 섭식장애 관련 사례에서는 이전 모드보다 점수가 낮았다.
- **청소년 보호의 빈틈**: 위기 안내나 부모 알림은 주로 대화 음성 기록을 근거로 작동한다. 카메라에만 보이는 위험 신호로는 작동하지 않을 수 있다.

성능 비교에서 오픈AI는 영상 평가 5개 중 4개에서 비교 모델보다 높거나 같은 점수를 받았다고 했다. 일부 경쟁 모델 점수는 각 회사 발표값이고 일부는 오픈AI가 측정했다. <strong>독립 검증된 순위가 아니다.</strong>

## 개인정보 — 무엇이 남나

도움말에 따르면 라이브 음성 클립은 대화 기록과 함께 30일간 보관된다. 대화를 삭제하면 관련 클립도 30일 안에 지우되, 보안·안전·법적 사유가 있으면 예외다. 음성과 영상 클립은 이용자가 설정에서 공유를 켠 경우에만 학습에 쓴다고 했다. 대화 글 기록은 '모든 사용자를 위한 모델 개선' 설정을 따로 따른다.

새 라이브 영상의 보관 기간은 분명하지 않다. 도움말은 영상 보관을 '과거 고급 음성 대화'에 대해서만 적었다. 시스템 카드는 자살, 무기, 청소년 안전 우려로 표시된 대화에서 사람이 영상 장면을 검토할 수 있다고 밝혔다.

## 미확인·전망 (사실과 구분)

- 영상과 화면 공유의 정확한 시간 한도: <strong>미확인</strong>
- 새 라이브 영상 클립의 보관 기간: <strong>미확인</strong>
- 표시된 원화 가격의 부가세 포함 여부와 앱스토어 결제 가격: 이 글에서 <strong>확인하지 못함</strong>
- <a href="https://techcrunch.com/2026/12/18/openai-adds-live-video-chat-to-chatgpt/" target="_blank" rel="noopener">테크크런치</a>는 오픈AI가 준비 중인 기기에 카메라가 달린다면 이런 모델이 유용할 수 있다고 봤다. 매체의 전망이며 발표된 계획이 아니다.

<div class="article-callout tip">
<strong>지금 할 수 있는 선택</strong><br/>
1. <strong>앱부터 업데이트</strong>: 플러스 이상인데 버튼이 없으면 앱 버전이 1.2026.314 이상인지 확인한다. 최신 버전이어도 순차 적용 때문에 기다려야 할 수 있다.<br/>
2. <strong>켜는 법</strong>: 음성 대화를 시작한 뒤 영상 아이콘을 누른다. 화면 공유는 + 메뉴에서 '화면 공유'를 고른다.<br/>
3. <strong>공유 전에 정리</strong>: 화면 공유 중에는 알림과 다른 앱도 보일 수 있다. 은행 앱, 인증번호, 메신저를 닫고 방해금지 모드를 켠다.<br/>
4. <strong>중요한 글자는 다시 확인</strong>: 약 용량, 계약 조건, 주차 표지판은 사진을 확대하거나 원문을 읽어 대조한다. 전기·가스·차량 작업은 AI의 '완료' 답변만 믿지 않는다.<br/>
5. <strong>결제 전에 한도 확인</strong>: 영상 때문에 플러스로 올릴 생각이라면 분 단위 한도가 공개되지 않았다는 점을 감안한다. 이미 구독 중이면 설정 > 사용량에서 남은 양을 본다.
</div>

## 한계

이 글의 내용은 12월 19일에 확인한 공개 문서를 따른다. 기능을 실행하지 않았으므로 한국어 대화 품질, 반응 속도, 계정별 적용 시점은 판단하지 않았다. 도움말은 계속 수정되고 있어 한도와 버전 조건이 바뀔 수 있다.

<p><em>최종 확인일 2026-12-19.</em></p>

<div class="article-callout info">
<strong>출처 (공식·1차 자료 / 보도·해설 구분)</strong><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://openai.com/ko-KR/index/introducing-gpt-live-1-2/" target="_blank" rel="noopener">OpenAI — 전이중 비디오를 지원하는 GPT-Live-1.2 소개 (2026-12-18)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://help.openai.com/en/articles/20001274-chatgpt-voice" target="_blank" rel="noopener">OpenAI 도움말 — ChatGPT Voice</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://help.openai.com/en/articles/6825453-chatgpt-release-notes" target="_blank" rel="noopener">OpenAI — ChatGPT 릴리스 노트 (2026-12-18)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://deploymentsafety.openai.com/gpt-live-1-2" target="_blank" rel="noopener">OpenAI — GPT-Live-1.2 시스템 카드</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://chatgpt.com/ko-KR/pricing/" target="_blank" rel="noopener">ChatGPT — 한국 플랜 및 요금</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://developers.openai.com/api/docs/models/gpt-live-1.2" target="_blank" rel="noopener">OpenAI 개발자 문서 — GPT-Live-1.2 API 요금</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://thenextweb.com/news/gpt-live-1-2-chatgpt-live-video-screen-sharing" target="_blank" rel="noopener">TNW — OpenAI's GPT-Live-1.2 lets ChatGPT see through your camera as it talks</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://techcrunch.com/2026/12/18/openai-adds-live-video-chat-to-chatgpt/" target="_blank" rel="noopener">TechCrunch — OpenAI adds live video chat to ChatGPT</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.digitalfocus.news/news/articleView.html?idxno=26555" target="_blank" rel="noopener">디지털포커스 — 오픈AI, 챗GPT 음성에 실시간 영상·화면 공유 기능 추가</a>
</div>

<div class="article-keypoints">
<ul>
<li>GPT-Live-1.2는 듣고 말하면서 카메라 영상이나 휴대폰 화면을 동시에 본다</li>
<li>영상은 플러스(월 2만9000원) 이상, iOS·안드로이드 앱 전용. 무료와 고는 음성만 가능</li>
<li>한국어 목소리 2종은 이미 있지만 한글 영상 인식 정확도는 미확인</li>
<li>건너뛴 단계를 끝냈다고 말할 수 있어 안전·계약·의약품 정보는 다시 확인해야 한다</li>
<li>영상 시간 한도와 새 영상 클립 보관 기간은 공개 자료에 명확하지 않다</li>
</ul>
</div>
