// MBTI 테스트 데이터
const questions = [
    // 1-5번: E(외향) / I(내향)
    {
        question: "모르는 사람이 '사진 좀 찍어주세요' 한다면?",
        options: [
            { text: "자연스럽게 자세까지 잡아줌 📸", scores: { E: 2, I: 0 } },
            { text: "'네…' 하면서 초점 날림", scores: { E: 1, I: 1 } },
            { text: "그냥 도망감", scores: { E: 0, I: 2 } },
            { text: "'나도 찍어주세요' 역공", scores: { E: 2, I: 0 } }
        ],
        category: "E/I"
    },
    {
        question: "주말엔 뭐 해?",
        options: [
            { text: "약속 두 개 겹쳐서 둘 다 감", scores: { E: 2, I: 0 } },
            { text: "약속 잡히면 기분 좋지만 당일엔 귀찮음", scores: { E: 1, I: 1 } },
            { text: "집콕하며 유튜브 + 자아성찰", scores: { E: 0, I: 2 } },
            { text: "카톡 알림 와도 안 봄", scores: { E: 0, I: 2 } }
        ],
        category: "E/I"
    },
    {
        question: "단체 대화방에서 네 역할은?",
        options: [
            { text: "리액션 요정", scores: { E: 2, I: 0 } },
            { text: "가끔 짤 투척", scores: { E: 1, I: 1 } },
            { text: "읽씹 마스터", scores: { E: 0, I: 2 } },
            { text: "나 나갔는지도 모름", scores: { E: 0, I: 2 } }
        ],
        category: "E/I"
    },
    {
        question: "파티에서 낯선 사람이 말을 걸면?",
        options: [
            { text: "바로 이름 외움", scores: { E: 2, I: 0 } },
            { text: "웃으며 리액션만 함", scores: { E: 1, I: 1 } },
            { text: "'화장실 다녀올게요' 후 귀가", scores: { E: 0, I: 2 } },
            { text: "갑자기 사회자 됨", scores: { E: 2, I: 0 } }
        ],
        category: "E/I"
    },
    {
        question: "기분 안 좋을 때?",
        options: [
            { text: "사람 만나서 풀어야 함", scores: { E: 2, I: 0 } },
            { text: "음악 들으며 정리", scores: { E: 0, I: 2 } },
            { text: "친구 톡 무시 후 잠", scores: { E: 0, I: 2 } },
            { text: "하루 정도 실종", scores: { E: 0, I: 1 } }
        ],
        category: "E/I"
    },
    // 6-10번: S(감각) / N(직관)
    {
        question: "길 가다 이상한 간판 봤다.",
        options: [
            { text: "맞춤법 틀린 거 바로 눈에 띔", scores: { S: 2, N: 0 } },
            { text: "그 간판 만든 사람의 삶을 상상함", scores: { S: 0, N: 2 } },
            { text: "사진 찍어서 밈으로 저장", scores: { S: 1, N: 1 } },
            { text: "그냥 지나침", scores: { S: 1, N: 0 } }
        ],
        category: "S/N"
    },
    {
        question: "카페 메뉴 고를 때",
        options: [
            { text: "인기 메뉴로 간다", scores: { S: 2, N: 0 } },
            { text: "이름이 신기한 걸 선택", scores: { S: 0, N: 2 } },
            { text: "직원 추천 받음", scores: { S: 1, N: 0 } },
            { text: "직접 커스텀함", scores: { S: 0, N: 1 } }
        ],
        category: "S/N"
    },
    {
        question: "친구가 '나 요즘 힘들어…' 할 때",
        options: [
            { text: "'무슨 일인데?'", scores: { S: 2, N: 0 } },
            { text: "'그건 네 인생의 전환점이야.'", scores: { S: 0, N: 2 } },
            { text: "'그냥 자라.'", scores: { S: 1, N: 1 } },
            { text: "'내가 꾸민 드라마 같아.'", scores: { S: 0, N: 1 } }
        ],
        category: "S/N"
    },
    {
        question: "영화 볼 때 중점은?",
        options: [
            { text: "스토리 완결성", scores: { S: 2, N: 0 } },
            { text: "상징과 의미", scores: { S: 0, N: 2 } },
            { text: "연출, 색감", scores: { S: 1, N: 1 } },
            { text: "배우 표정 분석", scores: { S: 1, N: 1 } }
        ],
        category: "S/N"
    },
    {
        question: "갑자기 외계인 만나면?",
        options: [
            { text: "'지구에서 오신 거예요?'", scores: { S: 2, N: 0 } },
            { text: "'이건 새로운 서사다…'", scores: { S: 0, N: 2 } },
            { text: "'Wi-Fi 되나요?'", scores: { S: 1, N: 1 } },
            { text: "'그냥 나 데려가요.'", scores: { S: 0, N: 1 } }
        ],
        category: "S/N"
    },
    // 11-15번: T(사고) / F(감정)
    {
        question: "친구가 늦었다.",
        options: [
            { text: "'괜찮아~' 하지만 마음속 타이머 작동", scores: { T: 2, F: 0 } },
            { text: "'괜찮아' 진심임", scores: { T: 0, F: 2 } },
            { text: "'왜 늦었는지 논리적으로 설명해봐'", scores: { T: 2, F: 0 } },
            { text: "아무 말 없이 얼굴로 표현", scores: { T: 1, F: 1 } }
        ],
        category: "T/F"
    },
    {
        question: "누가 울고 있다면?",
        options: [
            { text: "물티슈 줌", scores: { T: 0, F: 2 } },
            { text: "같이 울음", scores: { T: 0, F: 2 } },
            { text: "'왜 울어?'", scores: { T: 2, F: 0 } },
            { text: "'우는 건 감정의 리셋이야.'", scores: { T: 1, F: 1 } }
        ],
        category: "T/F"
    },
    {
        question: "친구가 '나 실수했어' 한다면?",
        options: [
            { text: "'다음엔 안 하면 되지'", scores: { T: 2, F: 0 } },
            { text: "'괜찮아 인간이야'", scores: { T: 0, F: 2 } },
            { text: "'그건 네 판단 미스야'", scores: { T: 2, F: 0 } },
            { text: "'그 실수, 의미 있을지도?'", scores: { T: 0, F: 1 } }
        ],
        category: "T/F"
    },
    {
        question: "싸움 났을 때",
        options: [
            { text: "논리로 이기려 함", scores: { T: 2, F: 0 } },
            { text: "감정 풀릴 때까지 기다림", scores: { T: 0, F: 2 } },
            { text: "대화 중단하고 생각함", scores: { T: 1, F: 1 } },
            { text: "그냥 밈 던져서 상황 리셋", scores: { T: 0, F: 1 } }
        ],
        category: "T/F"
    },
    {
        question: "누가 널 싫어한다고 하면?",
        options: [
            { text: "'그래서?'", scores: { T: 2, F: 0 } },
            { text: "'왜…?'", scores: { T: 0, F: 2 } },
            { text: "'나도 나 싫어함ㅋㅋ'", scores: { T: 1, F: 1 } },
            { text: "'그 사람 마음은 이해돼'", scores: { T: 0, F: 2 } }
        ],
        category: "T/F"
    },
    // 16-20번: J(판단) / P(인식)
    {
        question: "계획 세울 때",
        options: [
            { text: "구글 캘린더 3색 분류", scores: { J: 2, P: 0 } },
            { text: "대충 방향만", scores: { J: 0, P: 2 } },
            { text: "그냥 하루살이", scores: { J: 0, P: 2 } },
            { text: "세워놓고 안 지킴", scores: { J: 0, P: 2 } }
        ],
        category: "J/P"
    },
    {
        question: "여행 전날",
        options: [
            { text: "짐 다 쌈", scores: { J: 2, P: 0 } },
            { text: "아침에 때려 넣음", scores: { J: 0, P: 2 } },
            { text: "전날 밤 갑자기 취소함", scores: { J: 0, P: 2 } },
            { text: "비행기에서 계획 짬", scores: { J: 0, P: 2 } }
        ],
        category: "J/P"
    },
    {
        question: "약속 장소 정하기",
        options: [
            { text: "먼저 후보 제시", scores: { J: 2, P: 0 } },
            { text: "남이 정한 데 감", scores: { J: 1, P: 1 } },
            { text: "거기서 다른 데로 감", scores: { J: 0, P: 2 } },
            { text: "'그냥 아무 데나'", scores: { J: 0, P: 2 } }
        ],
        category: "J/P"
    },
    {
        question: "제출 마감 11:59 PM",
        options: [
            { text: "11:00에 끝내놓음", scores: { J: 2, P: 0 } },
            { text: "11:58에 업로드", scores: { J: 0, P: 2 } },
            { text: "12:10에 교수님께 메일", scores: { J: 0, P: 1 } },
            { text: "그냥 다음날 제출", scores: { J: 0, P: 2 } }
        ],
        category: "J/P"
    },
    {
        question: "집 청소",
        options: [
            { text: "일정마다 함", scores: { J: 2, P: 0 } },
            { text: "눈에 보일 때만 함", scores: { J: 0, P: 2 } },
            { text: "누가 온다 하면 급청소", scores: { J: 0, P: 2 } },
            { text: "미니멀리즘이라며 방치", scores: { J: 0, P: 1 } }
        ],
        category: "J/P"
    }
];

