---
title: "Claude Opus 5.6 '30일 데이터 보관' 정리 — ZDR 쓰는 기업이 확인할 것과 선택지"
summary: "앤트로픽은 Claude Opus 5.6을 12월 21일 '커버드 모델'로 지정했다. 이 모델에 보낸 프롬프트와 답변은 기본적으로 최소 30일 보관된다. 개인 요금제(Free·Pro·Max·Ultra)는 바뀌는 것이 없고, 무보관(ZDR) 계약으로 API·클라우드를 쓰는 기업만 해당된다. 영향 범위, 플랫폼별 증상, Legacy ZDR·EFS·Opus 5.5 가운데 무엇을 고를지 공식 문서를 바탕으로 정리했다."
category: "ai-news"
date: "2026-12-31"
readingTime: 7
tags: ["Claude", "Opus 5.6", "앤트로픽", "데이터 보관", "ZDR", "기업 보안"]
---

<div class="article-tldr">
<strong>핵심</strong>: Claude Opus 5.6에 보낸 프롬프트와 답변은 기본적으로 <strong>최소 30일 보관</strong>된다. 앤트로픽이 이 모델을 12월 21일 '커버드 모델(Covered Model)'로 지정했기 때문이다(<a href="https://support.claude.com/en/articles/15425695-covered-models" target="_blank" rel="noopener">앤트로픽 도움말</a>). <strong>Free·Pro·Max·Ultra 개인 요금제는 원래 데이터를 보관하므로 달라지는 것이 없다.</strong> 무보관(ZDR) 계약으로 API, 클로드 코드, AWS·구글 클라우드·마이크로소프트 파운드리를 쓰는 기업이 대상이다. 무보관을 지키려면 자격이 될 때 Legacy ZDR을 유지하거나, 데이터를 자기 클라우드에 두는 EFS(베타)를 쓰거나, ZDR이 그대로 적용되는 Opus 5.5에 머물면 된다. 아니면 30일 보관을 받아들이고 Opus 5.6을 쓴다.
</div>

이 글은 앤트로픽 도움말·개발자 문서와 보도를 바탕으로 한 공개 자료 분석이다. 실제 계정이나 콘솔 설정을 바꿔 보지는 않았다. 더디코더가 12월 30일 이 정책을 보도했지만, 도움말 문서상 Opus 5.6의 지정일은 출시일과 같은 12월 21일이다.

## 누구에게 중요한가

- **API 워크스페이스에 ZDR을 켜 둔 개발사**: Opus 5.6을 쓰려면 해당 워크스페이스에 보관을 켜거나, 아래 예외 자격을 확인해야 한다.
- **클로드 엔터프라이즈에서 ZDR로 클로드 코드를 쓰는 조직**: 대부분의 요금제에서 클로드 코드의 기본 모델이 Opus 5.6이다. 자격이 확인되지 않은 ZDR 조직에서는 이 모델 요청이 거부된다.
- **아마존 베드록·구글 클라우드에서 보관을 끄고 쓰는 곳**: ZDR이 확인되지 않은 계정이나 프로젝트에서는 Opus 5.6 호출이 오류를 낸다.
- **해당 없음**: 개인 요금제 사용자, 그리고 엔터프라이즈의 일반 채팅·코워크 사용자. 이 화면들은 이미 표준 보관으로 돌고 있다고 앤트로픽은 설명했다.

## 확인된 사실 — 앤트로픽 도움말 기준

<div class="article-stats">
<strong>대상 모델</strong> Claude Opus 5.6(12월 21일 지정), Fable 5.2·Mythos 5.2(11월 9일), Fable 5.1·Mythos 5.1(8월 31일), Fable 5·Mythos 5(6월 9일)<br/>
<strong>기본 보관</strong> 프롬프트·답변 최소 30일 뒤 자동 삭제(안전 조사 대상이거나 법적 의무가 있으면 예외)<br/>
<strong>정책 시행</strong> 2026년 6월 9일(Mythos급 모델부터)<br/>
<strong>적용 범위</strong> 모델을 따라간다. 클로드 앱, 클로드 플랫폼, 베드록, 구글 클라우드, 파운드리 모두 같다<br/>
<strong>예외</strong> 자격이 확인된 기업의 내부 업무와 '이용자가 클로드에 직접 입력할 수 없는 제품'은 Legacy ZDR 유지 가능
</div>

