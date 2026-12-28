---
title: "클로드 오퍼스 5.6·소네트 5.6 공개 — 가격 동결, 무료 기본 모델 교체, 사전학습 연구 차단 논란"
summary: "앤트로픽이 12월 21일(미국 시간) 클로드 오퍼스 5.6과 소네트 5.6을 내놨다. API 가격은 이전 세대와 같고, 소네트 5.6은 claude.ai 무료 플랜의 새 기본 모델이 됐다. 오퍼스 5.6에만 LLM 사전학습 연구 요청을 막는 분류기가 들어가 업계 반발을 샀다. 1월 4일 오전 9시(한국 시간)까지 유료 플랜 사용량이 최대 2배로 늘어난다. 개발자가 바꿔야 할 API 설정과 한국 이용자 조건을 공개 자료 분석으로 정리했다."
category: "ai-news"
date: "2026-12-23"
readingTime: 7
tags: ["앤트로픽", "클로드", "Claude Opus 5.6", "Claude Sonnet 5.6", "AI 모델", "AI 안전"]
---

<div class="article-tldr">
앤트로픽이 <strong>12월 21일(미국 시간)</strong> <strong>클로드 오퍼스 5.6</strong>과 <strong>소네트 5.6</strong>을 공개했다. <a href="https://www.anthropic.com/news/claude-opus-5-6" target="_blank" rel="noopener">앤트로픽 발표문</a>에 따르면 API 가격은 오퍼스 5.6이 입력 100만 토큰당 4달러·출력 20달러, 소네트 5.6이 2달러·10달러로 이전 세대와 같다. 소네트 5.6은 claude.ai 무료 플랜의 새 기본 모델이다. 오퍼스 5.6에는 LLM 사전학습 연구 요청을 막는 분류기가 새로 붙었고, 막힌 요청은 오퍼스 5.5로 넘어간다.
</div>

이 글은 앤트로픽 발표문, 개발자 문서, 안전 정책 글과 언론 보도를 바탕으로 한 공개 자료 분석이다. 모델을 직접 돌려 성능을 재지 않았다.

## 누구에게 중요한가

- **claude.ai 무료 이용자**: 별도 조치 없이 기본 모델이 소네트 5.6으로 바뀐다.
- **프로·맥스·울트라·팀·엔터프라이즈 이용자**: 두 모델을 모두 쓸 수 있고, 연말 기간 사용량이 최대 2배로 늘어난다(1월 4일 오전 9시, 한국 시간 종료). 출시 때 준 1회 사용량 초기화 기회는 <strong>12월 25일 오후 4시 59분(한국 시간)에 이미 끝났다</strong>(업데이트 2026-12-28).
- **API 개발자**: 가격은 그대로지만 사고(thinking) 끄기, temperature 지정 같은 기존 설정이 오류를 낼 수 있다. 코드를 고치지 않고 모델 이름만 바꾸면 요청이 실패할 수 있다.
- **AI 모델을 연구·개발하는 팀**: 오퍼스 5.6에서 사전학습 데이터, 토크나이저, 아키텍처, 옵티마이저, 스케일링 관련 요청이 막힐 수 있다.

## 확인된 사실 — 앤트로픽 공식 자료 기준

<div class="article-stats">
<strong>발표</strong> 2026년 12월 21일(미국 시간), 한국 시간 12월 22일<br/>
<strong>API 모델명</strong> claude-opus-5-6, claude-sonnet-5-6<br/>
<strong>오퍼스 5.6 가격</strong> 입력 100만 토큰당 4달러, 출력 20달러(이전과 동일)<br/>
<strong>소네트 5.6 가격</strong> 입력 2달러, 출력 10달러(소네트 5.5와 동일)<br/>
<strong>오퍼스 5.6 패스트 모드</strong> 최대 2.5배 빠름, 입력 8달러·출력 40달러. 현재 구글 클라우드에서만 제공<br/>
<strong>제공 경로</strong> 클로드 앱 전 유료 플랜, 클로드 API, AWS, 구글 클라우드, 마이크로소프트 파운드리
</div>

