---
title: "아마존, 첫 오픈웨이트 모델 '에르고' 공개 — 1.1조 파라미터 코딩 에이전트용, 베드록 100만 토큰당 1달러·3달러"
summary: "아마존이 AWS 리인벤트 2026에서 첫 자체 오픈웨이트 모델 '에르고(Ergo)'를 공개했다. 전체 1조1000억·토큰당 550억 파라미터를 쓰는 MoE 모델로, 코딩과 에이전트 작업에 맞췄다. 허깅페이스에서 무료 라이선스로 내려받아 상업적으로 쓸 수 있고, 베드록에서는 입력 100만 토큰당 1달러·출력 3달러다. 서울 리전은 글로벌 교차 리전 추론으로만 쓸 수 있다. 확인된 사실과 아마존 자체 벤치마크, 국내 도입 시 따질 점을 공개 자료 분석으로 정리했다."
category: "ai-news"
date: "2026-12-02"
readingTime: 7
tags: ["아마존", "AWS", "에르고", "Ergo", "오픈웨이트", "베드록", "리인벤트", "트레이니움"]
---

<div class="article-tldr">
아마존이 <strong>12월 1일(현지 시간, 한국 시간 2일 새벽)</strong> 라스베이거스 AWS 리인벤트 2026 기조연설에서 첫 자체 오픈웨이트 모델 <strong>아마존 에르고(Amazon Ergo)</strong>를 공개했다. <a href="https://www.aboutamazon.com/amazon-ergo" target="_blank" rel="noopener">아마존 발표문</a>에 따르면 에르고는 전체 1조1000억 파라미터 중 토큰마다 550억 개만 쓰는 전문가 혼합(MoE) 모델로, 소프트웨어 개발과 에이전트 작업을 겨냥했다. 가중치는 <a href="https://huggingface.co/Amazon-FMR/Ergo" target="_blank" rel="noopener">허깅페이스</a>에 무료 라이선스로 공개됐고 상업적 이용도 허용된다. <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html" target="_blank" rel="noopener">베드록</a>에서는 입력 100만 토큰당 <strong>1달러</strong>, 출력 <strong>3달러</strong>다.
</div>

이 글은 아마존·AWS 공식 발표문과 문서, 허깅페이스 모델 카드, 국내외 보도를 바탕으로 한 공개 자료 분석이다. 에르고를 내려받아 돌리거나 베드록에서 호출해 성능을 측정하지 않았다. 아래 벤치마크 수치는 모두 아마존이 발표한 값이다.

## 누구에게 중요한가

- **코딩 에이전트 비용이 부담인 개발팀**: 베드록 단가가 대형 상용 모델보다 낮게 책정됐다. 클로드 코드, 코덱스, 오픈코드, 키로 같은 도구에 연결해 쓸 수 있다고 AWS는 밝혔다.
- **모델을 자체 서버나 사내 클라우드에서 돌려야 하는 기업**: 가중치를 내려받아 vLLM·SG랭으로 서빙하거나 자사 데이터로 미세 조정할 수 있다.
- **중국산 오픈 모델을 쓰고 있는 팀**: 미국 정부가 중국 AI 모델 사용 규제를 검토 중이라는 보도가 이어지는 가운데, 미국 기업이 만든 대안이 하나 늘었다.
- **금융·공공처럼 데이터 국외 이전에 민감한 조직**: 서울 리전에서 에르고를 부르면 요청이 해외 리전에서 처리될 수 있다. 아래 '국내 이용자 조건'을 먼저 봐야 한다.

## 확인된 사실 — 아마존·AWS 공식 자료 기준

<div class="article-stats">
<strong>구조</strong> MoE, 전체 1.1조 파라미터·토큰당 활성 550억, 층당 전문가 256개 중 8개 + 공유 1개<br/>
<strong>컨텍스트</strong> 입력 100만 토큰, 최대 출력 12만8000 토큰(131,072)<br/>
<strong>베드록 가격(글로벌 교차 리전)</strong> 100만 토큰당 입력 1달러·캐시 읽기 0.03달러·캐시 쓰기 1.25달러·출력 3달러<br/>
<strong>베드록 가격(미국 교차 리전)</strong> 입력 1.10달러·출력 3.30달러<br/>
<strong>속도(아마존 발표)</strong> 베드록·트레이니움3에서 초당 400토큰 이상, 터보 모드 초당 2200토큰(제한 프리뷰, 가격 미정)<br/>
<strong>가중치</strong> 허깅페이스 MXFP4·MXFP8·BF16, 아마존 에르고 오픈웨이트 라이선스(무료, 상업 이용 허용, 이용 정책 준수 조건)
</div>

