---
title: "페이퍼컷 NG/MF 수정판 26.0.8·25.0.15 배포 — 공격에 엮인 취약점 CVE 7건 공개, 지금 업그레이드할 것"
summary: "페이퍼컷(PaperCut)이 12월 29일 오전 8시(한국 시간) NG/MF 수정판 26.0.8과 25.0.15를 내고 보안 공지에 CVE 7건을 공개했다. 인터넷에 노출된 서버를 노린 공격은 최대 4개 취약점을 엮어 원격 코드 실행까지 갔다. 버전 24 이하는 수정판이 없어 26.0.8로 옮겨야 한다. 버전별 설치 대상, 업그레이드 전 확인할 점, 새로 추가된 침해 흔적을 공개 자료 분석으로 정리했다."
category: "it-news"
date: "2026-12-26"
readingTime: 7
tags: ["페이퍼컷", "PaperCut", "제로데이", "보안 패치", "AI 보안", "인쇄 서버"]
---

<div class="article-tldr">
<strong>업데이트 2026-12-29</strong>: 페이퍼컷이 <strong>12월 29일 오전 8시(한국 시간)</strong>에 NG/MF <strong>26.0.8</strong>과 <strong>25.0.15</strong>를 배포하고 <a href="https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/" target="_blank" rel="noopener">12월 29일 보안 공지</a>를 냈다. 공지 표에는 CVE 7건이 있고, 가장 높은 두 건은 CVSS 4.0 기준 9.2(치명)다. 인터넷에 노출된 서버를 노린 공격은 취약점을 최대 4개까지 엮어 원격 코드 실행에 이르렀다. 26.0.7·25.0.14를 이미 적용했어도 다시 올려야 하며, 24 이하는 26.0.8로 옮기는 것 말고는 방법이 없다.<br/><br/><strong>업데이트 2026-12-31</strong>: 페이퍼컷은 12월 30일 오후 5시 10분(AEDT, 한국 시간 오후 3시 10분)에 공지를 갱신해 <strong>새 침해 흔적(모르는 장치 등록)</strong>을 추가하고, 이미 점검한 서버도 이 항목을 다시 보라고 했다. 같은 시각 기준으로 수정판 공개 뒤 미패치 서버를 노린 후속 공격 물결은 확인되지 않았고, 추가 릴리스 일정도 없다. 다만 페이퍼컷은 추가 보안 업데이트가 나올 가능성이 높다고 밝혔다.
</div>

이 글은 페이퍼컷 공지와 보안 매체 보도를 바탕으로 한 공개 자료 분석이다. 취약점을 재현하거나 서버를 점검하지 않았다. 12월 26일에 쓴 사전 공지 기사를 수정판 배포에 맞춰 고쳤다.

## 누구에게 중요한가

- **페이퍼컷 NG 또는 MF를 운영하는 IT 관리자**: 윈도·리눅스·macOS의 모든 NG/MF 버전이 대상이다. 학교, 기업, 공공기관의 복합기 출력·과금 서버가 여기에 든다.
- **외부에서 관리 화면에 접속하도록 열어 둔 곳**: 페이퍼컷이 확인한 공격은 인터넷에서 닿는 서버를 노렸다.
- **12월 10일 수정판(26.0.7·25.0.14)을 막 적용한 곳**: 이번에 다시 업그레이드해야 한다.
- **버전 24 이하를 쓰는 곳**: 수정판이 없어 26.0.8로 옮겨야 한다.
- **릴리스 스테이션을 별도 PC에서 돌리는 곳**: 업그레이드 뒤 연결이 끊길 수 있다(아래 참고).

## 확인된 사실 — 12월 29일 보안 공지 기준

<div class="article-stats">
<strong>배포</strong> 2026년 12월 29일 오전 10시(호주 동부 AEDT) = 12월 28일 23:00 UTC = <strong>한국 시간 12월 29일 오전 8시</strong><br/>
<strong>수정 버전</strong> NG/MF 26.0.8, 25.0.15<br/>
<strong>공격 방식</strong> 취약점을 최대 4개 엮은 다단계 공격으로 애플리케이션 서버에서 원격 코드 실행<br/>
<strong>공개된 CVE</strong> 7건(공지 표 기준), 최고 CVSS 4.0 점수 9.2<br/>
<strong>수정판 없음</strong> 버전 24 이하<br/>
<strong>영향 없음</strong> PaperCut Hive, PaperCut Pocket, Mobility Print, Print Deploy
</div>