### 무엇이 나아졌다고 했나

앤트로픽은 오퍼스 5.6이 오퍼스 5.5보다 자료를 더 깊이 읽고 자기 작업을 더 자주 점검한다고 설명했다. 코딩, 의료, 법률 업무와 함께 시각·공간 작업을 강점으로 꼽았다. 촘촘한 차트와 문서 읽기, 프런트엔드 웹 작업, 3D 모델 제작이 그 예다. 소네트 5.6은 스프레드시트나 메일함 점검처럼 반복적인 일을 더 잘한다고 <a href="https://www.cnbc.com/2026/12/21/anthropic-claude-opus-sonnet-5-6-models.html" target="_blank" rel="noopener">CNBC</a>가 전했다.

| 벤치마크(앤트로픽 발표값) | 오퍼스 5.6 | 소네트 5.6 | GPT-6.3 Astra | Gemini 4 Neon |
|---|---|---|---|---|
| FrontierCode 2.0 | 57.6% | 52.1% | 44.1% | 46.2% |
| Terminal-Bench 4.1 | 73.0% | 67.9% | 67.3% | 65.2% |
| AA Intelligence Index v5.1 | 65 | 59 | 61 | 59 |

이 표는 앤트로픽이 낸 수치이고 일부는 자체 실행 결과라고 각주에 적혀 있다. <strong>독립 기관이 검증한 순위가 아니다.</strong> 고객사 사례도 발표문에 실린 회사 측 인용이다. 예를 들어 한 보안 고객은 알려진 취약점의 75.4%를 찾았다고 했지만(오퍼스 5.5는 46%), 오탐도 더 많았다고 함께 적었다.

### 함께 나온 기능

- **항상 켜진 사고**: 두 모델 모두 사고 기능을 끌 수 없다. 끄라는 요청은 오류로 돌아온다.
- **클로드 듀엣(Claude Duet)**: 앤트로픽의 일상 업무용 능동형 에이전트에 두 모델이 순차 적용된다.
- **클로드 3D 빌드(3D Builds)**: 만들고 싶은 물건을 설명하면 3D 모델을 만들어 주는 새 아티팩트 유형이다. 다듬은 뒤 3D 프린팅용으로 내보낼 수 있다. 플랜별 제공 범위는 발표문에 없다.

## 논란 — 오퍼스 5.6의 사전학습 연구 차단

앤트로픽은 발표 사흘 전 <a href="https://www.anthropic.com/news/expanding-safeguards-ai-research" target="_blank" rel="noopener">안전장치 확대 글</a>에서 다음 모델이 LLM 사전학습 지원 요청을 막을 것이라고 예고했다. 공동창업자 샘 매캔들리시는 이 방식이 인기가 없을 것이고 이미 일부 고객을 불편하게 했다고 인정하면서도 안전을 위해 옳다고 썼다.

발표문에 따르면 이 분류기는 오퍼스 5.6에만 적용되고 소네트 5.6에는 없다. 전체 세션의 0.1% 미만에 걸린다고 했다. 막힌 요청은 오퍼스 5.5로 넘어가고 이용자에게 안내가 뜬다. 일반 코딩, 전통적 머신러닝, 파인튜닝, 무관한 AI 안전 연구, 표준 가속기용 강화학습·커널 작업은 대상이 아니라고 했다. 다만 앤트로픽 스스로 초기에는 지나치게 조심스럽게 운영해 무해한 요청도 걸릴 수 있다고 밝혔다.

CNBC에 따르면 일론 머스크와 허깅페이스 CEO 클레망 들랑그가 공개적으로 비판했다. 머스크는 이런 안전장치의 영향 범위가 과거에도 너무 넓었다고 주장했다. 경쟁사 대표의 주장이라는 점은 감안해야 한다.