// MBTI 타입별 설명
const mbtiDescriptions = {
    "ESTJ": "당신은 책임감 강하고 체계적인 리더 타입입니다! 💼 모든 일을 계획적으로 진행하며, 논리적이고 효율적인 결정을 내립니다. 현실적이고 실용적인 문제 해결 능력이 뛰어나며, 조직의 원활한 운영을 위해 노력합니다.",
    "ESTP": "당신은 자유로운 영혼의 모험가입니다! 🎯 적응력이 뛰어나고 현재에 집중하며, 위기 상황에서 냉정한 판단력을 발휘합니다. 감각적이고 빠른 반응으로 순간순간을 즐기며, 실용적이고 직접적인 해결책을 선호합니다.",
    "ESFJ": "당신은 따뜻한 마음의 배려자입니다! 💝 남을 돕는 것을 좋아하며, 조화로운 분위기를 만듭니다. 세심하고 책임감이 강해 약속을 지키며, 전통과 안정성을 중시합니다. 사람들과의 관계를 소중히 여깁니다.",
    "ESFP": "당신은 밝고 긍정적인 에너지의 열정가입니다! ✨ 자유롭고 현실적이며, 순간순간을 즐기며 살아갑니다. 분위기 메이커로 사람들에게 즐거움을 선사하며, 감각적이고 예술적인 재능이 있습니다.",
    "ENTJ": "당신은 강력한 리더십을 가진 전략가입니다! 🚀 강한 의지력과 목표 지향적이며, 효율성과 생산성을 추구합니다. 장기적인 비전을 가지고 있으며, 논리적이고 체계적으로 일을 처리합니다.",
    "ENTP": "당신은 창의적이고 독창적인 혁신가입니다! 💡 새로운 아이디어와 가능성에 열려 있으며, 논쟁과 도전을 즐깁니다. 적응력이 뛰어나고 유연한 사고로 문제를 해결하며, 자유로운 영혼입니다.",
    "ENFJ": "당신은 타인을 이끄는 카리스마 넘치는 리더입니다! 🌟 사람들의 잠재력을 키우며, 따뜻하고 미래 지향적입니다. 이상주의적이지만 현실적이며, 조화로운 환경을 만들기 위해 노력합니다.",
    "ENFP": "당신은 창의적이고 열정적인 탐험가입니다! 🎨 새로운 가능성에 끊임없이 도전하며, 사람들과의 연결을 소중히 여깁니다. 자유로운 영혼으로 자발적이고 즉흥적인 행동을 즐깁니다.",
    "ISTJ": "당신은 신뢰할 수 있고 체계적인 실용주의자입니다! 📋 차분하고 신중하며, 사실에 기반한 결정을 내립니다. 책임감이 강하고 약속을 반드시 지키며, 안정성과 질서를 중시합니다.",
    "ISTP": "당신은 논리적이고 호기심 많은 마이스터입니다! 🔧 현실적이고 실용적이며, 손으로 직접 만드는 것을 좋아합니다. 혼자서 일하는 것을 선호하며, 필요할 때만 행동하는 효율주의자입니다.",
    "ISFJ": "당신은 따뜻하고 성실한 수호자입니다! 🛡️ 배려심이 깊고 책임감이 강하며, 전통을 소중히 여깁니다. 세심하고 참을성 있으며, 주변 사람들을 보살피는 것을 좋아합니다.",
    "ISFP": "당신은 온화하고 예술적 감성이 풍부한 예술가입니다! 🎨 현재를 즐기며 조용히 자신만의 속도를 유지합니다. 유연하고 열린 마음으로 새로운 경험을 받아들이며, 본능에 따라 행동합니다.",
    "INTJ": "당신은 체계적이고 원칙주의적인 전략가입니다! 🧠 장기적인 계획을 세우며, 논리적이고 분석적인 사고를 합니다. 독립적이고 완벽주의적이며, 비효율성을 싫어합니다.",
    "INTP": "당신은 호기심 많고 논리적인 사색가입니다! 🔬 지적 호기심이 왕성하며, 추상적인 개념을 탐구하는 것을 좋아합니다. 객관적이고 비판적 사고로 복잡한 문제를 해결합니다.",
    "INFJ": "당신은 이상주의적이고 통찰력 있는 조언자입니다! 🔮 사람들의 잠재력을 이해하며, 미래지향적인 비전을 가집니다. 창의적이고 결정력이 있으며, 깊이 있는 관계를 추구합니다.",
    "INFP": "당신은 헌신적이고 창의적인 중재자입니다! 🌸 개인의 가치와 이상을 중요시하며, 깊은 내면의 열정을 가지고 있습니다. 유연하고 적응력이 뛰어나며, 조화로운 환경을 만듭니다."
};