### 어디서 쓸 수 있나

AWS <a href="https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/" target="_blank" rel="noopener">출시 공지</a>와 베드록 모델 카드에 따르면 경로는 네 가지다.

1. **아마존 베드록**: 모델 ID `amazon.ergo-1.0`. 미국 교차 리전 프로필(`us.amazon.ergo-1.0`)과 글로벌 교차 리전 프로필(`global.amazon.ergo-1.0`)로만 부를 수 있고, 단일 리전(In-Region) 추론은 지원하지 않는다. 베드록에서는 프롬프트와 출력을 저장하지 않고 학습에 쓰지 않는 '제로 데이터 보존'으로 운영된다고 AWS는 밝혔다.
2. **직접 호스팅**: 허깅페이스에서 가중치를 받아 vLLM·SG랭으로 서빙한다. 아마존은 두 엔진을 출시일부터 지원한다고 했다.
3. **아마존 세이지메이커 AI**: AWS 안에서 미세 조정하고 호스팅한다.
4. **코딩 도구**: 키로에는 출시 당일 들어갔다. 베드록 문서는 클로드 코드에 연결하려면 LiteLLM 프록시가 필요하다고 적었다.

### 아마존이 내세운 성능 (자체 발표, 독립 검증 전)

아마존 발표문의 표에서 에르고는 딥SWE(DeepSWE) 74.2%로 비교 대상 중 2위였다. 1위는 문샷AI의 키미 K3.1 프로(77.9%)이고, 앤트로픽 클로드 오퍼스 5.5(71.3%)와 오픈AI GPT-6 아스트라(71.2%)보다는 높게 표시됐다. 반면 터미널벤치 사이언스 0.1에서는 21.3%로 GPT-6 아스트라(67.9%), 오퍼스 5.5(61.2%)와 차이가 컸다. 아마존은 7개 코딩 벤치마크 모두에서 "미국 오픈웨이트 모델 중 1위"라고 밝혔다. 일부 수치는 외부 공개 리더보드 값이고 나머지는 아마존이 직접 돌린 값이라고 표에 구분해 뒀다.

아마존 사업에서 뽑은 비공개 과제(FMR-Bench AI SWE)에서는 에르고가 65.4점으로 오픈웨이트 모델 중 가장 높았지만, 오퍼스 5.5(85.3점)와 GPT-6 아스트라(80.8점)에는 못 미쳤다. 같은 평가에서 과제 하나에 평균 14.3분, 1.41달러가 들어 키미 K3.1 프로(21.7분, 1.58달러)보다 빠르고 쌌다는 것이 아마존 설명이다. <a href="https://www.ddaily.co.kr/page/view/2026120203240185059" target="_blank" rel="noopener">디지털데일리</a>는 피터 디산티스 수석부사장이 기조연설에서 "벤치마크 1위를 노리지 않았다. 실제 업무를 가장 빠르고 비용 효율적으로 하는 모델을 만들려 했다"고 말했다고 전했다.

### 왜 오픈웨이트인가

<a href="https://www.cnbc.com/2026/12/01/aws-ergo-open-weight-ai-model.html" target="_blank" rel="noopener">CNBC</a>에 따르면 디산티스는 고객들이 보안·규제·공급망 불확실성 때문에 미국산 오픈웨이트 모델을 원한다고 말했다. CNBC는 미국 상무부가 중국 AI 기업을 거래제한 명단에 올리는 방안을 검토했다는 악시오스 보도와, 기업에 중국 모델 사용 공개를 요구하는 방안을 검토했다는 로이터 보도를 함께 전했다. <a href="https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/" target="_blank" rel="noopener">테크크런치</a>는 기업이 프롬프트와 데이터를 모델 제공사에 넘기지 않으려는 수요를 아마존이 겨냥했다고 해석했다. <a href="https://www.geekwire.com/2026/amazon-shifts-ai-strategy-with-new-open-weights-ergo-model-and-faster-trainium3sr-system/" target="_blank" rel="noopener">긱와이어</a>는 아마존이 기존 노바(Nova) 모델을 더는 프런티어 모델로 부르지 않는다고 보도했다.