생물학·암호해독·사이버 분류기도 두 모델에 모두 들어간다. 생물학 요청이 막히면 오퍼스 5.6은 오퍼스 5로, 소네트 5.6은 소네트 5.5로 넘어간다. 소네트 모델에 생물학 안전장치가 붙은 것은 이번이 처음이라고 했다. 보안 연구자는 <a href="https://www.anthropic.com/news/cyber-verification-program" target="_blank" rel="noopener">사이버 검증 프로그램</a>, 생명과학 연구자는 소속 기관을 통해 <a href="https://www.anthropic.com/news/life-sciences-verification-program" target="_blank" rel="noopener">생명과학 검증 프로그램</a>에 신청해 제한을 완화받을 수 있다.

## 개발자가 바로 확인할 것

<a href="https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide" target="_blank" rel="noopener">소네트 5.6 이전 가이드</a>는 다음 요청이 400 오류를 낸다고 적었다.

- <code>thinking.type</code>을 <code>disabled</code>, <code>enabled</code>(budget_tokens 지정), <code>between_tools</code>로 보내는 경우. <code>adaptive</code>를 쓰거나 생략하고, 사고량은 <code>output_config.effort</code>로 조절한다. 기본값은 <code>medium</code>으로 낮아졌다.
- <code>temperature</code>, <code>top_p</code>, <code>top_k</code>. API 버전 2026-10-21에서는 기본값을 넣어도 오류다.
- <code>tool_choice</code>의 <code>any</code>·<code>tool</code>, 어시스턴트 메시지 미리 채우기(prefill).

가격 표는 같아도 비용은 달라질 수 있다. 가이드는 소네트 5.6이 같은 텍스트에 소네트 4.6보다 약 30% 많은 토큰을 쓴다고 밝혔다. 소네트 4.6에서 바로 넘어온다면 실제 청구액을 따로 재 봐야 한다. 막힌 요청을 이전 모델로 자동 전환하려면 <a href="https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/fallback-models" target="_blank" rel="noopener">폴백 모델 문서</a>의 설정을 켜야 한다.

## 한국 이용자 조건

- **이용 가능 여부**: 발표문은 지역 제한 없이 모든 플랫폼과 유료 플랜에 제공한다고 했다. 한국을 따로 제외한다는 문구는 없다.
- **한국어 성능**: 발표문과 이전 가이드에 언어별 수치가 없다. 한국어 품질 변화는 <strong>미확인</strong>이다.
- **원화 가격**: API 가격은 달러로만 공시된다. 구독료의 원화 표시와 부가세 포함 금액은 이 글에서 <strong>확인하지 못했다.</strong>
- **연말 사용량 2배**: 미국 태평양 시간 기준을 한국 시간으로 바꾸면 12월 22일 오전 3시 이전 가입 계정에 자동 적용되고, <strong>1월 4일 오전 9시</strong>에 끝난다.
- **게스트 패스**: 맥스·울트라 추가 게스트 패스는 웹 결제 이용자 대상이며 EU, 영국 등 일부 국가에서는 제공되지 않는다. 한국 포함 여부는 <strong>미확인</strong>이다.

## 미확인·전망 (사실과 구분)

- 두 모델의 컨텍스트 창과 최대 출력 크기: 발표문과 이전 가이드에 구체 수치가 없어 <strong>미확인</strong>
- 패스트 모드의 클로드 API 직접 제공 시점: 앤트로픽은 '곧'이라고만 했다
- 사전학습 분류기의 오탐이 실제로 얼마나 줄지: 앤트로픽의 목표일 뿐 결과는 아직 알 수 없다
- 같은 날 오픈AI는 보안 특화 모델 GPT-6.2 Cyber와 일부 기관 대상 GPT-Ada를 내놨다고 CNBC가 전했다. 모델 출시 간격이 짧아지고 있다는 해석은 <a href="https://www.tokenpost.com/news/technology/80359" target="_blank" rel="noopener">토큰포스트</a> 등 매체의 분석이다.

