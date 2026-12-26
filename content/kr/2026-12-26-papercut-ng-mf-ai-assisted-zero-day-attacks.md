---
title: "페이퍼컷 NG/MF 인쇄 서버에 'AI 생성 다단계 공격' — 패치는 12월 29일 오전 8시(한국 시간), 그전까지 인터넷 차단 권고"
summary: "인쇄 관리 소프트웨어 페이퍼컷(PaperCut)이 12월 24일 NG/MF 서버를 노린 AI 생성 다단계 공격이 진행 중이라고 공지했다. 수정판 26.0.8·25.0.15는 12월 29일 오전 8시(한국 시간)에 나온다. 그때까지 인터넷에 노출된 서버의 외부 접속을 막고 침해 흔적을 점검하라고 권고했다. 버전 24 이하는 수정판이 없다. 관리자가 지금 할 일과 아직 모르는 점을 공개 자료 분석으로 정리했다."
category: "it-news"
date: "2026-12-26"
readingTime: 6
tags: ["페이퍼컷", "PaperCut", "제로데이", "보안 패치", "AI 보안", "인쇄 서버"]
---

<div class="article-tldr">
인쇄 관리 소프트웨어 회사 페이퍼컷이 <strong>12월 24일</strong> <a href="https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/" target="_blank" rel="noopener">사전 공지</a>를 내고 "복잡한 AI 생성 다단계 공격"이 NG/MF 서버를 상대로 개발·사용되고 있다고 밝혔다. 수정판 <strong>26.0.8</strong>과 <strong>25.0.15</strong>는 <strong>12월 29일 오전 8시(한국 시간)</strong>에 배포된다. 그때까지는 인터넷에서 서버로 들어오는 접속을 막으라고 했다. 버전 24 이하에는 수정판이 나오지 않는다.
</div>

이 글은 페이퍼컷 공지와 보안 매체 보도를 바탕으로 한 공개 자료 분석이다. 취약점을 재현하거나 서버를 점검하지 않았다.

## 누구에게 중요한가

- **페이퍼컷 NG 또는 MF를 운영하는 IT 관리자**: 학교, 기업, 공공기관에서 복합기 출력·과금 관리를 맡는 서버가 대상이다.
- **외부에서 인쇄 서버 관리 화면에 접속하도록 열어 둔 곳**: 방화벽 포트 포워딩이나 리버스 프록시로 열어 뒀다면 가장 위험하다.
- **버전 24 이하를 쓰는 곳**: 수정판이 없어 26으로 올리는 작업부터 해야 한다.
- **연말 휴무로 관리 인력이 줄어든 조직**: 페이퍼컷은 이번 공격이 인력이 적은 시기를 노렸을 가능성이 높다고 봤다.

## 확인된 사실 — 페이퍼컷 공지 기준

<div class="article-stats">
<strong>공지 게시</strong> 2026년 12월 24일 오후 4시(호주 동부 AEDT) = 한국 시간 12월 24일 오후 2시<br/>
<strong>수정판 배포</strong> 12월 29일 오전 10시 AEDT = 12월 28일 23:00 UTC = <strong>한국 시간 12월 29일 오전 8시</strong><br/>
<strong>수정 버전</strong> NG/MF 26.0.8, 25.0.15<br/>
<strong>부족한 버전</strong> 26.0.7, 25.0.14(12월 10일 보안 공지의 수정판)도 이번 문제를 다 고치지 못함<br/>
<strong>수정판 없음</strong> 버전 24 이하(백포트가 기술적으로 불가능하다고 밝힘)<br/>
<strong>영향 없음</strong> PaperCut Hive, PaperCut Pocket, Mobility Print, Print Deploy
</div>

페이퍼컷은 공지에서 "보안 정보 그룹과 앤트로픽 보안 연구소"로부터 비공개 브리핑을 받았다고 밝혔다. 공지에 따르면 앤트로픽 연구진이 문제 활동을 인지해 조사했고, 클로드의 도움을 받아 가능한 공격 경로를 찾아 재현한 뒤 조정된 취약점 공개 절차로 알렸다. 즉 클로드는 공격을 <strong>찾아낸 쪽</strong>에서 쓰였다고 공지에 적혀 있다. 공격자가 어떤 AI 도구를 썼는지는 밝히지 않았다.

공지는 또 자동화된 봇이 수정판이 나온 뒤 <strong>24~48시간 안에</strong> 패치를 역분석해 공격에 쓰고 있다고 경고했다. 수정판이 나온 뒤에도 업데이트를 미루면 위험이 커진다는 뜻이다.

### 지금 하라고 한 조치

1. 서버가 인터넷에서 닿는지 확인한다. 방화벽 규칙, 포트 포워딩, 리버스 프록시를 모두 본다.
2. 수정판을 적용할 때까지 인터넷에서 들어오는 접속을 막는다. 원격 접속이 필요한 직원은 VPN을 쓴다. 포트 번호를 바꾸거나 주소를 숨기는 것으로는 충분하지 않다고 했다.
3. 침해 흔적을 점검한다.
4. EDR, SIEM, IDS/IPS가 최신 상태이고 실제로 감시되는지 확인한다.
5. 업그레이드할 점검 시간을 미리 잡는다.

내부망에서만 접속되는 서버도 위험이 낮을 뿐 없지는 않다고 했다. 학생, 손님, 관리되지 않는 기기가 같은 네트워크에 있다면 우선순위를 높이라고 했다.

### 점검할 침해 흔적

