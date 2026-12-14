/* Original practice based on CG final guide and Prac06. */
window.CG_FINAL=[
  {
    "unit": "07",
    "level": "하",
    "type": "단답",
    "question": "카메라 기준으로 월드 좌표를 바꾸는 변환의 이름은?",
    "answer": "Viewing Transformation",
    "explanation": "물체 위치 자체가 아니라 좌표 표현 기준을 바꾼다."
  },
  {
    "unit": "07",
    "level": "하",
    "type": "단답",
    "question": "투영 후 정규화된 좌표를 실제 화면의 픽셀 좌표로 대응시키는 변환은?",
    "answer": "Viewport Transformation",
    "explanation": "Viewport는 실제 출력 장치의 사각 영역이다."
  },
  {
    "unit": "07",
    "level": "하",
    "type": "O/X",
    "question": "직교투영은 평행투영의 한 종류이다.",
    "answer": "O",
    "explanation": "투영선이 평행하며 투영면에 수직이다."
  },
  {
    "unit": "07",
    "level": "하",
    "type": "O/X",
    "question": "원근투영에서는 같은 크기의 물체라도 거리가 멀면 화면에서 작아진다.",
    "answer": "O",
    "explanation": "투영 중심으로 모이는 투영선 때문이다."
  },
  {
    "unit": "07",
    "level": "중",
    "type": "서술",
    "question": "Model, View, Projection, Clipping, Viewport의 역할을 렌더링 순서에 따라 설명하시오.",
    "answer": "Model은 월드 배치, View는 카메라 좌표 변환, Projection은 투영 좌표 변환, Clipping은 범위 밖 제거, Viewport는 화면 좌표 대응이다.",
    "explanation": "동차 clip 좌표에서 clipping 후 perspective division을 거쳐 NDC와 viewport로 이어진다."
  },
  {
    "unit": "07",
    "level": "중",
    "type": "단답",
    "question": "카메라 P₀=(3,2,5), 참조점 P_ref=(0,0,0)일 때 N=P₀−P_ref를 구하시오.",
    "answer": "(3,2,5)",
    "explanation": "N은 대상에서 카메라 쪽으로 향한다. 실제 시선은 −N이다."
  },
  {
    "unit": "07",
    "level": "중",
    "type": "서술",
    "question": "카메라 n과 up 벡터 V에서 u, v를 구하는 식과 V가 n과 평행하면 생기는 문제를 쓰시오.",
    "answer": "n=N/‖N‖, u=(V×n)/‖V×n‖, v=n×u. 평행하면 외적이 0이 되어 u를 정할 수 없다.",
    "explanation": "외적 순서와 정규화를 포함한다."
  },
  {
    "unit": "07",
    "level": "상",
    "type": "단답",
    "question": "P₀=(3,2,5), u=(1,0,0), v=(0,1,0), n=(0,0,1), P=(5,3,1)일 때 view 좌표는?",
    "answer": "(2,1,-4)",
    "explanation": "P−P₀=(2,1,−4)를 각 축에 내적한다."
  },
  {
    "unit": "07",
    "level": "중",
    "type": "O/X",
    "question": "직교투영의 view volume은 잘린 사각뿔이다.",
    "answer": "X",
    "explanation": "직교투영은 직육면체, 원근투영은 frustum이다."
  },
  {
    "unit": "07",
    "level": "상",
    "type": "서술",
    "question": "같은 카메라 위치에서 FOV를 줄이면 화면이 어떻게 바뀌는가? 카메라를 뒤로 옮기는 것과 구별하시오.",
    "answer": "FOV를 줄이면 보이는 각도 범위가 좁아지고 물체가 화면에서 커진다. 카메라를 이동하면 상대 위치와 깊이 관계가 달라진다.",
    "explanation": "렌즈의 시야각 변경과 카메라 위치 변경을 구별한다."
  },
  {
    "unit": "08",
    "level": "하",
    "type": "단답",
    "question": "각 화면 픽셀의 가장 가까운 깊이를 저장하는 버퍼는?",
    "answer": "Z-buffer",
    "explanation": "Depth buffer라고도 한다."
  },
  {
    "unit": "08",
    "level": "하",
    "type": "O/X",
    "question": "Back-face culling만으로 다른 물체에 가려진 모든 앞면도 제거할 수 있다.",
    "answer": "X",
    "explanation": "면 방향만 판정하므로 다른 면과의 깊이 비교가 필요하다."
  },
  {
    "unit": "08",
    "level": "하",
    "type": "단답",
    "question": "먼 면부터 가까운 면 순으로 그리는 알고리즘은?",
    "answer": "Painter 알고리즘",
    "explanation": "가까운 면이 나중에 먼 면을 덮는다."
  },
  {
    "unit": "08",
    "level": "중",
    "type": "단답",
    "question": "깊이값이 작을수록 가까운 경우 기존 z=.6, 새 z=.3이면 어떤 면이 남는가?",
    "answer": "새 면",
    "explanation": "depth와 색을 모두 갱신한다."
  },
  {
    "unit": "08",
    "level": "중",
    "type": "서술",
    "question": "Z-buffer에서 depth buffer와 frame buffer의 역할, 새 픽셀의 갱신 조건을 설명하시오.",
    "answer": "Depth buffer는 깊이, frame buffer는 색을 저장한다. 새 깊이가 기존보다 작으면 둘 다 갱신한다.",
    "explanation": "기본 LESS 비교 및 0~1 깊이 기준이다."
  },
  {
    "unit": "08",
    "level": "중",
    "type": "단답",
    "question": "V_view=(0,0,-1), N=(0,0,-1)일 때 내적은?",
    "answer": "1",
    "explanation": "교안의 카메라→장면 시선 정의에서 양수는 뒤쪽 면이다."
  },
  {
    "unit": "08",
    "level": "중",
    "type": "O/X",
    "question": "기본 Z-buffer는 한 픽셀의 여러 투명 표면을 모두 저장한다.",
    "answer": "X",
    "explanation": "일반적인 Z-buffer는 하나의 깊이를 저장한다. A-buffer는 여러 표면 정보를 보관할 수 있다."
  },
  {
    "unit": "08",
    "level": "상",
    "type": "서술",
    "question": "Painter 알고리즘에서 A가 B를, B가 C를, C가 A를 가리면 왜 문제가 되는가? 해결책은?",
    "answer": "전체 면을 하나의 앞뒤 순서로 정렬할 수 없다. 교차 또는 순환 가림을 해소하도록 면을 분할할 수 있다.",
    "explanation": "평균 깊이로 정렬하는 것만으로는 해결되지 않는다."
  },
  {
    "unit": "08",
    "level": "중",
    "type": "서술",
    "question": "Ray casting과 Scan-line 방식의 가시성 판단 방법을 비교하시오.",
    "answer": "Ray casting은 픽셀에서 광선을 보내 가장 가까운 교점을 찾고, Scan-line은 가로줄마다 활성 면과 깊이를 비교한다.",
    "explanation": "순회 기준이 광선과 스캔라인으로 다르다."
  },
  {
    "unit": "08",
    "level": "상",
    "type": "단답",
    "question": "평면식 2x+3y+z−10=0에서 y를 고정하고 x가 1 증가하면 z는 얼마나 변하는가?",
    "answer": "-2",
    "explanation": "z=10−2x−3y, 따라서 Δz=−2이다."
  },
  {
    "unit": "09",
    "level": "하",
    "type": "단답",
    "question": "직접광 외 주변의 기본 밝기를 근사하는 조명 성분은?",
    "answer": "Ambient",
    "explanation": "주변광은 간접광의 단순 근사이다."
  },
  {
    "unit": "09",
    "level": "하",
    "type": "O/X",
    "question": "이상적인 Lambertian 난반사는 고정된 광원 아래 관찰 방향에 따라 밝기가 달라진다.",
    "answer": "X",
    "explanation": "광원 방향과 법선의 내적에 의존한다."
  },
  {
    "unit": "09",
    "level": "하",
    "type": "단답",
    "question": "표면에서 광원 방향을 향하는 단위벡터의 기호는?",
    "answer": "L",
    "explanation": "N은 법선, V는 관찰자 방향, R은 이상 반사 방향이다."
  },
  {
    "unit": "09",
    "level": "중",
    "type": "단답",
    "question": "K_D=.8, I_L=1, N·L=.5이면 난반사 강도는?",
    "answer": "0.4",
    "explanation": "0.8×1×0.5=0.4."
  },
  {
    "unit": "09",
    "level": "중",
    "type": "단답",
    "question": "역제곱 감쇠 모델에서 광원 거리가 2배가 되면 세기는 원래의 얼마인가?",
    "answer": "1/4",
    "explanation": "I∝1/d²."
  },
  {
    "unit": "09",
    "level": "중",
    "type": "O/X",
    "question": "Shininess 지수 n을 높이면 하이라이트 범위가 일반적으로 좁아진다.",
    "answer": "O",
    "explanation": "0~1의 cosα를 거듭제곱하면 방향에서 조금 벗어날 때 더 빠르게 감소한다."
  },
  {
    "unit": "09",
    "level": "중",
    "type": "서술",
    "question": "Diffuse와 Specular의 차이를 N·L과 V·R 및 관찰 위치의 관점에서 설명하시오.",
    "answer": "Diffuse는 N·L을 이용하고 이상 모델에서 시점과 무관하다. Specular는 V·R의 거듭제곱을 이용해 관찰 위치에 따라 달라진다.",
    "explanation": "난반사와 정반사 계산의 벡터가 다르다."
  },
  {
    "unit": "09",
    "level": "상",
    "type": "단답",
    "question": "K_S=.5, I_L=1, V·R=.5, n=2일 때 정반사 강도는?",
    "answer": "0.125",
    "explanation": "0.5×0.5²=0.125."
  },
  {
    "unit": "09",
    "level": "상",
    "type": "서술",
    "question": "Local illumination의 Ambient, Diffuse, Specular, Emission 항을 설명하고 단일 광원의 합성식을 쓰시오.",
    "answer": "I=I_E+K_A I_AL+K_D(N·L)I_L+K_S(V·R)^n I_L. 자체발광, 주변광, 난반사, 정반사의 합이다.",
    "explanation": "실제 구현에서는 내적과 앞면 조건을 적절히 제한한다."
  },
  {
    "unit": "09",
    "level": "중",
    "type": "서술",
    "question": "Point, Directional, Spot 광원의 차이를 설명하시오.",
    "answer": "Point는 위치에서 사방으로, Directional은 일정 방향의 평행광, Spot은 특정 방향의 원뿔 범위로 빛을 보낸다.",
    "explanation": "위치·방향·각도·거리 감쇠를 구별한다."
  },
  {
    "unit": "10",
    "level": "하",
    "type": "단답",
    "question": "연속 좌표의 도형을 화면의 픽셀 격자로 옮기는 과정은?",
    "answer": "Scan Conversion",
    "explanation": "Rasterization이라고도 한다."
  },
  {
    "unit": "10",
    "level": "하",
    "type": "O/X",
    "question": "Flat shading은 다각형 전체에 같은 색을 할당한다.",
    "answer": "O",
    "explanation": "면의 대표 밝기를 면 전체에 사용한다."
  },
  {
    "unit": "10",
    "level": "하",
    "type": "단답",
    "question": "정점에서 조명을 계산하고 그 밝기를 면 내부에 보간하는 방식은?",
    "answer": "Gouraud shading",
    "explanation": "보간하는 값은 intensity 또는 색이다."
  },
  {
    "unit": "10",
    "level": "하",
    "type": "단답",
    "question": "정점 법선을 보간한 후 픽셀에서 조명을 계산하는 방식은?",
    "answer": "Phong shading",
    "explanation": "Phong 반사 모델은 조명 공식, Phong shading은 계산 방식이다."
  },
  {
    "unit": "10",
    "level": "중",
    "type": "서술",
    "question": "Gouraud shading에서 작은 하이라이트를 놓칠 수 있는 이유는?",
    "answer": "정점에서만 조명을 계산하므로 하이라이트가 면 내부에 있고 정점에는 나타나지 않으면 색 보간으로 복원할 수 없다.",
    "explanation": "정점 수를 늘리거나 픽셀별 조명 계산을 사용해 완화한다."
  },
  {
    "unit": "10",
    "level": "중",
    "type": "O/X",
    "question": "Phong shading에서 보간한 법선은 항상 단위벡터이다.",
    "answer": "X",
    "explanation": "보간 후 길이가 달라질 수 있어 재정규화한다."
  },
  {
    "unit": "10",
    "level": "중",
    "type": "단답",
    "question": "두 끝점 밝기 .2와 .8을 정확히 중간에서 선형 보간하면?",
    "answer": "0.5",
    "explanation": "가중치가 각각 0.5이다."
  },
  {
    "unit": "10",
    "level": "중",
    "type": "서술",
    "question": "Flat, Gouraud, Phong을 조명 계산 위치와 보간 대상에 따라 비교하시오.",
    "answer": "Flat은 면에서 한 번, Gouraud는 정점 조명 후 밝기 보간, Phong은 정점 법선 보간 후 픽셀별 조명이다.",
    "explanation": "일반적으로 계산 비용과 조명 표현 정확도가 증가한다."
  },
  {
    "unit": "10",
    "level": "상",
    "type": "단답",
    "question": "4개 supersampling 표본 중 검은색 3개, 흰색 1개일 때 평균 밝기는? (검정=0, 흰색=1)",
    "answer": "0.25",
    "explanation": "표본 평균 (0+0+0+1)/4."
  },
  {
    "unit": "10",
    "level": "상",
    "type": "서술",
    "question": "Phong 반사 모델과 Phong shading의 차이를 설명하시오.",
    "answer": "Phong 반사 모델은 정반사 밝기를 계산하는 경험식이고 Phong shading은 법선을 보간해 픽셀에서 조명 모델을 적용하는 방법이다.",
    "explanation": "같은 이름이지만 공식과 보간 방식은 별개다."
  },
  {
    "unit": "실습",
    "level": "하",
    "type": "단답",
    "question": "현재 선택된 행렬을 단위행렬로 초기화하는 함수는?",
    "answer": "glLoadIdentity()",
    "explanation": "glMatrixMode로 선택한 현재 행렬만 초기화한다."
  },
  {
    "unit": "실습",
    "level": "하",
    "type": "단답",
    "question": "현재 행렬을 복제하여 스택에 저장하는 함수는?",
    "answer": "glPushMatrix()",
    "explanation": "glPopMatrix()가 이전 행렬을 복원한다."
  },
  {
    "unit": "실습",
    "level": "하",
    "type": "O/X",
    "question": "glMatrixMode(GL_PROJECTION)은 모델 이동·회전·확대용 행렬을 선택한다.",
    "answer": "X",
    "explanation": "모델 및 뷰 변환에는 GL_MODELVIEW를 사용한다."
  },
  {
    "unit": "실습",
    "level": "하",
    "type": "단답",
    "question": "GLUT에서 화면 그리기 콜백을 등록하는 함수는?",
    "answer": "glutDisplayFunc()",
    "explanation": "이벤트 루프가 필요할 때 등록된 함수를 호출한다."
  },
  {
    "unit": "실습",
    "level": "중",
    "type": "단답",
    "question": "CTM=I에서 glScalef(2,1,1); glRotatef(90,0,0,1);을 호출하면 CTM은?",
    "answer": "S·R",
    "explanation": "후위 곱셈 CTM←CTM·M이므로 정점에는 회전 후 확대가 적용된다."
  },
  {
    "unit": "실습",
    "level": "중",
    "type": "단답",
    "question": "CTM=I에서 glTranslatef(2,0,0); glRotatef(90,0,0,1);을 호출한 후 P=(1,0,0)의 위치는?",
    "answer": "(2,1,0)",
    "explanation": "R로 (0,1,0), T로 (2,1,0)."
  },
  {
    "unit": "실습",
    "level": "상",
    "type": "단답",
    "question": "반대로 glRotatef(90,0,0,1); glTranslatef(2,0,0);을 호출한 후 P=(1,0,0)의 위치는?",
    "answer": "(0,3,0)",
    "explanation": "T로 (3,0,0), R로 (0,3,0)."
  },
  {
    "unit": "실습",
    "level": "상",
    "type": "서술",
    "question": "Prac06 9쪽의 2번 사각형은 Rz(30°) 후 T(2,0,0)를 호출한다. 중심 좌표와 3번 T 후 R의 중심 좌표를 비교하시오.",
    "answer": "2번은 (√3,1,0), 3번은 (2,0,0)이다.",
    "explanation": "R·T는 이동 벡터도 회전시키지만 T·R은 원점 중심 회전 후 이동한다."
  },
  {
    "unit": "실습",
    "level": "상",
    "type": "서술",
    "question": "Prac06에서 두 객체를 각각 glPushMatrix와 glPopMatrix로 감싸는 이유는?",
    "answer": "첫 객체에 적용한 변환이 다음 객체에 누적되지 않도록 원래 CTM을 복원하기 위해서다.",
    "explanation": "스택은 행렬을 저장하며 색상·polygon mode 등의 상태까지 복원하지는 않는다."
  },
  {
    "unit": "실습",
    "level": "중",
    "type": "O/X",
    "question": "glPopMatrix()를 호출하면 glColor3f로 바꾼 색상도 자동으로 복원된다.",
    "answer": "X",
    "explanation": "현재 행렬 스택만 복원하며 색상은 별도 상태이다."
  },
  {
    "unit": "실습",
    "level": "중",
    "type": "단답",
    "question": "카메라 eye, center, up을 지정하는 GLU 함수는?",
    "answer": "gluLookAt()",
    "explanation": "GL_MODELVIEW에서 사용하는 viewing 변환이다."
  },
  {
    "unit": "실습",
    "level": "중",
    "type": "서술",
    "question": "glOrtho와 glViewport의 역할을 비교하시오.",
    "answer": "glOrtho는 직교 투영의 관측 범위를 정의하고 glViewport는 정규화 좌표를 실제 픽셀 영역에 매핑한다.",
    "explanation": "관측 공간과 화면 출력 영역을 구별한다."
  },
  {
    "unit": "실습",
    "level": "중",
    "type": "단답",
    "question": "깊이 테스트를 활성화하는 함수 호출은?",
    "answer": "glEnable(GL_DEPTH_TEST)",
    "explanation": "깊이 버퍼 생성 및 초기화도 함께 필요하다."
  },
  {
    "unit": "실습",
    "level": "중",
    "type": "서술",
    "question": "GLUT 프로그램에서 초기화, 창 생성, 콜백 등록, 이벤트 루프의 순서를 설명하시오.",
    "answer": "glutInit → 화면 모드와 창 설정 → glutCreateWindow → GL 상태 설정 → 콜백 등록 → glutMainLoop.",
    "explanation": "GL 상태는 창 및 컨텍스트 생성 후 설정한다."
  },
  {
    "unit": "실습",
    "level": "상",
    "type": "서술",
    "question": "Prac06 12쪽에서 첫 객체는 R·S·T, 두 번째는 T·R이다. 각 객체 정점에 실제로 적용되는 순서를 설명하시오.",
    "answer": "첫 객체는 이동→확대→회전, 두 번째는 회전→이동이다. 각 push/pop이 변환 누적을 막는다.",
    "explanation": "코드 호출 순서와 정점에 대한 행렬 적용 순서를 구별한다."
  }
];