// 전역 변수
let currentQuestion = 0;
let scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
let userInfo = {
    name: '',
    age: '',
    gender: '',
    job: ''
};
let answerHistory = []; // 답변 기록 저장

// 화면 전환
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// 개인정보 입력 화면 표시
function showInfoForm() {
    showScreen('info-screen');
}

// 폼 제출 이벤트
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('user-info-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 사용자 정보 저장
            userInfo.name = document.getElementById('userName').value;
            userInfo.age = document.getElementById('userAge').value;
            userInfo.gender = document.querySelector('input[name="gender"]:checked').value;
            userInfo.job = document.getElementById('userJob').value || '미선택';
            
            // 테스트 시작
            startTest();
        });
    }
});

// 테스트 시작
function startTest() {
    currentQuestion = 0;
    scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    answerHistory = []; // 답변 기록 초기화
    showScreen('question-screen');
    loadQuestion();
}

// 질문 로드
function loadQuestion() {
    const question = questions[currentQuestion];
    const questionNum = document.getElementById('question-number');
    const questionText = document.getElementById('question-text');
    const questionCategory = document.getElementById('question-category');
    const progressPercent = document.getElementById('progress-percent');
    const optionsContainer = document.getElementById('options-container');
    const prevBtn = document.getElementById('prev-btn');
    
    // 진행 바 업데이트
    const progress = ((currentQuestion) / questions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    progressPercent.textContent = Math.round(progress) + '%';
    
    // 질문 번호와 카테고리
    questionNum.textContent = `질문 ${currentQuestion + 1} / ${questions.length}`;
    
    // 카테고리 표시
    const categoryNames = {
        'E/I': '외향/내향',
        'S/N': '감각/직관',
        'T/F': '사고/감정',
        'J/P': '판단/인식'
    };
    questionCategory.textContent = categoryNames[question.category];
    
    questionText.textContent = question.question;
    
    // 이전 버튼 표시/숨김
    if (currentQuestion > 0) {
        prevBtn.style.display = 'inline-block';
    } else {
        prevBtn.style.display = 'none';
    }
    
    // 선택지 생성 (애니메이션 효과)
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.style.animation = `slideIn 0.3s ease ${index * 0.1}s backwards`;
        optionDiv.innerHTML = `<div class="option-text">${option.text}</div>`;
        optionDiv.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionDiv);
    });
    
    // 이전에 선택한 답변이 있다면 표시
    if (answerHistory[currentQuestion] !== undefined) {
        const prevAnswer = answerHistory[currentQuestion];
        const options = document.querySelectorAll('.option');
        if (options[prevAnswer]) {
            options[prevAnswer].classList.add('selected');
        }
    }
}

