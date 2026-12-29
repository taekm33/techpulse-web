---
title: "OpenSSH 10.7 출시: ssh-keygen 기본 키가 Ed25519에서 ECDSA P-384로, 업그레이드 전 점검할 것"
summary: "OpenSSH 10.7이 12월 28일 나왔다. ssh-keygen을 옵션 없이 실행하면 이제 Ed25519 대신 ECDSA P-384 키가 만들어지고, 다음 릴리스부터는 오래된 키 교환 방식이 기본으로 꺼진다. 2.5개월 동안 2025년 한 해보다 많은 수정이 들어갔고, 개발팀은 커뮤니티 신고와 앤트로픽의 오픈소스 스캐너를 그 이유로 들었다. 자동화 스크립트, 다중화 소켓, ProxyJump 설정에서 깨질 수 있는 부분과 점검 순서를 공개 자료 분석으로 정리했다."
category: "it-news"
date: "2026-12-29"
readingTime: 7
tags: ["OpenSSH", "SSH", "ssh-keygen", "보안 업데이트", "양자내성암호", "서버 관리"]
---

<div class="article-tldr">
<strong>OpenSSH 10.7</strong>이 <strong>2026년 12월 28일</strong> 나왔다(<a href="https://www.openssh.org/releasenotes.html" target="_blank" rel="noopener">릴리스 노트</a>). 가장 눈에 띄는 변화는 <code>ssh-keygen</code>을 키 종류 없이 실행했을 때 만들어지는 키가 <strong>Ed25519에서 ECDSA P-384로</strong> 바뀐 것이다. 이미 쓰는 키는 그대로 동작하지만, 새 키를 만드는 스크립트는 파일 이름과 키 종류가 달라진다. 개발팀은 다음 릴리스부터 유한체 디피-헬만(클라이언트)과 384비트 미만 타원곡선 키 교환(서버)을 기본으로 끄겠다고 예고했다.
</div>

이 글은 OpenSSH 공식 릴리스 노트와 매뉴얼, 보안 매체 보도를 바탕으로 한 공개 자료 분석이다. 새 버전을 직접 설치하거나 실행해 보지 않았다.

## 누구에게 중요한가

- **서버를 직접 관리하는 개발자·운영자**: 리눅스 서버, 클라우드 VM, NAS에서 sshd를 쓰는 곳이다. 배포판 패키지로 10.7이 들어오는 시점부터 영향을 받는다.
- **키를 자동으로 만드는 곳**: CI 러너, 서버 초기화 스크립트, 사내 키 등록 절차가 <code>ssh-keygen</code>의 기본값이나 <code>id_ed25519</code> 파일 이름을 전제로 짜여 있다면 고쳐야 한다.
- **ControlMaster 다중화나 ProxyJump(점프 서버)를 쓰는 곳**: 소켓 이름 계산과 입력 검사가 바뀌었다.
- **오래된 장비에 접속하는 곳**: 다음 릴리스에서 기본으로 꺼질 키 교환 방식만 지원하는 스위치, 공유기, 임베디드 장비가 있다면 미리 확인해야 한다.

## 확인된 사실 — 무엇이 바뀌었나

<div class="article-stats">
<strong>출시</strong> 2026년 12월 28일. 공지 메일 발송 07:25(미국 중부 CST) = 13:25 UTC = 한국 시간 12월 28일 오후 10시 25분<br/>
<strong>새 기본 키</strong> ssh-keygen 기본 키 종류 Ed25519 → ECDSA(NIST P-384)<br/>
<strong>수정 규모</strong> 10.6 이후 약 2.5개월 동안 2025년 한 해보다 많은 변경이 들어감<br/>
<strong>주요 보안 수정</strong> 3건(나머지는 영향이 제한적이라고 개발팀이 밝힘)<br/>
<strong>버전 표기</strong> 포터블판은 실수로 "10.7p2"로 표시됨, 10.7p1과 같은 파일
</div>