페이퍼컷은 이번 수정이 인터넷에 노출된 소수 서버에 대한 공격 분석, 앤트로픽 위협 대응팀(Anthropic Threats team)의 도움으로 찾은 취약점, 어택델타(Attack Delta)의 분석에서 나왔다고 밝혔다. 공지에 따르면 7건 중 2건(CVE-2026-160620, CVE-2026-160617)의 발견자는 "앤트로픽 위협 대응팀, 클로드 지원"으로 적혀 있다. 클로드는 취약점을 <strong>찾아낸 쪽</strong>에서 쓰였다. 또 페이퍼컷은 목록의 모든 취약점이 실제 공격에 쓰였는지는 확인하지 못했다고 했다.

### 버전별로 무엇을 설치하나

| 지금 버전 | 설치할 버전 | 메모 |
|---|---|---|
| 26.x (26.0.7 이하) | 26.0.8 | 12월 10일 공지를 따라 26.0.7을 깔았어도 필요 |
| 25.x (25.0.14 이하) | 25.0.15 또는 26.0.8 | 리눅스·macOS 서버는 26.0.8 권장 |
| 24.x 이하 | 26.0.8 | 24 이하용 수정판 없음, 업그레이드 요건 먼저 확인 |

25.0.15에는 이번 취약점 수정이 모두 들어 있지만, 12월 10일 공지의 리눅스·macOS 프린트 프로바이더 수정은 빠져 있다. 그래서 리눅스나 macOS라면 26.0.8 이상을 설치하라고 페이퍼컷은 권했다.

### 공개된 취약점 7건

| CVE | 내용(공지 요약) | CVSS 4.0 |
|---|---|---|
| CVE-2026-160619 | MF 장치 연동의 자바 역직렬화로 원격 코드 실행 | 9.2 치명 |
| CVE-2026-160620 | 사용자 이름의 유니코드 정규화를 이용한 관리자 권한 상승 | 9.2 치명 |
| CVE-2026-160621 | 22.1.1 이전에서 올라온 서버의 카드 번호 변환 스크립트 제한 미흡 | 7.5 높음 |
| CVE-2026-160616 | 외부 API 권한 검사 누락으로 일반 사용자가 설정 변경 | 7.1 높음 |
| CVE-2026-160617 | 외부 API로 민감한 설정값 노출 | 7.1 높음 |
| CVE-2026-150054 | 릴리스 스테이션의 예측 가능한 토큰 생성 | 6.3 보통 |
| CVE-2026-160618 | 스캔 저장 폴더 검증 미흡으로 임의 폴더에 파일 쓰기 | 5.9 보통 |

점수는 페이퍼컷이 매긴 값이다. 공지는 일부 취약점 스캐너가 이보다 먼저 임시 점수를 냈다고 밝혔다. 페이퍼컷의 <a href="https://www.papercut.com/kb/Main/security-vulnerability-log/" target="_blank" rel="noopener">보안 취약점 기록</a> 페이지에는 12월 29일 항목으로 6개 번호만 있고 CVE-2026-160621이 빠져 있다. 공지 본문 표를 기준으로 7건으로 적었다. CVE-2026-160621은 공지에서 "수정(Update to)"이 아니라 "완화(Mitigated in)"로 표시돼 있다.

## 업그레이드 전에 확인할 것

1. **백업과 침해 여부부터**: 최신 백업이 있는지 확인한다. 침해가 의심되면 서버를 바꾸기 전에 사고 대응 절차부터 밟는다.
2. **업그레이드 체크리스트 확인**: 이번 보안 변경 일부는 기능 동작을 바꾼다. 특히 <strong>별도 PC에서 도는 릴리스 스테이션</strong>은 12월 10일 공지의 릴리스 스테이션 강화 단계를 마치지 않았다면 업그레이드 뒤 연결되지 않는다.
3. **함께 올리기**: 애플리케이션 서버와 모든 사이트 서버를 같이 올리고, 보조 프린트 서버도 업데이트한다. 모든 설치는 같은 릴리스 계열로 맞춘다.
4. **버전 확인**: 관리 화면 About 페이지에서 새 버전 번호를 확인한다. 설치 파일을 받거나 About > Version info > Check for updates를 쓰면 된다.
5. **인터넷 재연결은 마지막에**: 업그레이드, 버전 확인, 침해 흔적 점검을 마친 뒤에만 다시 연다. 페이퍼컷은 서버를 인터넷에 두지 않기를 권한다.

### 바로 올릴 수 없다면