앤트로픽이 밝힌 이유는 여러 요청에 걸쳐서만 드러나는 공격이 있다는 것이다. <a href="https://support.claude.com/en/articles/15425996-data-retention-practices-for-covered-models" target="_blank" rel="noopener">데이터 보관 안내</a>는 같은 프롬프트를 조금씩 바꿔 수백 번 보내는 '베스트 오브 N' 탈옥을 예로 들고, 이런 위협을 잡으려면 프롬프트와 출력을 "함께 분석할 수 있도록 일시적으로 보관해야 한다"고 썼다.

보관된 데이터는 자동 안전 시스템이 먼저 본다. 사람이 읽는 것은 자동 시스템이 위험을 표시한 경우처럼 통제된 경로로만 가능하고, 승인된 소수 검토자만 할 수 있으며, 모든 접근은 검토자가 지우거나 고칠 수 없는 로그에 남는다고 앤트로픽은 설명했다. 자격이 되는 조직은 고객 관리 암호화 키와 접근 투명성 감사 로그를 더할 수 있다.

ZDR을 써도 보관이 0이 되는 것은 아니다. <a href="https://code.claude.com/docs/en/zero-data-retention" target="_blank" rel="noopener">클로드 코드 ZDR 문서</a>는 법적 의무가 있거나 사용 정책 위반으로 표시된 세션은 입력과 출력을 최대 2년까지 보관할 수 있다고 적었다. 앤트로픽은 이것이 표준 ZDR 정책에 따른 것이라고 적었다.

## 플랫폼별로 무엇이 달라지나

| 이용 경로 | ZDR 조직에서 Opus 5.6을 쓰려면 | 보관 데이터 위치 |
|---|---|---|
| 클로드 플랫폼(API 직접) | 콘솔 Data retention 페이지에서 해당 워크스페이스만 보관을 켠다. 다른 ZDR 워크스페이스는 그대로 | 앤트로픽 |
| 클로드 플랫폼 on AWS | API 직접과 같은 워크스페이스 단위 설정 | 앤트로픽 |
| 아마존 베드록 | 리전마다 데이터 보관을 켜야 한다. ZDR 확인 전에는 호출 오류 | AWS 안 |
| 구글 클라우드 에이전트 플랫폼 | 리전마다 데이터 공유를 켜야 한다. ZDR 확인 전에는 호출 오류 | 구글 클라우드 안 |
| 마이크로소프트 파운드리 | 보관은 애저 구독 단위. ZDR 구독이면 별도 구독을 새로 만들어야 한다 | 문서에 명시 없음 |
| 클로드 코드(엔터프라이즈 ZDR) | 기본 모델이 Opus 5.6이라 요청이 거부될 수 있다. 모델을 바꾸거나 보관 설정을 바꾼다(Primary Owner용 관리 콘솔 기능은 배포 중이라고 문서에 적혀 있다) | 설정에 따름 |

클로드 코드에서 "In order to access this model, your organization or workspace must have data retention enabled."라는 메시지가 뜨면, 문서는 <code>/model claude-opus-5-5</code>로 Opus 5.5로 바꾸라고 안내한다. 그래도 같은 메시지가 나오면 모델을 지정해 둔 설정 위치를 찾아 바꿔야 한다.

## 선택지 비교

| 구분 | Legacy ZDR 유지 | EFS(Enterprise Frontier Safeguards) | 30일 보관 수용 | Opus 5.5에 머물기 |
|---|---|---|---|---|
| 누가 쓸 수 있나 | 자격이 확인된 기업만. 내부 업무와 이용자가 직접 입력할 수 없는 제품 한정 | 앤트로픽이 자격을 확인한 조직. 공개 베타 | 모든 상업 고객 | 기존 ZDR 고객 |
| 프롬프트·답변 보관 | 보관 없음 | 암호화된 사본을 <strong>고객 소유 버킷</strong>에 저장 | 앤트로픽(또는 클라우드) 30일 | 기존 계약대로 |
| 안전 사례 검토 | 자동 안전 감시 없음 | 고객 팀이 검토 | 앤트로픽의 소수 전문팀(또는 고객 팀) | 기존대로 |
| 추가 비용 | 문서에 언급 없음 | 앤트로픽 요금 없음. 스토리지·읽기쓰기·전송료는 클라우드가 청구 | 문서에 언급 없음 | 문서에 언급 없음(모델 단가는 별개) |
| 주의 | 이용자가 자유 입력하는 서비스에는 못 씀 | HIPAA 대상 아님. 워크스페이스 전체 요청에 적용 | 사내 규정·고객 계약과 맞는지 확인 | 최신 모델 기능 포기 |

