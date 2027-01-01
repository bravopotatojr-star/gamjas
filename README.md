<p align="center"><img src="img/gamjas-logo-800.webp" alt="Gamjas" width="420"></p>

# Gamjas — 인디 게임 스튜디오 · Independent game studio

Gamjas 스튜디오 사이트입니다. 게임은 제작 레이블 **Genius 숯** 이름으로 나옵니다.
사이트 안에서 모든 게임을 바로 플레이할 수 있습니다.

The Gamjas studio site. Our games ship under the production label **Genius 숯**.
Every game is playable right on the page.

**▶ https://bravopotatojr-star.github.io/gamjas/**

## 게임 / Games

| 게임 | 상태 | 기기 | 플레이 | 저장소 |
|---|---|---|---|---|
| 감자 패밀리 · POTATO FAMILY (Director: Big Potato) | 개발 중 / In development | PC · Mobile | [gamja-family](https://bravopotatojr-star.github.io/gamja-family/) | [gamja-family](https://github.com/bravopotatojr-star/gamja-family) |
| 재의 구원자 · ASHEN SAVIOR | 정식 출시 / Released | PC · Mobile | [game_v3](https://bravopotatojr-star.github.io/ashen-savior/game_v3/) | [ashen-savior](https://github.com/bravopotatojr-star/ashen-savior) |
| AMIGOS PARAÍSO | 정식 출시 / Released | PC · Mobile | [amigos-paraiso](https://bravopotatojr-star.github.io/amigos-paraiso/) | [amigos-paraiso](https://github.com/bravopotatojr-star/amigos-paraiso) |
| Project Demon Lord (가제) | 개발 중 / In development | PC · Mobile | [project-demon-lord](https://bravopotatojr-star.github.io/project-demon-lord/) | [project-demon-lord](https://github.com/bravopotatojr-star/project-demon-lord) |
| 밤낚시 · NIGHT FISHING (가제) | 개발 중 / In development | PC · Mobile · Gamepad | [night-fishing](https://bravopotatojr-star.github.io/night-fishing/) | [night-fishing](https://github.com/bravopotatojr-star/night-fishing) |
| WORD SURVIVOR (교육용 / Learning) | 개발 중 / In development | PC · Mobile | [word-survivor](https://bravopotatojr-star.github.io/word-survivor/) | [word-survivor](https://github.com/bravopotatojr-star/word-survivor) |
| PIRATE MATH (교육용 / Learning) | 개발 중 / In development | PC · Mobile · Gamepad | [pirate-math](https://bravopotatojr-star.github.io/pirate-math/) | [pirate-math](https://github.com/bravopotatojr-star/pirate-math) |
| 재의 구원자 V1 (2D) | 프로토타입 / Prototype (frozen) | PC · Mobile | [game_v1](https://bravopotatojr-star.github.io/ashen-savior/game_v1/) | ashen-savior |
| 재의 구원자 V2 (3D) | 프로토타입 / Prototype (frozen) | PC · Mobile | [game_v2](https://bravopotatojr-star.github.io/ashen-savior/game_v2/) | ashen-savior |

## 사이트 / About this site

- 정적 파일만 씁니다 (빌드 없음, 외부 CDN·웹폰트 없음). Static files only — no build step, no external CDNs or web fonts.
- 한국어 / English 전환 (오른쪽 위 KO / EN, 브라우저에 기억).
- 페이지 안 플레이어: 게임을 전체 화면 iframe으로 엽니다. 키보드·게임패드·터치가 게임으로 바로 들어가고, 닫으면 iframe을 지워 소리도 멈춥니다. 게임이 Esc·Tab을 쓰기 때문에 **나가기는 항상 보이는 ✕ 버튼**입니다. 「새 창에서 열기」·「전체 화면」 버튼도 있습니다. `#play-ashen`, `#play-amigos`, `#play-v1`, `#play-v2`로 바로 열 수 있습니다.
- 휴대폰에서는 정식 출시 두 게임 카드에 「📲 앱으로 설치」가 나옵니다. 게임 자기 페이지를 `?install=1`로 열어 그 게임 범위로 설치 창(안드로이드)이나 「공유 → 홈 화면에 추가」 안내(iOS)를 띄웁니다 (D-238).
- 휴대폰·좁은 화면에서는 플레이어 위 막대가 2초 뒤 위로 숨고, 게임이 `postMessage({gamjas:"pause"})`를 보내면 다시 나오며 `{gamjas:"resume"}`이면 숨습니다. 화면 맨 위를 쓸어내리거나 위쪽 작은 손잡이를 누르면 4초 동안 보입니다. PC에서는 늘 보입니다 (D-233 ④). Pages에서는 게임을 같은 출처 경로(`/ashen-savior/...`, `/amigos-paraiso/`)로 엽니다.
- 첫 화면 로고를 처음 누르면 Gamjas 스튜디오 인트로(게임들과 같은 공용 모듈 `intro/gamjas-intro.js`)가 세션당 한 번 나옵니다. 머리줄의 스피커 버튼으로 소리를 끌 수 있습니다(기억됨).
- 움직임 줄이기(prefers-reduced-motion) 설정을 따릅니다.

로컬에서 보기 / Run locally: 아무 정적 서버로 이 폴더를 여세요. e.g. `npx serve .`

## 파일 / Files

```
index.html          한 페이지 사이트
css/site.css        스타일 (먹 · 한지 · 불씨 주황)
js/site.js          언어 전환, 갤러리, 불씨 효과, 인트로 연결, 게임 플레이어
intro/              Gamjas 인트로 공용 모듈 (D-228, 원본 publish/intro/ 복사)
img/                스크린샷·로고 (WebP)
icons/              파비콘, 앱 아이콘, 소셜 카드
fonts/              붓글씨 글꼴 일부 (OFL, 이름 바꾼 subset) + OFL.txt
site.webmanifest
```

## 크레딧 / Credits

크레딧 전문은 사이트의 Credits 칸(재의 구원자 엔딩 크레딧과 같은 내용)에 있습니다.
Production **Genius 숯** · Director **Small Potato** · Support **Big Potato** · Development **Claude (Anthropic) · Claude Opus 5.5**.
AI models (all local, RTX 3070): FLUX.2 klein 4B · ACE-Step · Qwen3-TTS · MOSS-SoundEffect v2 · CLAP · Whisper large-v3-turbo.

글꼴 / Fonts: East Sea Dokdo · Kaushan Script · Nanum Brush Script — SIL Open Font License 1.1 (`fonts/OFL.txt`).
스크린샷은 각 게임의 실제 화면입니다. 모든 캐릭터·이야기·디자인은 오리지널입니다.

© 2026 Gamjas