- 리버스 프록시를 포함해 인터넷에서 들어오는 접속을 계속 막는다.
- 내부 접속도 신뢰할 수 있는 사용자와 기기로 줄인다. 관리 화면의 Options > Advanced > Security와 Options > General > Hold/Release Queues > Allowed release station IP addresses에서 IP 제한을 점검한다.
- 엔드포인트·네트워크 보안 도구를 최신으로 두고, 경보를 누군가 실제로 지켜보게 한다.

## 점검할 침해 흔적 (12월 29일 공지에서 추가된 항목 포함)

이미 업그레이드한 서버도 모두 점검하라고 했다. 업데이트를 설치한다고 이미 일어난 침해가 사라지지는 않는다.

- 모르는 계정, 관리자 이름을 흉내 낸 계정, 만들었다가 금방 지운 계정, 예상하지 못한 관리자 권한 변경
- 팀이 추가하지 않은 스캔 작업, 사이트 서버, 설정 변경
- <code>[설치 경로]/server/lib-ext/</code> 안의 모르는 플러그인(대부분의 설치에서 이 폴더에는 *.jar 파일이 없다), 없어졌거나 잘렸거나 바뀐 server.log
- 설명되지 않는 서비스 재시작, 애플리케이션 서버 관련 보안 경보
- <strong>12월 30일 추가</strong>: 추가한 적 없는 장치. 공지가 든 예는 <code>device\devxtfuzd</code>처럼 무작위로 보이는 이름에 “Development/Beta Generic Device”로 표시되는 장치다. 장치 한도를 넘었다는 메시지가 뜰 수도 있는데, 페이퍼컷은 이것을 아직 검증 중인 초기 징후라고 적었다
- <strong>새로 추가</strong>: 애플리케이션 서버에서 <code>89.124.117.240</code> 등 낯선 주소로 나가는 연결
- <strong>새로 추가</strong>: 로그 속 <code>created a new scan action: "Scan to Archive"</code>, <code>server "pcsite" (pcsite.local)</code>, <code>New internal user account created via card self-registration</code> 메시지

침해가 의심되면 현재 백업을 확보하고, 애플리케이션 서버를 완전히 지우고 다시 구축한 뒤, 의심 행동이 나타나기 전의 깨끗한 백업으로 복원하라고 페이퍼컷은 권했다.

IP 주소에 대해서는 12월 30일 갱신에서 주의점을 더했다. 애플리케이션 서버가 낯선 인터넷 주소로 먼저 연결할 일은 드물므로 설명할 수 없는 연결은 조사하되, 위 주소가 없다고 안전한 것은 아니라고 했다. 주소보다 예상하지 못한 계정·설정·파일·로그 같은 행동 흔적에 더 무게를 두라는 것이다.

## 보도로 확인된 맥락

<a href="https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/" target="_blank" rel="noopener">블리핑컴퓨터</a>와 <a href="https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html" target="_blank" rel="noopener">더해커뉴스</a>는 12월 24일 사전 공지 내용을 전했다. 더해커뉴스는 지난 8~9월 그레이노이즈가 보고한 별개 캠페인(최소 440개 서버, 48개국)과 이번 공격이 연결됐는지는 불분명하다고 썼다. 12월 29일 배포 이후의 독립 보도는 12월 31일 다시 찾아봤을 때도 확인하지 못했다.

페이퍼컷은 사전 공지 뒤 배포를 미룬 것이 아니라, 연말이라 고객이 준비할 시간을 주려고 시각을 미리 알렸다고 설명했다. 공격자가 공개된 수정판을 빠르게 분석해 공격 코드를 만들 수 있고, AI가 이 과정을 앞당기고 있다는 점을 이유로 들었다.

## 한국 이용자 조건

- **시간대**: 수정판은 한국 시간 12월 29일(화) 오전 8시에 나왔다. 사전 공지가 경고한 “배포 후 24~48시간” 구간(한국 시간 12월 30일 오전 8시~31일 오전 8시)은 이미 지났다. 아직 올리지 않았다면 미룰 이유가 없으니 바로 적용한다.
- **라이선스 만료·협력사 연락 불가**: 공지는 이런 경우 페이퍼컷 지원팀에 바로 연락하라고 했다. 국내 리셀러나 유지보수 업체의 별도 안내는 확인하지 못했다.
- **국내 기관 경보**: 12월 29일과 31일 검색에서 한국인터넷진흥원(KISA) 보호나라의 이번 건 공지는 찾지 못했다. 국내 경보 여부는 <strong>미확인</strong>이다.
- **국내 사용·피해 규모**: 공개 자료에 없어 <strong>미확인</strong>이다.
- **취약점 스캐너 경보**: 스캐너는 버전 번호로 판단하므로 경보가 떴다고 침해된 것은 아니라고 공지는 설명했다. 26.0.8 또는 25.0.15로 올리면 사라진다.