개발팀은 이번 버전에 "전례 없는 수"의 버그 수정이 들어갔다고 썼다. 많은 신고가 AI 모델의 발견이거나 AI의 도움으로 만들어졌고, 커뮤니티와 <strong>앤트로픽의 오픈소스 스캐너</strong>가 큰 몫을 했다고 밝혔다. AI 도구가 찾은 버그를 다른 연구자가 따로 발견한 사례도 여러 번 있었다며, 신고하지 않는 공격자도 같은 버그를 찾을 수 있다고 보고 당분간 릴리스를 더 자주 내겠다고 했다. 같은 흐름은 <a href="/2026-12-26-papercut-ng-mf-ai-assisted-zero-day-attacks/">페이퍼컷 인쇄 서버 취약점 사례</a>에서도 나타났다.

### 키 생성 명령은 어떻게 달라지나

| 명령 | 10.6까지 | 10.7부터 | 기본 파일 이름 |
|---|---|---|---|
| <code>ssh-keygen</code> (종류 지정 없음) | Ed25519 | ECDSA P-384 | <code>~/.ssh/id_ecdsa</code> |
| <code>ssh-keygen -t ed25519</code> | Ed25519 | Ed25519(변화 없음) | <code>~/.ssh/id_ed25519</code> |
| <code>ssh-keygen -t ecdsa</code> (-b 없음) | 256비트 | 384비트(보도 기준) | <code>~/.ssh/id_ecdsa</code> |
| <code>ssh-keygen -t ecdsa -b 384</code> | 384비트 | 384비트 | <code>~/.ssh/id_ecdsa</code> |

파일 이름은 <a href="https://man.openbsd.org/ssh-keygen" target="_blank" rel="noopener">ssh-keygen 매뉴얼</a>의 기본 경로다. <code>-t ecdsa</code>만 쓸 때의 384비트 변화는 릴리스 노트가 아니라 <a href="https://cyberpress.org/openssh-replaces-ed25519/" target="_blank" rel="noopener">사이버프레스</a>가 개발 브랜치 코드(12월 3일 변경)를 보고 전한 내용이다. 같은 보도는 기존 Ed25519 키를 바꾸거나 지원을 없애는 변경은 아니라고 썼다.

### 왜 바꿨나

릴리스 노트는 이번 버전이 고전 암호, 특히 유한체 암호와 256비트 소수체 타원곡선 암호에 대한 "커지는 불확실성"에 대한 첫 대응이라고 설명한다. 목표는 양자내성 암호로 빨리 옮기고, 당장 어렵다면 안전 여유가 더 큰 고전 알고리즘을 쓰게 하는 것이다. 그래서 서명은 양자내성 혼합 방식(<code>ssh-mldsa44-ed25519</code>, <code>ssh-mldsa87-p384</code>)을 먼저 고르고, 양자내성이 아닌 키 교환에서는 <code>ecdh-sha2-nistp384</code>와 <code>nistp521</code>을 <code>curve25519-sha256</code>보다 앞에 두도록 기본 순서를 바꿨다.

사이버프레스는 이 변경이 Ed25519가 뚫렸다는 뜻도, P-384가 양자 컴퓨터에 견딘다는 뜻도 아니라고 짚었다. 둘 다 고전 서명 방식이다. 로그인 키를 바꿔도 접속 때 협상되는 키 교환 방식은 바뀌지 않는다고도 덧붙였다.

### 주요 보안 수정 3건

1. **클라이언트 메모리 해제 후 사용(use-after-free)**: 기본값이 아닌 <code>-O proxy</code> 다중화 모드로, 신뢰하지만 악의적인 서버에 접속할 때 원격으로 악용될 수 있었다.
2. **커버로스 티켓 바꿔치기**: 서버와 KDC 사이에 끼어든 공격자가, 그 서버의 정상 로그인 자격도 갖고 있어야 가능한 공격이다.
3. **LDNS 설정 실수로 인한 호스트 위장**: DNSSEC용 LDNS 라이브러리를 잘못 조합하면 악의적인 DNS 응답으로 호스트 키 확인을 속일 수 있었다. LDNS 연동은 실험 기능으로 내려갔다.