## 미확인·전망 (사실과 구분)

- **벤치마크 독립 검증**: 아마존 내부 평가(FMR-Bench)는 공개되지 않은 데이터라 외부에서 재현할 수 없다. 공개 벤치마크도 상당수는 아마존이 직접 돌린 값이다. 제3자 평가가 나오기 전까지는 참고치로 봐야 한다.
- **직접 호스팅에 필요한 하드웨어**: 1.1조 파라미터 모델을 vLLM·SG랭으로 돌리는 데 필요한 GPU 수와 메모리는 이 글에서 확인한 모델 카드에 명시돼 있지 않다(<strong>미확인</strong>). 테크크런치도 에르고가 아마존 칩에 최적화돼 있어 자체 인프라에서 쓰기가 처음엔 얼마나 쉬울지 불분명하다고 지적했다.
- **터보 모드**: 트레이니움3와 S램 기반 신규 칩을 묶은 트레이니움3SR에서 초당 2200토큰을 낸다는 모드는 제한 프리뷰이며 가격은 나중에 발표한다고 아마존은 밝혔다.
- **지식 기준 시점**: 베드록 문서는 2026년 5월, 허깅페이스 모델 카드는 2026년 6월로 적어 서로 다르다.
- **개발 기간**: 아마존 발표문과 긱와이어는 11개월 전 시작한 개발 체계의 첫 결과물이라고 했고, 테크크런치는 AWS 임원 발언을 인용해 약 반년 개발했다고 전했다. 기준 시점이 다른 것으로 보이지만 정확한 차이는 <strong>미확인</strong>이다.

## 국내 이용자 조건

- **서울 리전**: 베드록 모델 카드의 리전 표에서 서울(ap-northeast-2)은 글로벌 교차 리전 추론만 지원한다. 글로벌 프로필은 제약 없이 전 세계 리전으로 요청을 보낼 수 있는 방식이라, 요청 데이터가 국내에서 처리된다는 보장이 없다. 데이터 국외 이전 규정을 따져야 하는 조직은 이 점을 먼저 확인해야 한다. 이 조건이 맞지 않으면 가중치를 받아 국내 인프라에서 직접 돌리는 방법이 남는다.
- **한국어 성능**: 허깅페이스 모델 카드의 언어 항목에는 영어만 표시돼 있고, 모델 카드는 학습 데이터에 적게 들어간 언어·분야에서 성능이 고르지 않을 수 있다고 적었다. 한국어 품질은 <strong>미확인</strong>이므로 실제 업무 문서로 먼저 시험해 봐야 한다.
- **원화 가격**: 베드록 요금은 달러로 공시된다. 원화 청구액은 환율과 부가세에 따라 달라지며, 별도 원화 가격표는 확인하지 못했다(<strong>미확인</strong>).
- **시간대**: 발표는 미국 태평양 시간 12월 1일 오전 기조연설에서 나왔고, 한국에서는 2일 새벽이다. 국내 매체 <a href="https://www.digitaltoday.co.kr/news/articleView.html?idxno=719800" target="_blank" rel="noopener">디지털투데이</a>, 디지털데일리 등이 2일 오전 보도했다.

