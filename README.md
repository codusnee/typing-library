<h1 align="center">📚 공부방 · Typing Library</h1>
<p align="center">귀여운 친구들과 배우고, 타자로 복습하고, 직접 코딩하는 나만의 공부방</p>
<p align="center">
  <a href="https://codusnee.github.io/typing-library/"><strong>공부방 열기 ↗</strong></a>
</p>
<p align="center">
  <img alt="HTML" src="https://img.shields.io/badge/HTML-CSS-f1dce8?style=flat-square">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-vanilla-e6d9f0?style=flat-square">
  <img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub%20Pages-live-dcebdc?style=flat-square">
</p>

![공부방과 3D 캐릭터](study-room.jpg)

> 기존 공부방 스크린샷입니다. 최신 화면에는 그림 칠판, 난이도별 문제, CG Studio 및 개선된 UI가 추가되었습니다.

## ✨ 공부방에서 할 수 있는 것

| 학습 모드 | 기능 |
| --- | --- |
| 📖 선생님 모드 | 캐릭터의 구어체 설명과 그림 칠판으로 개념 이해 |
| ✏️ 문제 풀기 | 단답형, 서술형, 타자 복습 및 해설 |
| 🎯 기말 실전 | 난이도와 유형을 선택해 예상문제 풀기 |
| ⚡ 시험 직전 | 카니와 3분 집중 복습 |
| 💻 CG Studio | OpenGL 명령을 직접 입력하고 변환 결과 확인 |
| 📄 내 자료 추가 | PDF에서 문제 만들기, 직접 입력, 그룹별 문제집 관리 |

## 📖 선생님 모드

캐릭터나 이름을 클릭하고 **수업 듣기**를 선택하면 선생님 모드로 들어갈 수 있어요. 과목을 선택하고 강의 카드와 학습 위치를 골라 공부해 보세요.

| 과목 | 범위 | 강의 설명 | 그림 칠판 |
| --- | --- | ---: | ---: |
| 식물보전학 | 멸종, 개체군 조사, 적색목록, 보호구역 설계·관리, 대체서식지, 지역사회와 OECM | 55 | 55 |
| 컴퓨터그래픽스 | 7강 Viewing, 8강 Hidden Surface Removal, 9강 Illumination, 10강 Shading | 130 | 130 |
| **합계** | **11개 단원** | **185** | **185** |

- 원리를 쉽게 설명하는 한국어 강의와 직접 제작한 SVG 개념도
- 과목별 탭, 강의 카드, 이전·다음 페이지 이동과 진도 저장
- 브라우저의 한국어 음성 읽기 기능
- 컴퓨터그래픽스 개인 PDF를 선택하면 원본 페이지와 강의 설명을 함께 확인

식물보전학의 강의 원고는 [TXT 파일](plant-lecture-notes.txt)로도 확인할 수 있어요.

## ✏️ 문제은행 & 기말 실전

캐릭터에게 문제를 받거나 문제집에서 바로 시작하면 돼요. 기본 출제자는 **랏코 선생님**이고, 문제 순서가 섞이며 정답과 오답에 따라 캐릭터가 반응해요.

| 과목 | 기본 문제 | 추가 기말 실전 |
| --- | ---: | ---: |
| 환경생물학 | 81 | — |
| 식물보전학 | 50 | 32 |
| 컴퓨터그래픽스 | — | 55 |

### 🌱 식물보전학

기말 필기와 시험 후기를 바탕으로 단순 암기보다 사례 적용과 개념 구별을 연습할 수 있도록 구성했어요.

- 하 10문제 / 중 12문제 / 상 10문제
- 객관식 26문제, O/X 1문제, 주관식 5문제
- IUCN 등급 판단, 현지 내·외 보전, 보전 이주, SLOSS, 내부 면적 계산, 대체서식지
- 실제 기출의 세부 조건이 확인되지 않은 사례는 가상 연습 문제로 표시

### 🎮 컴퓨터그래픽스

교수님의 기말 학습 가이드에 따라 이론과 OpenGL 실습을 함께 복습해요.