<div class="article-callout tip">
<strong>지금 할 수 있는 선택</strong><br/>
1. <strong>유료 구독자라면 2배 기간 안에 무거운 작업을</strong>: 1회 사용량 초기화 기회는 12월 25일 오후 4시 59분(한국 시간)에 끝났다(업데이트 2026-12-28). 남은 혜택은 1월 4일 오전 9시(한국 시간)까지의 최대 2배 사용량이므로, 한도에 자주 걸리는 작업은 그 전에 처리한다.<br/>
2. <strong>API는 스테이징에서 먼저</strong>: 모델명을 바꾸기 전에 thinking, temperature, tool_choice, prefill 사용 여부를 코드에서 검색한다. 하나라도 있으면 400 오류에 대비해 수정한다.<br/>
3. <strong>비용은 실측으로</strong>: 대표 요청 수십 개를 이전 모델과 새 모델로 보내 입력·출력 토큰 수를 비교한다. effort를 low·medium·high로 바꿔 품질과 비용을 함께 본다.<br/>
4. <strong>모델 연구 팀은 대안 경로 확보</strong>: 사전학습·토크나이저 작업이 막히면 응답에 표시되는 모델명을 기록하고, 필요하면 소네트 5.6이나 다른 도구로 작업을 나눈다.<br/>
5. <strong>벤치마크는 내 업무로 다시 확인</strong>: 발표 수치는 회사 측 값이다. 자주 하는 작업 몇 가지로 이전 모델과 결과를 나란히 비교한 뒤 기본 모델을 바꾼다.
</div>

## 한계

이 글은 12월 23일에 확인한 공개 문서를 따르며, 12월 28일 발표문을 다시 열어 기한이 지난 초기화 안내를 고쳤다. 모델을 실행하지 않았으므로 한국어 품질, 응답 속도, 분류기 오탐 빈도는 판단하지 않았다. 개발자 문서의 모델 개요 페이지에는 아직 5.6 항목이 보이지 않아 컨텍스트 창 등 사양을 확인하지 못했다. 이전 가이드는 소네트 5.6 기준이며, 오퍼스 5.6에 같은 제약이 모두 적용되는지는 발표문의 '항상 켜진 사고' 외에는 따로 확인하지 않았다.

<p><em>최종 확인일 2026-12-28.</em></p>

<div class="article-callout info">
<strong>출처 (공식·1차 자료 / 보도·해설 구분)</strong><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.anthropic.com/news/claude-opus-5-6" target="_blank" rel="noopener">Anthropic — Introducing Claude Opus 5.6 and Claude Sonnet 5.6 (2026-12-21)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.anthropic.com/news/expanding-safeguards-ai-research" target="_blank" rel="noopener">Anthropic — Expanding our safeguards on AI research (2026-12-18)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card" target="_blank" rel="noopener">Anthropic — Claude Opus 5.6·Sonnet 5.6 시스템 카드</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide" target="_blank" rel="noopener">Claude 개발자 문서 — Sonnet 5.6 이전 가이드</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/fallback-models" target="_blank" rel="noopener">Claude 개발자 문서 — 폴백 모델</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.anthropic.com/news/cyber-verification-program" target="_blank" rel="noopener">Anthropic — 사이버 검증 프로그램</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.anthropic.com/news/life-sciences-verification-program" target="_blank" rel="noopener">Anthropic — 생명과학 검증 프로그램</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.cnbc.com/2026/12/21/anthropic-claude-opus-sonnet-5-6-models.html" target="_blank" rel="noopener">CNBC — Anthropic and OpenAI announce new models as safety debate intensifies</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.tokenpost.com/news/technology/80359" target="_blank" rel="noopener">TokenPost — OpenAI and Anthropic Introduce New AI Models as Release Cycles Shorten</a>
</div>

<div class="article-keypoints">
<ul>
<li>오퍼스 5.6(4·20달러)과 소네트 5.6(2·10달러)은 이전 세대와 같은 API 가격으로 나왔다</li>
<li>소네트 5.6이 claude.ai 무료 플랜의 새 기본 모델이 됐다</li>
<li>오퍼스 5.6에만 LLM 사전학습 연구 차단 분류기가 붙어 업계 비판을 받았다</li>
<li>사고 끄기, temperature 지정 등 기존 API 설정은 400 오류가 날 수 있어 코드 점검이 필요하다</li>
<li>벤치마크는 회사 발표값이고, 컨텍스트 창과 한국어 성능은 미확인이다</li>
</ul>
</div>