개발팀은 이 3건을 빼면 나머지 보안 버그는 영향이 제한적이거나 실제로 닿기 어렵거나 매우 드문 설정에서만 생긴다고 밝혔다.

## 업그레이드하면 깨질 수 있는 것

| 바뀐 점 | 영향받는 경우 | 할 일 |
|---|---|---|
| ssh-keygen 기본 키 변경 | 키 종류 없이 키를 만드는 스크립트 | <code>-t ed25519</code> 또는 <code>-t ecdsa -b 384</code>를 명시 |
| %C·%j 토큰 계산 변경 | ControlPath에 %C를 쓰는 다중화 설정 | 이전 버전이 만든 소켓은 맞지 않으므로 마스터 연결을 다시 연다 |
| 명령줄 호스트·사용자 이름에 <code>* ? [ ]</code> 금지 | 와일드카드가 섞인 이름을 인자로 넘기는 스크립트 | 설정 파일에서는 계속 허용되므로 설정 파일로 옮긴다 |
| 여러 단계 ProxyJump에 셸 메타문자 금지 | 복잡한 점프 서버 문자열 | 문자열을 점검한다 |
| KnownHostsCommand 실패가 치명 오류로 | 이 옵션을 쓰는 곳 | 명령이 항상 실행되는지 확인 |
| 전달된 에이전트에서 FIDO 키 추가·PKCS#11 제거 금지 | 원격에서 보안 키를 에이전트에 넣는 경우 | 필요하면 <code>-O allow-remote-fido</code>, <code>-O allow-remote-pkcs11</code> |
| 리눅스 sftp-server의 procfs 접근 차단 | /proc를 sftp로 읽는 경우 | 필요하면 <code>-O allow-procfs</code> |

이 밖에 ssh-agent에 올릴 수 있는 키는 2,048개로, authorized_keys 한 줄은 256KiB로 제한됐다.

## 다음 릴리스에 대비할 것

개발팀은 다음 릴리스에서 클라이언트의 유한체 디피-헬만(<code>diffie-hellman-*</code>)과 서버의 384비트 미만 소수체 타원곡선 디피-헬만을 기본으로 끄겠다고 예고했다. 압축 기능도 서버 기본값부터 끄는 방식으로 없애기 시작한다. <code>scp -R</code>은 이미 경고를 띄우고 있으며 앞으로 무시된다.

점검 순서는 이렇게 잡을 수 있다.

1. <strong>버전 확인</strong>: <code>ssh -V</code>로 클라이언트 버전을 본다. 서버는 배포판 패키지 버전을 확인한다.
2. <strong>키 생성 명령 고정</strong>: 저장소와 CI에서 <code>ssh-keygen</code> 호출을 찾아 <code>-t</code>를 붙인다.
3. <strong>오래된 장비 목록 만들기</strong>: 접속 대상이 어떤 키 교환을 쓰는지 본다. 사이버프레스는 <code>ssh -v</code> 출력의 <code>kex: algorithm</code> 줄로 확인하라고 안내했다. 10.7의 <code>ssh-keyscan -O json</code>은 서버의 배너, 키 교환 제안, 협상된 알고리즘을 JSON으로 출력한다.
4. <strong>서버 정책 확인</strong>: 새로 만든 ECDSA 키가 접속 대상의 <code>PubkeyAcceptedAlgorithms</code>에서 허용되는지 미리 시험한다.

## 한국 이용자 조건

- **언제 들어오나**: 국내에서 많이 쓰는 우분투, 레드햇 계열, 윈도 기본 OpenSSH, macOS가 10.7을 언제 반영할지는 각 배포사가 정한다. 이 글을 쓴 시점에 확인하지 못해 <strong>미확인</strong>이다. 배포판은 새 버전 대신 보안 수정만 옮겨 오는 경우도 있다.
- **국내 기관 경보**: 한국인터넷진흥원(KISA)의 이번 버전 관련 공지는 확인하지 못했다(<strong>미확인</strong>).
- **사내 망 장비**: 망분리 환경의 오래된 네트워크 장비는 교체 주기가 길다. 다음 릴리스의 기본값 변경이 이런 장비 접속을 막을 수 있으므로 지금 목록을 만들어 두는 편이 낫다.