EFS 쪽 세부는 <a href="https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/overview" target="_blank" rel="noopener">개발자 문서</a> 기준이다. 문서는 EFS가 모델 동작, API 가격, 사용 한도를 바꾸지 않는다고 했다. 다만 코드 실행 컨테이너, Files API 업로드, Batch API 결과, Managed Agents 세션처럼 플랫폼 기능이 스스로 저장하는 데이터는 EFS 범위 밖이다. <a href="https://claude.com/resources/articles/zero-data-retention-with-enterprise-frontier-safeguards" target="_blank" rel="noopener">11월 23일 공개 베타 발표</a>는 EFS 데이터를 모델이나 분류기 학습에 쓰지 않는다고 밝혔다. 기본 30일 보관 데이터의 사용 방식은 도움말이 개인정보 센터로 안내하므로, 계약서와 함께 그쪽을 확인하는 편이 정확하다.

## 어떤 경우에 무엇을 고르나

1. **Opus 5.6이 꼭 필요하지 않다** → Opus 5.5를 기본 모델로 고정한다. 앤트로픽은 기존 ZDR을 Opus 5.5 이하에서 유지할 수 있다고 밝혔다. 가장 빠르고 바꿀 것이 적다.
2. **사내 업무용, 또는 이용자가 직접 입력하지 않는 자동화 제품이다** → 계정 팀에 Legacy ZDR 자격을 문의한다. 확인과 약관 수락이 끝나야 적용된다. 베드록·구글 클라우드에서는 해당 계정·프로젝트에 Opus 5.6용 ZDR이 실제로 활성화된 뒤부터다.
3. **고객이 자유롭게 입력하는 서비스에 Opus 5.6을 넣고 싶다** → Legacy ZDR 예외에 들지 않는다. EFS(자격 필요)를 쓰거나 30일 보관을 받아들여야 한다.
4. **건강정보(PHI) 같은 규제 데이터를 다룬다** → EFS는 HIPAA 대상 서비스가 아니라고 문서에 명시돼 있다. 이런 작업은 기존 Legacy ZDR 조직이나 별도 조직으로 분리하라는 것이 앤트로픽의 안내다.
5. **보관은 받아들이되 범위를 줄이고 싶다** → 클로드 플랫폼에서는 워크스페이스 단위로 설정되므로, Opus 5.6 전용 워크스페이스만 보관을 켜고 나머지는 ZDR로 둔다.

## 한국 이용자 조건

- **한국어 문서**: 같은 도움말이 <a href="https://support.claude.com/ko/articles/15425695-covered-models" target="_blank" rel="noopener">한국어판</a>으로도 있고 Opus 5.6 항목도 반영돼 있다. 다만 한국어판은 'Covered Models'를 '지원되는 모델'로 옮겨 놓아, 일반적인 '지원 모델 목록'과 헷갈리기 쉽다. 사내 공지에 옮길 때는 '보관 대상 모델'처럼 뜻을 풀어 쓰는 편이 낫다.
- **국내 개인정보 규정과의 관계**: 30일 보관이 국내 개인정보 처리 방침이나 고객 계약에 어떤 영향을 주는지는 앤트로픽 문서가 다루지 않는다. 이 글도 법률 판단을 하지 않는다. 보관을 켜기 전에 사내 개인정보·법무 담당과 확인한다.
- **클라우드 리전**: 베드록·구글 클라우드는 리전마다 설정해야 한다고 문서에 적혀 있다. 서울 리전에서 Opus 5.6의 제공 여부와 설정 화면은 확인하지 못해 <strong>미확인</strong>이다.
- **개인 사용자**: Pro·Max·Ultra 이용자는 따로 할 일이 없다. 개인 요금제 보관 정책 자체는 이번 지정과 무관하게 기존 그대로다.

## 미확인·전망 (사실과 구분)

- Legacy ZDR 자격의 구체적 심사 기준: 공개 문서에는 '내부 업무'와 '이용자가 직접 입력할 수 없는 제품'이라는 조건만 있다.
- EFS의 정식 출시 시점과 파운드리 지원 일정: 문서는 "곧"이라고만 했다.
- 앞으로 나올 모델의 지정 여부: 앤트로픽은 새 모델을 지정하면 목록을 갱신하겠다고 했다. Opus급까지 대상이 넓어진 만큼, 다음 상위 모델도 지정될 가능성을 염두에 두고 계약을 검토하는 편이 안전하다. 이는 추론이다.
- 더디코더는 기업 고객 사이에 반발이 있다고 전했지만, 규모를 보여 주는 수치는 없다.

