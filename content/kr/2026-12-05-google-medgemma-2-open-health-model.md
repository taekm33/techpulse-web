---
title: "구글 '메드젬마 2' 공개 — 젬마 4 기반 의료 오픈 모델, 전자의무기록 조회·임상 점수 계산 도구 호출 지원"
summary: "구글이 12월 3일(현지 시간) 의료 AI 개발자용 오픈 모델 '메드젬마 2(MedGemma 2)'를 공개했다. 젬마 4를 바탕으로 서버용 26B MoE와 스마트폰·노트북용 E4B 두 가지로 나왔고, 전자의무기록(FHIR) 조회와 임상 점수 계산 코드 생성 같은 도구 호출 기능을 넣었다. 허깅페이스에서 약관 동의 후 내려받을 수 있지만 진단에 바로 쓰는 모델은 아니다. 확인된 사실과 구글 자체 벤치마크, 국내 의료기관·개발사가 따져 볼 조건을 공개 자료 분석으로 정리했다."
category: "ai-news"
date: "2026-12-05"
readingTime: 6
tags: ["구글", "메드젬마", "MedGemma 2", "젬마 4", "의료 AI", "오픈 모델", "FHIR", "온디바이스"]
---

<div class="article-tldr">
구글이 <strong>12월 3일(현지 시간, 한국 시간 4일 새벽)</strong> 의료 AI 개발자용 오픈 모델 <strong>메드젬마 2(MedGemma 2)</strong>를 공개했다. <a href="https://blog.google/innovation-and-ai/technology/health/medgemma-2/" target="_blank" rel="noopener">구글 발표문</a>에 따르면 젬마 4를 바탕으로 임상 지식을 더 학습시킨 모델로, 서버용 <strong>26B MoE</strong>(추론 때 약 40억 파라미터만 활성)와 휴대기기용 <strong>E4B</strong> 두 가지다. 전자의무기록 조회, 임상 점수 계산 코드 작성, 진료 지침·논문 인용 같은 <strong>도구 호출</strong> 기능이 새로 들어갔다. 가중치는 <a href="https://huggingface.co/collections/google/medgemma-2" target="_blank" rel="noopener">허깅페이스</a>에서 HAI-DEF 약관에 동의하면 내려받을 수 있다. 다만 구글은 이 모델의 출력이 진단·치료 결정에 바로 쓰이도록 만든 것이 아니라고 밝혔다.
</div>

이 글은 구글 블로그·구글 리서치 블로그, 허깅페이스 모델 카드, 구글 개발자 문서와 국내외 보도를 바탕으로 한 공개 자료 분석이다. 모델을 내려받아 돌리거나 성능을 재지 않았다. 아래 벤치마크 수치는 모두 구글이 발표한 값이다.

## 누구에게 중요한가

- **병원 정보팀과 의료 AI 스타트업**: 환자 기록 조회, 임상 점수 계산, 지침 인용을 모델 하나로 묶어 시험해 볼 수 있다. 상용 API로 환자 데이터를 내보내기 어려운 곳이라면 내부 서버나 기기 안에서 돌릴 수 있다는 점이 핵심이다.
- **인터넷이 불안정한 현장용 앱을 만드는 팀**: E4B는 스마트폰·태블릿·노트북에서 오프라인으로 돌아가도록 최적화됐다고 구글은 밝혔다.
- **의료 영상 연구자**: 흉부 X선, 피부, 병리 같은 2D 영상 과제에서 기반 모델인 젬마 4보다 점수가 올랐다고 구글이 발표했다.
- **일반 사용자**: 소비자용 앱이 아니다. 메드젬마 2는 개발자가 검증·수정해서 쓰는 기반 모델이며, 이걸로 스스로 진단하는 용도가 아니다.

## 확인된 사실 — 구글 공식 자료 기준

<div class="article-stats">
<strong>공개일</strong> 2026년 12월 3일(미국 시간)<br/>
<strong>기반</strong> 젬마 4 + 확장된 임상 지식 학습<br/>
<strong>26B MoE</strong> 전체 약 252억·활성 약 38억 파라미터(모델 카드), 서버·로컬 호스팅용, 추론·요약·영상·도구 호출<br/>
<strong>E4B</strong> 휴대폰·태블릿·노트북 온디바이스용, 오프라인 구동<br/>
<strong>입출력</strong> 텍스트·영상 입력 → 텍스트 출력, 128K 토큰 길이로 검증(모델 카드)<br/>
<strong>배포</strong> 허깅페이스(약관 동의 필요), LiteRT-LM, llama.cpp, 올라마, 언슬로스, MLX, 구글 클라우드 제미나이 플랫폼<br/>
<strong>약관</strong> HAI-DEF(Health AI Developer Foundations) 이용약관·금지 용도 정책
</div>

### 무엇이 달라졌나: 답변에서 도구 사용으로