## 미확인·전망 (사실과 구분)

- 다음 릴리스의 출시 시점: 릴리스 노트에 날짜가 없다
- 주요 배포판과 OS의 10.7 반영 시점: 확인하지 못했다
- 주요 보안 수정 3건의 CVE 번호: 릴리스 노트에는 "ANT-2026-"으로 시작하는 식별 번호만 있고 CVE 번호는 찾지 못했다
- 기본 키 변경의 계기: 사이버프레스는 미국 국가안보국(NSA)의 양자내성 전환 권고 뒤에 나온 변경이라고 전했지만, 시점만으로 이유를 알 수는 없다고 덧붙였다

<div class="article-callout tip">
<strong>지금 할 수 있는 선택</strong><br/>
1. <strong>새 키를 만든다면 종류를 직접 고른다</strong>: 기존 Ed25519 환경과 맞추려면 <code>ssh-keygen -t ed25519</code>, 정책상 P-384가 필요하면 <code>ssh-keygen -t ecdsa -b 384</code>.<br/>
2. <strong>기존 키는 급히 바꿀 필요가 없다</strong>: 이번 변경은 새 키 생성 기본값이며 Ed25519 지원은 그대로다.<br/>
3. <strong>다중화·점프 서버 설정 점검</strong>: 업그레이드 뒤 ControlMaster 연결이 이어지지 않으면 마스터를 다시 연다.<br/>
4. <strong>오래된 장비 목록 작성</strong>: 다음 릴리스에서 꺼질 키 교환 방식만 지원하는 장비를 미리 찾는다.
</div>

## 한계

이 글은 12월 29일에 확인한 OpenSSH 릴리스 노트, 공지 메일, ssh-keygen 매뉴얼과 12월 7일 사이버프레스 보도를 따른다. 새 버전을 직접 설치하거나 실행하지 않았다. 릴리스 노트의 수정 항목은 수십 개라 이 글에는 운영에 영향이 큰 것만 골랐다. 전체 목록은 원문을 봐야 한다.

<p><em>최종 확인일 2026-12-29.</em></p>

<div class="article-callout info">
<strong>출처 (공식·1차 자료 / 보도·해설 구분)</strong><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.openssh.org/releasenotes.html" target="_blank" rel="noopener">OpenSSH — Release Notes: OpenSSH 10.7 / 10.7p1 (2026-12-28)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://www.openwall.com/lists/oss-security/2026/12/28/5" target="_blank" rel="noopener">oss-security — Announce: OpenSSH 10.7 released (Damien Miller, 2026-12-28)</a><br/>
· <span class="src-role">[공식·1차]</span> <a href="https://man.openbsd.org/ssh-keygen" target="_blank" rel="noopener">OpenBSD manual — ssh-keygen(1)</a><br/>
· <span class="src-role">[보도·해설]</span> <a href="https://cyberpress.org/openssh-replaces-ed25519/" target="_blank" rel="noopener">Cyber Press — OpenSSH Replaces Ed25519 With ECDSA P-384 as Default SSH Key (2026-12-07)</a>
</div>

<div class="article-keypoints">
<ul>
<li>OpenSSH 10.7이 12월 28일 나왔고 ssh-keygen 기본 키가 ECDSA P-384로 바뀌었다</li>
<li>기존 Ed25519 키는 그대로 쓰지만 키를 만드는 스크립트에는 -t를 명시하는 편이 안전하다</li>
<li>ControlPath %C 계산, 명령줄 와일드카드, ProxyJump 검사 등 호환성 변화가 있다</li>
<li>다음 릴리스에서 유한체 DH(클라이언트)와 384비트 미만 ECDH(서버)가 기본으로 꺼진다</li>
<li>배포판·OS 반영 시점과 국내 경보는 미확인이다</li>
</ul>
</div>