// 선택지 선택
function selectOption(index) {
    const question = questions[currentQuestion];
    const option = question.options[index];
    const allOptions = document.querySelectorAll('.option');
    
    // 이미 선택된 상태라면 무시
    if (allOptions[index].classList.contains('selected')) {
        return;
    }
    
    // 이전에 선택한 답변이 있다면 점수 취소
    if (answerHistory[currentQuestion] !== undefined) {
        const prevIndex = answerHistory[currentQuestion];
        const prevOption = question.options[prevIndex];
        Object.keys(prevOption.scores).forEach(type => {
            scores[type] -= prevOption.scores[type];
        });
    }
    
    // 새로운 답변 점수 추가
    Object.keys(option.scores).forEach(type => {
        scores[type] += option.scores[type];
    });
    
    // 답변 기록 저장
    answerHistory[currentQuestion] = index;
    
    // 선택 효과
    allOptions.forEach((opt, i) => {
        opt.style.pointerEvents = 'none'; // 중복 클릭 방지
        opt.classList.remove('selected');
        if (i === index) {
            opt.classList.add('selected');
        }
    });
    
    // 다음 질문으로
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 600);
}

// 이전 질문으로
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

// MBTI 타입별 특성
const mbtiTraits = {
    "ESTJ": [
        { icon: "💼", title: "리더십", desc: "타고난 관리자" },
        { icon: "📋", title: "체계적", desc: "계획과 조직화" },
        { icon: "⚖️", title: "공정함", desc: "원칙을 중시" },
        { icon: "🎯", title: "실용적", desc: "현실적 판단" }
    ],
    "ESTP": [
        { icon: "🎭", title: "모험가", desc: "위험을 즐김" },
        { icon: "⚡", title: "행동파", desc: "빠른 실행력" },
        { icon: "🔧", title: "문제해결", desc: "실용적 해결" },
        { icon: "🎪", title: "즉흥적", desc: "순간을 즐김" }
    ],
    "ESFJ": [
        { icon: "💝", title: "배려심", desc: "타인을 돌봄" },
        { icon: "🤝", title: "협력적", desc: "조화를 중시" },
        { icon: "🏠", title: "전통적", desc: "안정을 선호" },
        { icon: "👥", title: "사교적", desc: "관계 중시" }
    ],
    "ESFP": [
        { icon: "✨", title: "열정적", desc: "에너지 넘침" },
        { icon: "🎨", title: "감각적", desc: "예술적 재능" },
        { icon: "🎉", title: "분위기메이커", desc: "즐거움 전파" },
        { icon: "🌟", title: "자유로움", desc: "제약 없이" }
    ],
    "ENTJ": [
        { icon: "🚀", title: "전략가", desc: "장기 계획" },
        { icon: "👑", title: "리더", desc: "강한 추진력" },
        { icon: "🎯", title: "목표지향", desc: "성과 중시" },
        { icon: "💡", title: "혁신적", desc: "새로운 방법" }
    ],
    "ENTP": [
        { icon: "💡", title: "창의적", desc: "독창적 아이디어" },
        { icon: "🔍", title: "호기심", desc: "끊임없는 탐구" },
        { icon: "⚔️", title: "논쟁가", desc: "토론을 즐김" },
        { icon: "🎲", title: "도전적", desc: "새로운 시도" }
    ],
    "ENFJ": [
        { icon: "🌟", title: "카리스마", desc: "영향력 있음" },
        { icon: "💖", title: "공감능력", desc: "감정 이해" },
        { icon: "🎓", title: "멘토", desc: "성장 돕기" },
        { icon: "🌈", title: "이상주의", desc: "긍정적 비전" }
    ],
    "ENFP": [
        { icon: "🎨", title: "창의적", desc: "상상력 풍부" },
        { icon: "🦋", title: "자유로움", desc: "규칙 싫어함" },
        { icon: "💫", title: "열정적", desc: "관심사 다양" },
        { icon: "🤗", title: "따뜻함", desc: "사람 좋아함" }
    ],
    "ISTJ": [
        { icon: "📋", title: "신뢰성", desc: "책임감 강함" },
        { icon: "🔒", title: "성실함", desc: "약속 지킴" },
        { icon: "📊", title: "체계적", desc: "조직화 능력" },
        { icon: "🎯", title: "현실적", desc: "사실 중시" }
    ],
    "ISTP": [
        { icon: "🔧", title: "기술적", desc: "손재주 뛰어남" },
        { icon: "🧩", title: "분석적", desc: "논리적 사고" },
        { icon: "🎯", title: "효율적", desc: "최소 노력" },
        { icon: "🏔️", title: "독립적", desc: "혼자 행동" }
    ],
    "ISFJ": [
        { icon: "🛡️", title: "수호자", desc: "보호하는 성향" },
        { icon: "💝", title: "헌신적", desc: "타인 배려" },
        { icon: "📝", title: "세심함", desc: "디테일 중시" },
        { icon: "🏠", title: "전통적", desc: "안정 추구" }
    ],
    "ISFP": [
        { icon: "🎨", title: "예술가", desc: "감성적" },
        { icon: "🌸", title: "온화함", desc: "부드러운 성격" },
        { icon: "🦋", title: "자유로움", desc: "구속 싫어함" },
        { icon: "🌿", title: "현재지향", desc: "순간을 즐김" }
    ],
    "INTJ": [
        { icon: "🧠", title: "전략가", desc: "장기 계획" },
        { icon: "🎯", title: "목표지향", desc: "완벽주의" },
        { icon: "📚", title: "지식추구", desc: "끊임없는 학습" },
        { icon: "🔬", title: "분석적", desc: "논리적 사고" }
    ],
    "INTP": [
        { icon: "🔬", title: "사색가", desc: "깊은 사고" },
        { icon: "💡", title: "창의적", desc: "독창적 아이디어" },
        { icon: "🧩", title: "논리적", desc: "체계적 분석" },
        { icon: "🎓", title: "호기심", desc: "지적 탐구" }
    ],
    "INFJ": [
        { icon: "🔮", title: "통찰력", desc: "깊은 이해" },
        { icon: "💖", title: "이상주의", desc: "높은 이상" },
        { icon: "🌟", title: "직관적", desc: "본질 파악" },
        { icon: "✍️", title: "창의적", desc: "표현력 뛰어남" }
    ],
    "INFP": [
        { icon: "🌸", title: "이상주의", desc: "가치 중시" },
        { icon: "💭", title: "상상력", desc: "창의적 사고" },
        { icon: "💝", title: "공감능력", desc: "감정 이해" },
        { icon: "🎨", title: "예술적", desc: "창작 활동" }
    ]
};

