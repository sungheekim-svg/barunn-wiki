export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  keywords: string[];
}

export interface Category {
  slug: string;
  title: string;
  icon: string;
  description: string;
  articles: Article[];
}

export const categories: Category[] = [
  {
    slug: "account-system",
    title: "계정 및 시스템",
    icon: "🔐",
    description: "회사 계정 생성, 시스템 접근 권한, IT 관련 안내",
    articles: [
      {
        id: "account-creation",
        title: "계정 생성 및 초기 설정",
        summary: "입사 시 필요한 계정 생성 및 초기 설정 방법을 안내합니다.",
        content:
          "신규 입사자는 입사 첫날 IT팀으로부터 회사 이메일 계정과 각종 시스템 접근 권한을 부여받습니다. 구글 워크스페이스 계정, 슬랙 계정, 사내 시스템 계정이 기본으로 제공되며, 부서별 추가 시스템 접근이 필요한 경우 IT팀에 요청하시면 됩니다.",
        keywords: ["계정", "이메일", "시스템", "입사", "IT", "초기설정", "권한"],
      },
      {
        id: "password-policy",
        title: "비밀번호 정책",
        summary: "회사 시스템 비밀번호 규칙 및 변경 주기 안내입니다.",
        content:
          "모든 회사 시스템의 비밀번호는 최소 8자 이상, 영문 대소문자·숫자·특수문자를 포함해야 합니다. 비밀번호는 90일마다 변경이 필요하며, 이전 3회 사용한 비밀번호는 재사용할 수 없습니다. 비밀번호 분실 시 IT팀에 초기화를 요청하세요.",
        keywords: ["비밀번호", "보안", "패스워드", "변경", "초기화"],
      },
      {
        id: "vpn-access",
        title: "VPN 및 원격 접속",
        summary: "재택근무 시 VPN 연결 및 원격 접속 방법입니다.",
        content:
          "재택근무 시에는 회사 VPN을 통해 사내 시스템에 접근해야 합니다. VPN 클라이언트는 IT팀에서 제공하며, 접속 가이드에 따라 설정하시면 됩니다. VPN 연결 문제 발생 시 IT 헬프데스크로 문의하세요.",
        keywords: ["VPN", "원격", "재택근무", "접속", "네트워크"],
      },
    ],
  },
  {
    slug: "attendance-leave",
    title: "근태 및 휴가",
    icon: "📅",
    description: "출퇴근 관리, 휴가 신청 및 사용 안내",
    articles: [
      {
        id: "work-hours",
        title: "근무시간 안내",
        summary: "바른컴퍼니의 근무시간 및 유연근무제 안내입니다.",
        content:
          "기본 근무시간은 오전 9시~오후 6시(점심시간 12시~1시 포함)이며, 유연근무제를 시행하고 있어 오전 8시~10시 사이에 출근이 가능합니다. 주 40시간 근무를 기준으로 하며, 출퇴근은 사내 근태 시스템을 통해 기록합니다.",
        keywords: ["근무시간", "출퇴근", "유연근무", "워킹타임", "출근", "퇴근"],
      },
      {
        id: "annual-leave",
        title: "연차 휴가",
        summary: "연차 휴가 발생 기준 및 사용 방법 안내입니다.",
        content:
          "연차 휴가는 근로기준법에 따라 1년 미만 근무자는 매월 1일, 1년 이상 근무자는 15일이 부여됩니다. 휴가 신청은 사내 시스템에서 최소 3일 전에 신청하며, 팀장 승인 후 사용 가능합니다. 반차(오전/오후) 사용도 가능합니다.",
        keywords: ["연차", "휴가", "반차", "휴가신청", "연차사용", "유급휴가"],
      },
      {
        id: "sick-leave",
        title: "병가 및 경조사 휴가",
        summary: "병가, 경조사 휴가 등 특별 휴가 안내입니다.",
        content:
          "병가는 진단서 제출 시 유급으로 처리되며, 경조사 휴가는 사내 규정에 따라 본인 결혼 5일, 부모 회갑 1일, 배우자 출산 10일 등이 부여됩니다. 경조사 발생 시 인사팀에 신고하고 증빙서류를 제출해 주세요.",
        keywords: ["병가", "경조사", "특별휴가", "결혼", "출산", "사망"],
      },
    ],
  },
  {
    slug: "office-life",
    title: "사내생활",
    icon: "🏢",
    description: "사무실 이용, 시설 안내, 사내 편의시설",
    articles: [
      {
        id: "office-facilities",
        title: "사무실 시설 안내",
        summary: "사무실 내 시설 및 편의시설 이용 안내입니다.",
        content:
          "사무실에는 회의실, 라운지, 수면실, 카페테리아 등의 편의시설이 마련되어 있습니다. 회의실은 사내 예약 시스템을 통해 예약 가능하며, 라운지에는 커피머신, 스낵바가 구비되어 있습니다. 쾌적한 사무환경 유지를 위해 개인 자리 정리정돈에 협조 부탁드립니다.",
        keywords: ["사무실", "회의실", "라운지", "카페", "편의시설", "예약"],
      },
      {
        id: "dress-code",
        title: "복장 규정",
        summary: "사내 복장 규정 및 가이드라인입니다.",
        content:
          "바른컴퍼니는 비즈니스 캐주얼을 기본으로 합니다. 고객 미팅이 있는 날에는 정장 착용을 권장하며, 금요일은 캐주얼 데이로 자유로운 복장이 가능합니다. 안전과 위생을 고려한 적절한 복장을 유지해 주세요.",
        keywords: ["복장", "드레스코드", "비즈니스캐주얼", "정장", "캐주얼"],
      },
      {
        id: "company-events",
        title: "사내 행사 및 동호회",
        summary: "정기 사내 행사 및 동호회 활동 안내입니다.",
        content:
          "분기별 전사 타운홀 미팅, 연말 송년회, 창립기념일 행사 등이 정기적으로 진행됩니다. 사내 동호회는 5인 이상 구성 시 활동비를 지원받을 수 있으며, 인사팀에 신청서를 제출하면 됩니다.",
        keywords: ["행사", "동호회", "타운홀", "송년회", "워크숍", "회식"],
      },
    ],
  },
  {
    slug: "hr-education",
    title: "인사 및 교육",
    icon: "📚",
    description: "인사 제도, 평가, 교육 프로그램 안내",
    articles: [
      {
        id: "onboarding",
        title: "신규 입사자 온보딩",
        summary: "신규 입사자를 위한 온보딩 프로그램 안내입니다.",
        content:
          "입사 첫 주에는 회사 소개, 조직 문화, 시스템 교육 등 온보딩 프로그램이 진행됩니다. 버디 프로그램을 통해 선임 직원이 1:1로 적응을 도와드리며, 입사 후 3개월간 정기 면담이 진행됩니다.",
        keywords: ["온보딩", "입사", "신입", "교육", "버디", "적응"],
      },
      {
        id: "performance-review",
        title: "성과 평가",
        summary: "반기별 성과 평가 절차 및 기준 안내입니다.",
        content:
          "성과 평가는 반기별(6월, 12월)로 진행되며, 자기평가 → 팀장평가 → 임원평가 순서로 이루어집니다. 평가 결과는 성과급과 승진에 반영되며, 평가 후 1:1 피드백 면담이 진행됩니다.",
        keywords: ["성과", "평가", "인사평가", "승진", "성과급", "피드백"],
      },
      {
        id: "training-programs",
        title: "교육 및 자기개발",
        summary: "사내외 교육 프로그램 및 자기개발 지원 안내입니다.",
        content:
          "직무 관련 외부 교육 수강 시 연간 100만원까지 교육비를 지원합니다. 사내 교육으로는 리더십 교육, 직무 스킬 워크숍, 외국어 교육 등이 운영되며, 온라인 학습 플랫폼 이용도 가능합니다.",
        keywords: ["교육", "자기개발", "교육비", "워크숍", "학습", "지원금"],
      },
    ],
  },
  {
    slug: "leave-of-absence",
    title: "휴직",
    icon: "🏖️",
    description: "육아휴직, 개인사유 휴직 등 휴직 제도 안내",
    articles: [
      {
        id: "parental-leave",
        title: "육아휴직",
        summary: "육아휴직 신청 자격 및 절차 안내입니다.",
        content:
          "만 8세 이하 자녀가 있는 직원은 최대 1년간 육아휴직을 사용할 수 있습니다. 휴직 30일 전까지 인사팀에 신청하며, 고용보험에서 육아휴직 급여가 지급됩니다. 휴직 기간은 근속연수에 포함됩니다.",
        keywords: ["육아휴직", "출산", "양육", "자녀", "휴직신청"],
      },
      {
        id: "personal-leave",
        title: "개인사유 휴직",
        summary: "개인 사유에 의한 휴직 제도 안내입니다.",
        content:
          "학업, 건강 등 개인 사유로 최대 6개월간 무급 휴직을 신청할 수 있습니다. 부서장과 인사팀의 승인이 필요하며, 휴직 기간 중에는 4대 보험 중 건강보험과 국민연금은 개인 부담으로 유지됩니다.",
        keywords: ["휴직", "무급휴직", "개인사유", "학업", "건강"],
      },
    ],
  },
  {
    slug: "slack-google",
    title: "슬랙 & 구글 활용하기",
    icon: "💬",
    description: "슬랙 채널 운영, 구글 워크스페이스 활용 가이드",
    articles: [
      {
        id: "slack-guide",
        title: "슬랙 사용 가이드",
        summary: "사내 슬랙 채널 구성 및 사용 규칙 안내입니다.",
        content:
          "슬랙은 사내 주요 커뮤니케이션 도구입니다. #general은 전사 공지, #random은 자유 소통, 각 팀별 채널에서 업무 소통을 합니다. 메시지는 업무시간 내 발송을 원칙으로 하며, 긴급하지 않은 내용은 예약 발송을 활용해주세요.",
        keywords: ["슬랙", "Slack", "채널", "메시지", "커뮤니케이션", "알림"],
      },
      {
        id: "google-workspace",
        title: "구글 워크스페이스 활용",
        summary: "Gmail, Drive, Calendar 등 구글 도구 활용법입니다.",
        content:
          "구글 워크스페이스를 통해 Gmail(이메일), Google Drive(문서 공유), Google Calendar(일정 관리), Google Meet(화상회의) 등을 활용할 수 있습니다. 공유 드라이브에 팀별 폴더가 구성되어 있으며, 중요 문서는 반드시 공유 드라이브에 저장해주세요.",
        keywords: [
          "구글",
          "Google",
          "Gmail",
          "드라이브",
          "캘린더",
          "Meet",
          "워크스페이스",
        ],
      },
      {
        id: "slack-etiquette",
        title: "슬랙 에티켓",
        summary: "효율적인 슬랙 소통을 위한 에티켓 가이드입니다.",
        content:
          "스레드를 적극 활용하여 대화를 정리하고, @channel, @here 멘션은 꼭 필요한 경우에만 사용합니다. 이모지 리액션으로 간단한 응답(확인 ✅, 감사 🙏)을 대체할 수 있으며, 프로필 사진과 상태 메시지를 설정해 원활한 소통을 도와주세요.",
        keywords: ["에티켓", "스레드", "멘션", "이모지", "소통규칙"],
      },
    ],
  },
  {
    slug: "cost-purchase",
    title: "비용 및 구매",
    icon: "💰",
    description: "경비 처리, 구매 요청, 법인카드 사용 안내",
    articles: [
      {
        id: "expense-report",
        title: "경비 청구 및 정산",
        summary: "업무 관련 경비 청구 및 정산 절차 안내입니다.",
        content:
          "업무 관련 경비는 사내 경비 정산 시스템을 통해 청구합니다. 영수증(전자 또는 종이)을 첨부하고, 사용 목적을 기재한 후 팀장 승인을 받으면 익월 급여에 합산 지급됩니다. 정산 마감일은 매월 25일입니다.",
        keywords: ["경비", "정산", "영수증", "청구", "비용처리"],
      },
      {
        id: "corporate-card",
        title: "법인카드 사용",
        summary: "법인카드 발급 및 사용 규정 안내입니다.",
        content:
          "법인카드는 팀장급 이상에게 발급되며, 업무 목적의 지출에만 사용해야 합니다. 사용 후 3일 이내에 경비 시스템에 사용 내역을 등록하고, 영수증을 첨부해야 합니다. 개인 용도 사용 시 전액 환수 조치됩니다.",
        keywords: ["법인카드", "카드", "지출", "결제", "사용규정"],
      },
      {
        id: "purchase-request",
        title: "구매 요청",
        summary: "업무용 물품 및 소프트웨어 구매 요청 방법입니다.",
        content:
          "업무에 필요한 물품이나 소프트웨어는 구매 요청 시스템을 통해 신청합니다. 50만원 미만은 팀장 승인, 50만원 이상은 부서장 승인이 필요하며, 긴급 구매가 필요한 경우 총무팀에 직접 문의하세요.",
        keywords: ["구매", "물품", "소프트웨어", "요청", "승인"],
      },
    ],
  },
  {
    slug: "organization-work",
    title: "조직 및 업무",
    icon: "👥",
    description: "조직 구조, 업무 프로세스, 협업 방식 안내",
    articles: [
      {
        id: "org-structure",
        title: "조직 구조",
        summary: "바른컴퍼니의 조직 구조 및 부서 안내입니다.",
        content:
          "바른컴퍼니는 경영지원본부, 사업본부, 개발본부, 디자인본부로 구성되어 있습니다. 각 본부 아래에 팀 단위로 조직이 편성되며, 프로젝트에 따라 TF팀이 운영될 수 있습니다. 조직도는 사내 포털에서 확인 가능합니다.",
        keywords: ["조직", "부서", "본부", "팀", "조직도", "구조"],
      },
      {
        id: "meeting-culture",
        title: "회의 문화",
        summary: "효율적인 회의를 위한 가이드라인입니다.",
        content:
          "회의는 사전에 안건을 공유하고, 30분~1시간 이내로 진행합니다. 회의록은 참석자 전원에게 공유하며, 액션 아이템은 명확한 담당자와 기한을 지정합니다. 불필요한 회의를 줄이고 슬랙이나 문서로 대체 가능한 내용은 비동기 소통을 활용합니다.",
        keywords: ["회의", "미팅", "회의록", "안건", "협업"],
      },
      {
        id: "project-management",
        title: "프로젝트 관리",
        summary: "프로젝트 관리 도구 및 프로세스 안내입니다.",
        content:
          "프로젝트 관리는 Jira 또는 Notion을 활용하며, 스프린트 단위로 운영됩니다. 매주 월요일 스프린트 플래닝, 금요일 회고를 진행하고, 데일리 스탠드업은 매일 오전 10시에 15분간 진행합니다.",
        keywords: [
          "프로젝트",
          "Jira",
          "스프린트",
          "스크럼",
          "업무관리",
          "Notion",
        ],
      },
    ],
  },
  {
    slug: "resignation",
    title: "퇴직",
    icon: "🚪",
    description: "퇴직 절차, 퇴직금, 이직 관련 안내",
    articles: [
      {
        id: "resignation-process",
        title: "퇴직 절차",
        summary: "퇴직 의사 전달부터 퇴사일까지의 절차 안내입니다.",
        content:
          "퇴직 의사는 최소 1개월 전에 직속 상사에게 전달하고, 인사팀에 퇴직원을 제출합니다. 업무 인수인계 계획을 수립하고, 퇴사일까지 인계를 완료해야 합니다. 퇴사 시 회사 장비, 법인카드, 출입카드 등을 반납합니다.",
        keywords: ["퇴직", "퇴사", "사직", "인수인계", "퇴직원"],
      },
      {
        id: "severance-pay",
        title: "퇴직금 안내",
        summary: "퇴직금 산정 기준 및 지급 절차 안내입니다.",
        content:
          "1년 이상 근무한 직원에게 퇴직금이 지급됩니다. 퇴직금은 퇴직 전 3개월 평균임금 × 근속연수로 산정되며, 퇴직일로부터 14일 이내에 지정 계좌로 지급됩니다. DC형 퇴직연금 가입자는 퇴직연금 운용사에서 수령합니다.",
        keywords: ["퇴직금", "퇴직연금", "정산", "급여", "DC형"],
      },
    ],
  },
  {
    slug: "policy-benefits",
    title: "사내규정 및 복지제도",
    icon: "🎁",
    description: "취업규칙, 복리후생, 각종 지원 제도 안내",
    articles: [
      {
        id: "welfare-benefits",
        title: "복리후생 제도",
        summary: "바른컴퍼니의 복리후생 제도 총정리입니다.",
        content:
          "4대 보험 가입, 연차 휴가, 경조사 지원, 건강검진(연 1회), 자기개발비 지원(연 100만원), 점심 식대 지원, 명절 선물 등의 복리후생이 제공됩니다. 자세한 내용은 사내 복지 포털에서 확인하세요.",
        keywords: [
          "복리후생",
          "복지",
          "건강검진",
          "식대",
          "지원",
          "4대보험",
        ],
      },
      {
        id: "work-rules",
        title: "취업규칙 안내",
        summary: "바른컴퍼니 취업규칙의 주요 내용 안내입니다.",
        content:
          "취업규칙은 근로조건, 복무규율, 인사, 급여, 상벌 등에 관한 기본 사항을 규정합니다. 전문은 사내 포털에서 열람 가능하며, 변경 시 전 직원에게 공지됩니다. 궁금한 사항은 인사팀에 문의해 주세요.",
        keywords: ["취업규칙", "규정", "복무", "상벌", "근로조건"],
      },
      {
        id: "congrats-condolences",
        title: "경조사 지원",
        summary: "경조사 발생 시 회사 지원 내용 안내입니다.",
        content:
          "경조사 발생 시 경조금과 경조 휴가가 지원됩니다. 본인 결혼 축의금 및 5일 휴가, 자녀 출생 축하금 및 출산휴가, 부모/배우자 사망 시 조의금 및 5일 휴가 등이 제공됩니다. 인사팀에 경조사 신고서를 제출해 주세요.",
        keywords: ["경조사", "축의금", "조의금", "경조금", "지원"],
      },
    ],
  },
];

export function searchArticles(query: string): (Article & { categorySlug: string; categoryTitle: string })[] {
  const normalizedQuery = query.toLowerCase().trim();
  if (!normalizedQuery) return [];

  const results: (Article & { categorySlug: string; categoryTitle: string })[] = [];

  for (const category of categories) {
    for (const article of category.articles) {
      const matchesKeyword = article.keywords.some((k) =>
        k.toLowerCase().includes(normalizedQuery)
      );
      const matchesTitle = article.title.toLowerCase().includes(normalizedQuery);
      const matchesSummary = article.summary.toLowerCase().includes(normalizedQuery);
      const matchesContent = article.content.toLowerCase().includes(normalizedQuery);

      if (matchesKeyword || matchesTitle || matchesSummary || matchesContent) {
        results.push({
          ...article,
          categorySlug: category.slug,
          categoryTitle: category.title,
        });
      }
    }
  }

  return results;
}