<div class="article-callout tip">
<strong>지금 할 수 있는 일</strong><br/>
1. <strong>우리 조직이 ZDR인지 확인</strong>: 콘솔 워크스페이스, 클로드 코드 엔터프라이즈, 베드록·구글 클라우드·파운드리 설정을 각각 본다. ZDR이 아니면 할 일이 없다.<br/>
2. <strong>클로드 코드 기본 모델 점검</strong>: ZDR 조직이면 기본 모델이 Opus 5.6인지 보고, 필요하면 Opus 5.5로 고정한다.<br/>
3. <strong>제품 유형 분류</strong>: 사내용·비입력형인지, 고객이 자유 입력하는 서비스인지 나눈다. 앞쪽은 Legacy ZDR 자격을, 뒤쪽은 EFS나 30일 보관을 검토한다.<br/>
4. <strong>워크스페이스 분리</strong>: 보관을 켤 경우 Opus 5.6 전용 워크스페이스로 범위를 좁힌다.<br/>
5. <strong>규제 데이터 분리</strong>: 건강정보 등은 EFS로 보내지 않는다.
</div>

관련 글: <a href="/2026-12-23-anthropic-claude-opus-sonnet-5-6/">Claude Opus 5.6·Sonnet 5.6 출시 정리</a>, <a href="/2026-11-11-anthropic-claude-fable-mythos-5-2/">Claude Fable 5.2·Mythos 5.2 출시와 30일 보관 조건</a>

## 한계

이 글은 12월 31일에 연 앤트로픽 도움말 2건(커버드 모델, 데이터 보관 안내), 클로드 코드 ZDR 문서, EFS 개발자 문서·베타 발표와 더디코더 보도를 따른다. 실제 콘솔이나 클라우드 계정에서 설정을 바꿔 보지 않았다. 계약 조건은 조직마다 다를 수 있고, 도움말은 예고 없이 바뀔 수 있으므로 적용 전에 원문과 계약서를 다시 확인해야 한다.

<p><em>최종 확인일 2026-12-31</em></p>

<div class="article-callout info">
<strong>출처 (공식·1차 자료 / 보도·해설 구분)</strong><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://support.claude.com/en/articles/15425695-covered-models" target="_blank" rel="noopener">Claude Help Center — Covered Models</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://support.claude.com/en/articles/15425996-data-retention-practices-for-covered-models" target="_blank" rel="noopener">Claude Help Center — Data retention practices for Covered Models</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://code.claude.com/docs/en/zero-data-retention" target="_blank" rel="noopener">Claude Code Docs — Zero data retention</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/overview" target="_blank" rel="noopener">Claude Platform Docs — Enterprise Frontier Safeguards</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://claude.com/resources/articles/zero-data-retention-with-enterprise-frontier-safeguards" target="_blank" rel="noopener">Claude — Zero data retention with Enterprise Frontier Safeguards is now in beta (2026-11-23)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://support.claude.com/ko/articles/15425695-covered-models" target="_blank" rel="noopener">Claude 도움말 센터 — 커버드 모델(한국어판)</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/" target="_blank" rel="noopener">The Decoder — Anthropic limits zero data retention for businesses using Claude Opus 5.6 (2026-12-30)</a>
</div>

<div class="article-keypoints">
<ul>
<li>Opus 5.6은 12월 21일 커버드 모델로 지정돼 프롬프트·답변이 기본 최소 30일 보관된다</li>
<li>개인 요금제와 엔터프라이즈 일반 채팅은 바뀌는 것이 없고, ZDR 기업만 해당된다</li>
<li>자격이 확인된 기업은 내부 업무·비입력형 제품에 한해 Legacy ZDR을 유지할 수 있다</li>
<li>EFS는 데이터를 고객 버킷에 두는 베타 방식이며 앤트로픽 요금은 없지만 HIPAA 대상이 아니다</li>
<li>Opus 5.6이 꼭 필요하지 않다면 Opus 5.5에서 기존 ZDR을 그대로 쓸 수 있다</li>
</ul>
</div>