// 결과 표시
function showResult() {
    // MBTI 타입 결정
    const mbtiType = 
        (scores.E >= scores.I ? 'E' : 'I') +
        (scores.S >= scores.N ? 'S' : 'N') +
        (scores.T >= scores.F ? 'T' : 'F') +
        (scores.J >= scores.P ? 'J' : 'P');
    
    // 타입별 제목
    const typeNames = {
        "ESTJ": "책임감 있는 관리자",
        "ESTP": "모험을 즐기는 사업가",
        "ESFJ": "따뜻한 마음의 외교관",
        "ESFP": "자유로운 영혼의 연예인",
        "ENTJ": "대담한 통솔자",
        "ENTP": "논쟁을 즐기는 발명가",
        "ENFJ": "정의로운 사회운동가",
        "ENFP": "재기발랄한 활동가",
        "ISTJ": "청렴결백한 논리주의자",
        "ISTP": "만능 재주꾼",
        "ISFJ": "용감한 수호자",
        "ISFP": "호기심 많은 예술가",
        "INTJ": "용의주도한 전략가",
        "INTP": "논리적인 사색가",
        "INFJ": "선의의 옹호자",
        "INFP": "열정적인 중재자"
    };
    
    // 화면 표시
    showScreen('result-screen');
    
    // 사용자 정보
    document.getElementById('result-user-info').textContent = 
        `${userInfo.name} (${userInfo.age}, ${userInfo.gender})`;
    
    // MBTI 타입
    document.getElementById('result-title').textContent = mbtiType;
    document.getElementById('result-subtitle').textContent = typeNames[mbtiType];
    
    // 설명
    document.getElementById('result-description').textContent = mbtiDescriptions[mbtiType];
    
    // 차트 생성
    createChart(mbtiType);
    
    // 특성 카드 생성
    createTraitCards(mbtiType);
    
    // 점수 퍼센트 생성
    createPercentage();
}