1세대 메드젬마가 질문에 답하고 영상을 해석하는 데 머물렀다면, 2세대는 외부 도구를 부르는 기능을 기본으로 넣었다. <a href="https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/" target="_blank" rel="noopener">구글 리서치 블로그</a>는 세 가지를 예로 들었다.

1. **전자의무기록 조회**: 의료 데이터 표준인 FHIR 형식이나 SQL로 질의를 만들어 환자 기록에서 필요한 값을 찾는다.
2. **임상 점수 계산**: 계산식을 파이썬 코드로 작성한다. 구글은 이 코드를 샌드박스에서 실행하고 배포 전에 검증하라고 안내했다.
3. **근거 인용**: 병원 지침이나 펍메드(PubMed) 논문 구절을 찾아 출처와 함께 답하는 '그라운딩' 기능이다.

구글 발표문은 이런 기능으로 의료진이 빠진 정보를 찾고 환자 이력을 조회하는 도구를 만들 수 있다고 설명하면서, 의료진의 감독과 검증을 전제로 했다.

### 구글이 발표한 성능 (자체 평가, 독립 검증 전)

<a href="https://huggingface.co/google/medgemma-2-26B-A4B-it" target="_blank" rel="noopener">허깅페이스 모델 카드</a>의 표에서 26B 모델은 같은 크기의 젬마 4 26B와 비교됐다. 의료 에이전트 과제인 메드에이전트벤치(MedAgentBench) 성공률은 86.3%로 젬마 4(81.3%)보다 높았고, 임상 계산 과제인 메드칼크벤치 검증판(MedCalc-Bench Verified) 정확도는 72.8%로 젬마 4(66.2%)를 앞섰다. 구글 내부 병리 객관식 평가(PathMCQA)에서는 68.0%로 젬마 4(49.6%)와 차이가 가장 컸다.

작은 E4B는 같은 크기의 젬마 4 E4B와 비교됐다. 구글 리서치 블로그는 E4B가 메드칼크벤치에서 상대적으로 56%, 전자의무기록 질의 과제(AgentEHR)에서 F1 점수 2.5배 이상 개선됐다고 밝혔다. 의사 국가시험형 문제 모음인 MedQA(4지선다)는 82.3%로 젬마 4 E4B(74.0%)보다 높았다.

비교 대상이 모두 구글 자체 기반 모델이고, 일부 평가는 구글 내부 데이터라 외부에서 재현할 수 없다. 다른 회사의 의료 특화 모델이나 상용 대형 모델과 나란히 비교한 표는 발표에 없다.

### 누가 이미 쓰고 있나

구글은 1세대 메드젬마가 지금까지 1000만 회 넘게 다운로드됐고 파생 모델이 1000개 넘게 나왔다고 밝혔다. 사례로는 탄자니아 비영리단체 자카란다 헬스(현지 언어 모자보건 서비스)와 인도 전인도의학연구소(AIIMS, 외래 분류·피부 질환 선별)를 들었다. <a href="https://www.newstap.co.kr/news/articleView.html?idxno=339021" target="_blank" rel="noopener">뉴스탭</a>은 AIIMS 사례가 평가 단계라고 전했다.

## 미확인·전망 (사실과 구분)

- **독립 검증**: 위 점수는 모두 구글 발표 값이다. 실제 병원 데이터에서 같은 개선이 나오는지는 제3자 평가가 나와야 알 수 있다.
- **활성 파라미터와 입력 길이 표기 차이**: 구글 블로그는 26B 모델이 추론 때 '40억 개'만 쓴다고 했고, 모델 카드 표는 38억 개로 적었다. 입력 길이도 모델 카드 한쪽은 26B 최대 256K 토큰, 다른 쪽은 두 크기 모두 128K 토큰에서 검증했다고 적었다. 실사용 한도는 <strong>미확인</strong>이다.
- **3D 영상**: 모델 카드는 CT·MRI·전체 슬라이드 병리 영상 등에 대한 평가는 이 카드에 포함하지 않았다고 밝혔다. 이런 영상에서의 성능은 <strong>미확인</strong>이다.
- **구글 클라우드 비용**: 제미나이 플랫폼에서 배포할 수 있다고 했지만, 메드젬마 2 전용 요금표는 이 글에서 확인하지 못했다(<strong>미확인</strong>). 자체 호스팅이면 모델 사용료가 아니라 GPU·운영 비용이 든다.

## 국내 이용자 조건