| 범위 | 문항 |
| --- | ---: |
| 07 · 3D Viewing System | 10 |
| 08 · Hidden Surface Removal | 10 |
| 09 · Illumination Model | 10 |
| 10 · Surface Rendering: Shading | 10 |
| OpenGL Programming · Prac06 중심 | 15 |

단답형 27문제, O/X 11문제, 서술형 17문제이며 범위·난이도·유형을 선택할 수 있어요. 서술형은 모범답안과 비교해 스스로 채점합니다.

![랏코 선생님의 서술형 문제와 해설 보기](rakko-review.jpg)

## 💻 CG Studio — OpenGL 코딩 실습실

Visual Studio를 닮은 다크 테마 편집기에서 코드를 작성하고 결과를 확인해요.

| 실습 | 목표 |
| --- | --- |
| 01 · T → R 호출 | 이동·회전의 합성 행렬 |
| 02 · R → T 호출 | 변환 순서에 따른 도형 위치 비교 |
| 03 · 비균일 확대 | 확대와 회전의 순서 분석 |
| 04 · Matrix Stack | Push / Pop으로 객체별 변환 분리 |
| 05 · Prac06 네 사각형 | 독립적인 변환으로 네 도형 그리기 |
| 06 · 자유 실습 | 지원 명령을 활용해 자유롭게 실험 |

솔루션 탐색기, main.cpp 편집창, 줄 번호, XY 평면 렌더링 미리보기, 출력 콘솔, CTM 및 도형 중심 좌표, 예제 정답 코드와 결과 비교를 제공해요.

**실행:** 실행 버튼, F5 또는 Ctrl / Command + Enter.

지원 명령 예시: `glLoadIdentity`, `glTranslatef`, `glRotatef`, `glScalef`, `glPushMatrix`, `glPopMatrix`, `glBegin`, `glVertex3f`, `glEnd`.

> CG Studio는 브라우저에서 동작하는 학습용 OpenGL 명령 해석기예요. 네이티브 C++ 컴파일러나 완전한 OpenGL 구현은 아니며, 지원 명령으로 모델 변환과 XY 평면 결과를 실습합니다.

## ⚡ 카니와 시험 직전 3분

환경생물학 또는 식물보전학을 고르고 머릿속으로 대답하기나 선택형 문제 풀이를 시작해요. 문제 순서는 무작위이며, 라운드가 끝나면 틀린 문제를 다시 확인할 수 있어요.

![카니의 시험 직전 모드](kani-sprint.jpg)

## 🗂️ 나의 문제집과 학습 기록

- PDF 페이지 범위를 선택해 문제를 만들거나 문제를 직접 추가
- 문제집 그룹 분류, 개별 진도 표시, 더보기 메뉴로 이동·삭제
- 정답률·오답률 추이 확인: 이 브라우저의 최근 200회 풀이 기준
- 학습 기록과 강의 위치는 브라우저의 localStorage에 저장

## 🛠️ 구현

HTML · CSS · Vanilla JavaScript · SVG · Canvas · model-viewer · PDF.js · GitHub Pages

별도 서버 없이 정적 웹사이트로 동작합니다. 강의와 예상문제 데이터는 직접 작성한 설명 및 연습 문항이며, 교수님의 원본 PDF·HWP와 슬라이드 이미지는 저장소에 포함하지 않았습니다. 개인 PDF를 선택해 원본을 확인하는 기능은 브라우저에서 파일을 읽습니다.

<details>
<summary>주요 파일 구조</summary>

| 파일 | 역할 |
| --- | --- |
| `index.html` | 기본 공부방, 문제은행, PDF 가져오기 및 모드 연결 |
| `study-lectures.js` | 두 과목 강의 데이터 |
| `study-mode.js` | 선생님 모드와 식물보전학 실전 UI |
| `plant-practice.js` | 식물보전학 난이도별 문제 |
| `plant-visual-data.js`, `plant-visual-ui.js` | 식물보전학 그림 칠판과 UI |
| `cg-final-questions.js` | 컴퓨터그래픽스 예상문제 |
| `cg-board-data.js`, `cg-board-ui.js` | 컴퓨터그래픽스 그림 칠판 |
| `cg-studio.js` | 기말 실전 UI와 OpenGL 실습실 |

</details>

<p align="center">Made for little moments of learning 🌷</p>