// 차트 생성
function createChart(mbtiType) {
    const chartContainer = document.getElementById('result-chart');
    const dimensions = [
        { label: '외향(E)', value: scores.E, opposite: '내향(I)', oppositeValue: scores.I },
        { label: '감각(S)', value: scores.S, opposite: '직관(N)', oppositeValue: scores.N },
        { label: '사고(T)', value: scores.T, opposite: '감정(F)', oppositeValue: scores.F },
        { label: '판단(J)', value: scores.J, opposite: '인식(P)', oppositeValue: scores.P }
    ];
    
    let chartHTML = '';
    dimensions.forEach((dim, index) => {
        const total = dim.value + dim.oppositeValue;
        const percentage = Math.round((dim.value / total) * 100);
        const selectedType = mbtiType[index];
        const isLeft = (selectedType === 'E' && index === 0) || 
                       (selectedType === 'S' && index === 1) || 
                       (selectedType === 'T' && index === 2) || 
                       (selectedType === 'J' && index === 3);
        
        chartHTML += `
            <div class="chart-item">
                <div class="chart-label">
                    <span style="${isLeft ? 'font-weight: 700; color: #667eea;' : ''}">${dim.label}</span>
                    <span style="${!isLeft ? 'font-weight: 700; color: #667eea;' : ''}">${dim.opposite}</span>
                </div>
                <div class="chart-bar-container">
                    <div class="chart-bar" style="width: ${percentage}%">${percentage}%</div>
                </div>
            </div>
        `;
    });
    
    chartContainer.innerHTML = chartHTML;
    
    // 애니메이션 효과
    setTimeout(() => {
        document.querySelectorAll('.chart-bar').forEach((bar, index) => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, index * 100);
        });
    }, 100);
}