- **국내 이용 가능 여부**: 허깅페이스·올라마 배포는 지역 제한 표시가 없어 국내에서도 약관 동의 후 내려받을 수 있다. 다만 HAI-DEF 약관과 금지 용도 정책은 제품에 넣기 전에 법무 검토가 필요하다.
- **한국어 성능**: 구글 발표와 모델 카드에서 한국어 지원이나 한국어 의료 데이터 평가는 찾지 못했다. 한국어 진료 기록·한국 진료 지침에서의 품질은 <strong>미확인</strong>이므로 국내 데이터로 먼저 시험해야 한다.
- **규제**: 진단·치료 판단을 돕는 소프트웨어는 국내에서 의료기기 인허가 대상이 될 수 있다. 메드젬마 2로 만든 제품이 어디에 해당하는지는 식품의약품안전처 기준으로 따로 확인해야 하며, 구글 발표는 한국 규제를 다루지 않았다.
- **환자 데이터**: 내부 서버나 기기 안에서 돌릴 수 있어 외부 API로 기록을 보내지 않는 구성이 가능하다. 그래도 학습·미세 조정에 진료 기록을 쓰려면 개인정보 보호 요건을 별도로 검토해야 한다.
- **원화 가격·시간대**: 가중치 다운로드 요금은 구글 자료에 언급되지 않았고, 원화 가격표는 해당 사항이 없다. 발표는 미국 시간 12월 3일 오전(한국 시간 4일 오전 2시)에 나왔고, 국내 매체는 4일 오전부터 보도했다.

<div class="article-callout tip">
<strong>지금 할 수 있는 선택</strong><br/>
1. <strong>작게 시작</strong>: 노트북에서 E4B를 올라마나 LiteRT-LM으로 띄워 비식별 처리한 샘플 기록으로 한국어 요약·질의 품질부터 본다.<br/>
2. <strong>도구 호출 시험</strong>: 사내 FHIR 서버나 테스트용 FHIR 데이터가 있다면 기록 조회 질의가 정확히 만들어지는지 확인한다. 생성된 계산 코드는 구글 안내대로 샌드박스에서만 실행한다.<br/>
3. <strong>서버 규모 산정</strong>: 26B는 구글 개발자 문서 기준 80GB 이상 GPU 한 장에서 돌릴 수 있다고 안내돼 있다. 보유 장비로 가능한지 먼저 계산한다.<br/>
4. <strong>약관·규제 확인</strong>: <a href="https://developers.google.com/health-ai-developer-foundations/terms" target="_blank" rel="noopener">HAI-DEF 이용약관</a>과 국내 의료기기 해당 여부를 제품 기획 단계에서 같이 검토한다.<br/>
5. <strong>사람 검토 전제</strong>: 출력은 예비 결과로 보고 의료진 확인 절차를 설계에 넣는다. 구글도 검증·조정 없이 쓰지 말라고 밝혔다.
</div>

## 한계

이 글은 12월 5일 확인한 구글 블로그, 구글 리서치 블로그, 허깅페이스 모델 카드·컬렉션, 구글 개발자 문서와 뉴스탭·더뉴런 보도에 근거했다. 모델을 실행해 성능·속도를 재지 않았다. 벤치마크는 구글 발표 값이며, 배포 경로와 약관은 바뀔 수 있다. 의료 판단에 대한 조언이 아니다.

<p><em>최종 확인일 2026-12-05.</em></p>

<div class="article-callout info">
<strong>출처 (공식·1차 자료 / 보도·해설 구분)</strong><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://blog.google/innovation-and-ai/technology/health/medgemma-2/" target="_blank" rel="noopener">Google — Introducing MedGemma 2: our most advanced open model for healthcare (2026-12-03)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/" target="_blank" rel="noopener">Google Research — Introducing MedGemma 2 (2026-12-03)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://huggingface.co/google/medgemma-2-26B-A4B-it" target="_blank" rel="noopener">Hugging Face — google/medgemma-2-26B-A4B-it 모델 카드</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://huggingface.co/collections/google/medgemma-2" target="_blank" rel="noopener">Hugging Face — MedGemma 2 컬렉션</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://developers.google.com/health-ai-developer-foundations/medgemma" target="_blank" rel="noopener">Google for Developers — MedGemma (HAI-DEF)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://developers.google.com/health-ai-developer-foundations/terms" target="_blank" rel="noopener">Health AI Developer Foundations 이용약관</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.newstap.co.kr/news/articleView.html?idxno=339021" target="_blank" rel="noopener">뉴스탭 — 구글, 의료 특화 오픈 AI 모델 '메드젬마 2' 공개… 오프라인 진료 환경까지 지원</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-4-2026/" target="_blank" rel="noopener">The Neuron — Everything That Happened in AI Today (2026-12-04)</a>
</div>

<div class="article-keypoints">
<ul>
<li>구글, 12월 3일 젬마 4 기반 의료 오픈 모델 메드젬마 2 공개 — 서버용 26B MoE, 온디바이스용 E4B</li>
<li>FHIR·SQL 기록 조회, 임상 점수 계산 코드, 지침·논문 인용 등 도구 호출 기능 추가</li>
<li>구글 발표 기준 메드에이전트벤치 86.3%(젬마 4 26B 81.3%) 등 개선, 독립 검증은 아직</li>
<li>허깅페이스에서 HAI-DEF 약관 동의 후 다운로드, 진단·치료 결정에 바로 쓰는 모델은 아님</li>
<li>한국어 성능, 국내 의료기기 해당 여부, 구글 클라우드 전용 요금은 미확인 — 국내 데이터로 먼저 시험 필요</li>
</ul>
</div>