- 모르는 관리자·사용자 계정, 또는 만들어졌다가 삭제된 계정
- 예상하지 못한 관리자 권한 변경, 스캔 작업, 사이트 서버, 설정 변경
- <code>[설치 경로]/server/lib-ext/</code> 안의 모르는 플러그인 파일
- 없어졌거나 잘렸거나 수정된 server.log
- 설명되지 않는 서비스 재시작
- 애플리케이션 서버에서 낯선 주소로 나가는 연결

## 보도로 확인된 맥락

<a href="https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/" target="_blank" rel="noopener">블리핑컴퓨터</a>와 <a href="https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html" target="_blank" rel="noopener">더해커뉴스</a>는 같은 날 공지 내용을 전했다. 두 매체 모두 이번 공격에 대한 CVE 번호와 피해 서버 수는 공개되지 않았다고 썼다. 더해커뉴스는 지난 8~9월 그레이노이즈가 보고한 별개 캠페인(최소 440개 서버, 48개국)과 이번 공격이 연결됐는지는 불분명하다고 전했다.

## 한국 이용자 조건

- **시간대**: 수정판은 한국 시간 <strong>12월 29일(화) 오전 8시</strong>에 나온다. 출근 직후 바로 적용할 수 있도록 28일까지 백업과 점검 계획을 끝내 두는 편이 낫다.
- **국내 기관 경보**: 이 글을 쓰는 시점에 한국인터넷진흥원(KISA) 보호나라에서 이번 건 관련 공지를 찾지 못했다. 국내 경보 여부는 <strong>미확인</strong>이다.
- **국내 피해·사용 규모**: 국내에서 페이퍼컷을 쓰는 기관 수나 피해 사례는 공개 자료에 없어 <strong>미확인</strong>이다.
- **한국어 지원·국내 협력사 대응**: 국내 리셀러나 유지보수 업체의 별도 안내는 확인하지 못했다. 유지보수 계약이 있다면 해당 업체에 직접 문의해야 한다.

## 미확인·전망 (사실과 구분)

- 취약점의 CVE 번호와 기술 세부: 페이퍼컷은 수정판과 함께 보안 공지로 공개하겠다고 했다
- 실제로 뚫린 서버 수와 공격 시작 시점: 공개되지 않았다
- 공격자가 쓴 AI 도구의 종류: 공지에 없다
- 8~9월 캠페인과의 관계: 페이퍼컷은 같은 집단인지 모른다고 했다
- 배포 일정 변경 가능성: 현재 공지 기준이며 바뀌면 공지가 갱신될 것이다

<div class="article-callout tip">
<strong>지금 할 수 있는 선택</strong><br/>
1. <strong>오늘 노출 여부부터</strong>: 외부망에서 서버 관리 포트(기본 9191·9192)에 접속되는지 확인하고, 되면 방화벽에서 막는다. 기본 포트가 아닐 수 있으니 실제 설정을 본다.<br/>
2. <strong>침해 흔적 점검</strong>: 위 목록대로 관리자 계정, lib-ext 폴더, server.log를 확인한다. 이상이 있으면 서버를 격리하고 보안 업체나 KISA(국번 없이 118)에 신고를 검토한다.<br/>
3. <strong>버전 확인</strong>: 26.x·25.x는 29일 수정판을 바로 적용할 준비를 한다. 24 이하라면 지금 26으로 올리는 계획을 세운다.<br/>
4. <strong>백업과 점검 시간 확보</strong>: 수정판이 나온 뒤 24~48시간 안에 공격 코드가 나올 수 있다는 경고를 감안해 29일 오전 중 적용을 목표로 잡는다.<br/>
5. <strong>영향 없는 제품은 구분</strong>: Hive, Pocket, Mobility Print, Print Deploy만 쓴다면 이번 공지 대상이 아니다.
</div>

## 한계

이 글은 12월 26일에 확인한 페이퍼컷 공지와 보도를 따른다. 서버를 직접 점검하거나 공격을 재현하지 않았다. 관리 포트 9191·9192는 페이퍼컷의 일반적인 기본값이며 이번 공지에 적힌 내용은 아니다. 공지는 수정판 공개 전까지 갱신될 수 있으므로 적용 전에 원문을 다시 확인해야 한다.

<p><em>최종 확인일 2026-12-26.</em></p>

<div class="article-callout info">
<strong>출처 (공식·1차 자료 / 보도·해설 구분)</strong><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/" target="_blank" rel="noopener">PaperCut — Advance notice: NG/MF security update scheduled for Tuesday, 29 December 2026 (2026-12-24)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.papercut.com/kb/Main/security-bulletin-dec-2026/" target="_blank" rel="noopener">PaperCut — NG/MF Security Bulletin (2026-12-10)</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/" target="_blank" rel="noopener">BleepingComputer — PaperCut NG, MF servers targeted in AI-assisted zero-day attacks</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html" target="_blank" rel="noopener">The Hacker News — PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://thenextweb.com/news/papercut-print-servers-ai-attacks-anthropic-patch" target="_blank" rel="noopener">TNW — PaperCut says AI-built attacks are hitting print servers, with no fix yet</a>
</div>

<div class="article-keypoints">
<ul>
<li>페이퍼컷이 NG/MF 서버를 노린 AI 생성 다단계 공격이 진행 중이라고 12월 24일 공지했다</li>
<li>수정판 26.0.8·25.0.15는 한국 시간 12월 29일 오전 8시 배포, 26.0.7·25.0.14로는 부족하다</li>
<li>그전까지 인터넷 접속 차단, 침해 흔적 점검, 감시 도구 확인이 권고 조치다</li>
<li>버전 24 이하는 수정판이 없어 26으로 먼저 올려야 한다</li>
<li>CVE 번호, 피해 규모, 국내 경보 여부는 아직 미확인이다</li>
</ul>
</div>