// 특성 카드 생성
function createTraitCards(mbtiType) {
    const traitsContainer = document.getElementById('result-traits');
    const traits = mbtiTraits[mbtiType];
    
    let traitsHTML = '';
    traits.forEach(trait => {
        traitsHTML += `
            <div class="trait-card">
                <div class="trait-icon">${trait.icon}</div>
                <div class="trait-title">${trait.title}</div>
                <div class="trait-desc">${trait.desc}</div>
            </div>
        `;
    });
    
    traitsContainer.innerHTML = traitsHTML;
}

// 점수 퍼센트 생성
function createPercentage() {
    const percentageContainer = document.getElementById('result-percentage');
    const totalE_I = scores.E + scores.I;
    const totalS_N = scores.S + scores.N;
    const totalT_F = scores.T + scores.F;
    const totalJ_P = scores.J + scores.P;
    
    percentageContainer.innerHTML = `
        <div class="percentage-grid">
            <div class="percentage-item">
                <div class="percentage-label">E vs I</div>
                <div class="percentage-value">${Math.round((scores.E / totalE_I) * 100)}:${Math.round((scores.I / totalE_I) * 100)}</div>
            </div>
            <div class="percentage-item">
                <div class="percentage-label">S vs N</div>
                <div class="percentage-value">${Math.round((scores.S / totalS_N) * 100)}:${Math.round((scores.N / totalS_N) * 100)}</div>
            </div>
            <div class="percentage-item">
                <div class="percentage-label">T vs F</div>
                <div class="percentage-value">${Math.round((scores.T / totalT_F) * 100)}:${Math.round((scores.F / totalT_F) * 100)}</div>
            </div>
            <div class="percentage-item">
                <div class="percentage-label">J vs P</div>
                <div class="percentage-value">${Math.round((scores.J / totalJ_P) * 100)}:${Math.round((scores.P / totalJ_P) * 100)}</div>
            </div>
        </div>
    `;
}