## 미확인·전망 (사실과 구분)

- 실제로 뚫린 서버 수: 페이퍼컷은 "소수의 공격"이라고만 밝혔다
- 공격자가 쓴 AI 도구의 종류: 공지에 없다
- 8~9월 캠페인과의 관계: 공지에 없다
- 미국 CISA의 악용 취약점 목록(KEV) 등재 여부: 확인하지 못했다
- 추가 공격 물결: 12월 30일 오후 5시 10분(AEDT) 기준 확인되지 않았다. 페이퍼컷은 “이것으로 끝났다고 보지 않는다”고 했다
- 추가 보안 업데이트: 예정된 릴리스는 없지만 페이퍼컷은 나올 가능성이 높다고 했다. 공지 상단의 상태 줄과 Updates 항목에 변경 사항이 적힌다

<div class="article-callout tip">
<strong>지금 할 수 있는 선택</strong><br/>
1. <strong>버전 확인 후 바로 업그레이드</strong>: 26.x는 26.0.8, 25.x는 25.0.15(리눅스·macOS는 26.0.8), 24 이하는 26.0.8.<br/>
2. <strong>릴리스 스테이션 먼저 점검</strong>: 별도 PC에서 돌린다면 12월 10일 공지의 강화 단계를 마쳤는지 확인한다.<br/>
3. <strong>사이트 서버·보조 프린트 서버까지</strong>: 애플리케이션 서버만 올리고 끝내지 않는다.<br/>
4. <strong>침해 흔적 다시 점검</strong>: 89.124.117.240 연결, 새 로그 메시지, 12월 30일 추가된 모르는 장치 항목까지 위 목록을 본다. 이상이 있으면 서버를 격리하고 보안 업체나 KISA(국번 없이 118)에 신고를 검토한다.<br/>
5. <strong>인터넷 노출 다시 판단</strong>: 꼭 외부에 열어야 한다면 페이퍼컷의 애플리케이션 서버 보안 강화 지침과 웹 방화벽·신원 기반 프록시를 검토한다.
</div>

## 한계

이 글은 12월 29일에 확인한 페이퍼컷 보안 공지·사전 공지·취약점 기록 페이지, 12월 31일에 다시 연 보안 공지(12월 30일 갱신분)와 12월 24~26일 보도를 따른다. 서버를 직접 점검하거나 공격을 재현하지 않았다. 취약점 설명은 공지 표를 요약한 것이며 기술 세부는 원문을 봐야 한다. 공지는 이후 갱신될 수 있으므로 업그레이드 전에 원문을 다시 확인해야 한다.

<p><em>최종 확인일 2026-12-31 (처음 발행 2026-12-26, 업데이트 2026-12-29, 2026-12-31).</em></p>

<div class="article-callout info">
<strong>출처 (공식·1차 자료 / 보도·해설 구분)</strong><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/" target="_blank" rel="noopener">PaperCut — NG/MF Security Bulletin (29 Dec 2026)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/" target="_blank" rel="noopener">PaperCut — Advance notice: NG/MF security update scheduled for Tuesday, 29 December 2026 (2026-12-24)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.papercut.com/kb/Main/security-vulnerability-log/" target="_blank" rel="noopener">PaperCut — Security vulnerability log</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.papercut.com/kb/Main/security-bulletin-dec-2026/" target="_blank" rel="noopener">PaperCut — NG/MF Security Bulletin (2026-12-10)</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/" target="_blank" rel="noopener">BleepingComputer — PaperCut NG, MF servers targeted in AI-assisted zero-day attacks</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html" target="_blank" rel="noopener">The Hacker News — PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws</a>
</div>

<div class="article-keypoints">
<ul>
<li>페이퍼컷 NG/MF 26.0.8·25.0.15가 한국 시간 12월 29일 오전 8시에 나왔다</li>
<li>공지 표의 CVE는 7건, 최고 점수는 CVSS 4.0 기준 9.2다</li>
<li>26.0.7·25.0.14를 적용했어도 다시 올려야 하고, 24 이하는 26.0.8로 옮겨야 한다</li>
<li>별도 PC의 릴리스 스테이션은 12월 10일 강화 단계를 마치지 않으면 연결이 끊긴다</li>
<li>업그레이드한 서버도 89.124.117.240 연결과 12월 30일 추가된 모르는 장치 항목 등 새 침해 흔적을 점검해야 한다</li>
</ul>
</div>