<div class="article-callout tip">
<strong>지금 할 수 있는 선택</strong><br/>
1. <strong>비용 비교부터</strong>: 지금 쓰는 모델로 처리하는 대표 작업 몇 개를 골라 에르고와 같은 조건으로 돌리고, 토큰 단가가 아니라 과제당 시간과 비용을 비교한다. 아마존도 과제당 비용을 기준으로 제시했다.<br/>
2. <strong>프로필 선택</strong>: 데이터 처리 위치 제약이 없으면 미국 프로필이 글로벌 프로필보다 10% 비싸므로 글로벌 쪽이 싸다. 제약이 있으면 법무·보안팀과 먼저 확인한다.<br/>
3. <strong>코딩 도구 연결</strong>: 키로는 바로 쓸 수 있고, 클로드 코드는 LiteLLM 프록시를 거쳐야 한다고 베드록 문서는 안내한다. 기존 도구를 그대로 쓰면서 모델만 바꿔 시험할 수 있다.<br/>
4. <strong>직접 호스팅 검토</strong>: 국내 데이터센터에서 돌려야 한다면 MXFP4 가중치부터 시험하고, 필요한 GPU 규모와 운영 비용을 베드록 요금과 비교한다. 직접 호스팅하면 안전장치와 런타임 데이터 보호는 운영하는 쪽 책임이라고 아마존은 밝혔다.<br/>
5. <strong>라이선스 확인</strong>: 무료·상업 이용 가능이지만 <a href="https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md" target="_blank" rel="noopener">라이선스 원문</a>의 이용 정책 조건을 제품에 넣기 전에 읽어 둔다.
</div>

## 한계

이 글은 12월 2일 확인한 아마존 발표문 2건, AWS 출시 공지, 베드록 모델 카드, 허깅페이스 모델 카드와 테크크런치·CNBC·긱와이어·디지털데일리·디지털투데이 보도에 근거했다. 모델을 내려받거나 호출해 성능·속도·비용을 재지 않았다. 벤치마크와 속도는 아마존 발표 값이며, 베드록 지원 리전과 가격은 바뀔 수 있다.

<p><em>최종 확인일 2026-12-02.</em></p>

<div class="article-callout info">
<strong>출처 (공식·1차 자료 / 보도·해설 구분)</strong><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.aboutamazon.com/amazon-ergo" target="_blank" rel="noopener">Amazon — Introducing Amazon Ergo (2026-12-01)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates" target="_blank" rel="noopener">Amazon — AWS re:Invent 2026 News Briefing</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/" target="_blank" rel="noopener">AWS What's New — Amazon Ergo open weight foundation model is now available on Amazon Bedrock</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html" target="_blank" rel="noopener">Amazon Bedrock User Guide — Amazon Ergo-1.0 모델 카드(가격·리전)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://huggingface.co/Amazon-FMR/Ergo" target="_blank" rel="noopener">Hugging Face — Amazon-FMR/Ergo 모델 카드</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md" target="_blank" rel="noopener">Amazon Ergo Open-Weights License</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/" target="_blank" rel="noopener">TechCrunch — Amazon releases its first open-weight model, Ergo</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.cnbc.com/2026/12/01/aws-ergo-open-weight-ai-model.html" target="_blank" rel="noopener">CNBC — Amazon releases open-weight AI model as potential China crackdown looms</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.geekwire.com/2026/amazon-shifts-ai-strategy-with-new-open-weights-ergo-model-and-faster-trainium3sr-system/" target="_blank" rel="noopener">GeekWire — Amazon shifts AI strategy with new open-weights Ergo model</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.ddaily.co.kr/page/view/2026120203240185059" target="_blank" rel="noopener">디지털데일리 — 오픈웨이트 '아마존 에르고' 출격…中 일색 오픈 모델 시장에 도전장</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.digitaltoday.co.kr/news/articleView.html?idxno=719800" target="_blank" rel="noopener">디지털투데이 — 美 오픈웨이트 AI 모델 몰려온다..엔비디아 이어 AWS도 본격 참여</a>
</div>

<div class="article-keypoints">
<ul>
<li>아마존, 리인벤트 2026에서 첫 자체 오픈웨이트 모델 에르고 공개 — 1.1조 파라미터 MoE(토큰당 550억), 코딩·에이전트용</li>
<li>허깅페이스 무료 라이선스로 상업 이용 가능, 베드록 100만 토큰당 입력 1달러·출력 3달러(글로벌 프로필)</li>
<li>아마존 자체 발표 기준 딥SWE 74.2%로 오픈웨이트 중 상위권, 사내 과제에선 오퍼스 5.5·GPT-6 아스트라에 못 미침</li>
<li>서울 리전은 글로벌 교차 리전 추론만 지원 — 데이터 처리 위치 제약이 있으면 직접 호스팅 검토 필요</li>
<li>한국어 성능, 직접 호스팅 하드웨어 요구량, 터보 모드 가격, 원화 가격은 미확인</li>
</ul>
</div>