// 결과 공유
function shareResult() {
    const mbtiType = 
        (scores.E >= scores.I ? 'E' : 'I') +
        (scores.S >= scores.N ? 'S' : 'N') +
        (scores.T >= scores.F ? 'T' : 'F') +
        (scores.J >= scores.P ? 'J' : 'P');
    
    const typeNames = {
        "ESTJ": "책임감 있는 관리자",
        "ESTP": "모험을 즐기는 사업가",
        "ESFJ": "따뜻한 마음의 외교관",
        "ESFP": "자유로운 영혼의 연예인",
        "ENTJ": "대담한 통솔자",
        "ENTP": "논쟁을 즐기는 발명가",
        "ENFJ": "정의로운 사회운동가",
        "ENFP": "재기발랄한 활동가",
        "ISTJ": "청렴결백한 논리주의자",
        "ISTP": "만능 재주꾼",
        "ISFJ": "용감한 수호자",
        "ISFP": "호기심 많은 예술가",
        "INTJ": "용의주도한 전략가",
        "INTP": "논리적인 사색가",
        "INFJ": "선의의 옹호자",
        "INFP": "열정적인 중재자"
    };
    
    const text = `${userInfo.name}님의 MBTI는 ${mbtiType} (${typeNames[mbtiType]})! 🎉`;
    const url = window.location.href;
    
    if (navigator.share) {
        navigator.share({
            title: 'MBTI 테스트 결과',
            text: text,
            url: url
        }).catch(() => {
            copyToClipboard(text, url);
        });
    } else {
        copyToClipboard(text, url);
    }
}

// 클립보드 복사
function copyToClipboard(text, url) {
    const textArea = document.createElement('textarea');
    textArea.value = `${text}\n${url}`;
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
        document.execCommand('copy');
        alert('결과가 클립보드에 복사되었습니다! 📋');
    } catch (err) {
        alert('복사에 실패했습니다. 다시 시도해주세요.');
    }
    
    document.body.removeChild(textArea);
}

// 결과 저장
function downloadResult() {
    const mbtiType = 
        (scores.E >= scores.I ? 'E' : 'I') +
        (scores.S >= scores.N ? 'S' : 'N') +
        (scores.T >= scores.F ? 'T' : 'F') +
        (scores.J >= scores.P ? 'J' : 'P');
    
    const typeNames = {
        "ESTJ": "책임감 있는 관리자",
        "ESTP": "모험을 즐기는 사업가",
        "ESFJ": "따뜻한 마음의 외교관",
        "ESFP": "자유로운 영혼의 연예인",
        "ENTJ": "대담한 통솔자",
        "ENTP": "논쟁을 즐기는 발명가",
        "ENFJ": "정의로운 사회운동가",
        "ENFP": "재기발랄한 활동가",
        "ISTJ": "청렴결백한 논리주의자",
        "ISTP": "만능 재주꾼",
        "ISFJ": "용감한 수호자",
        "ISFP": "호기심 많은 예술가",
        "INTJ": "용의주도한 전략가",
        "INTP": "논리적인 사색가",
        "INFJ": "선의의 옹호자",
        "INFP": "열정적인 중재자"
    };
    
    const totalE_I = scores.E + scores.I;
    const totalS_N = scores.S + scores.N;
    const totalT_F = scores.T + scores.F;
    const totalJ_P = scores.J + scores.P;
    
    const content = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    MBTI 성격유형 테스트 결과
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 기본 정보
이름: ${userInfo.name}
나이: ${userInfo.age}
성별: ${userInfo.gender}
직업: ${userInfo.job}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 당신의 MBTI 유형

${mbtiType}
${typeNames[mbtiType]}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 점수 분포

외향(E) ${Math.round((scores.E / totalE_I) * 100)}% : ${Math.round((scores.I / totalE_I) * 100)}% 내향(I)
감각(S) ${Math.round((scores.S / totalS_N) * 100)}% : ${Math.round((scores.N / totalS_N) * 100)}% 직관(N)
사고(T) ${Math.round((scores.T / totalT_F) * 100)}% : ${Math.round((scores.F / totalT_F) * 100)}% 감정(F)
판단(J) ${Math.round((scores.J / totalJ_P) * 100)}% : ${Math.round((scores.P / totalJ_P) * 100)}% 인식(P)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📝 성격 분석

${mbtiDescriptions[mbtiType]}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

테스트 날짜: ${new Date().toLocaleDateString('ko-KR')}
    `;
    
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `MBTI_결과_${userInfo.name}_${mbtiType}.txt`;
    link.click();
    URL.revokeObjectURL(link.href);
}

