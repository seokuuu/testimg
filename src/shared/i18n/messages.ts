export type Lang = 'en' | 'ko'

export type Messages = {
  title: string
  subtitle: string
  modeResolution: string
  modeFilesize: string
  resolution: string
  widthPx: string
  heightPx: string
  manualInput: string
  recommended: string
  fileSize: string
  sizeMB: string
  sizeRange: string
  format: string
  generate: string
  generating: string
  preview: string
  previewPlaceholder: string
  done: string
  errorResolution: string
  errorSizeRange: string
  errorSizeNum: string
  adjusting: string
  scalingUp: string
  finetuning: string
  maxReached: string
  selectPreset: string
  close: string
  searchPreset: string
  showInfo: string
  decimalNote: string
  feedbackButton: string
  feedbackTitle: string
  feedbackClose: string
  feedbackThankYou: string
  feedbackSentSuccess: string
  feedbackTypeLabel: string
  feedbackTypeBug: string
  feedbackTypeFeature: string
  feedbackTypeOther: string
  feedbackMessageLabel: string
  feedbackMessageRequired: string
  feedbackMessagePlaceholder: string
  feedbackEmailLabel: string
  feedbackEmailOptional: string
  feedbackErrorSend: string
  feedbackCancel: string
  feedbackSending: string
  feedbackSubmit: string
  footerAuthor: string
  errorMaxResolution: string
  inAppBrowserTitle: string
  inAppBrowserNotice: string
  memoLabel: string
  memoPlaceholder: string
  errorGeneric: string
  noResults: string
  githubRepoDesc: string
  githubProfileDesc: string
  privacyPolicy: string
}

export const MESSAGES: Record<Lang, Messages> = {
  en: {
    title: 'TestImg',
    subtitle: 'Test images at the exact resolution or file size you need',
    modeResolution: 'By resolution',
    modeFilesize: 'By file size',
    resolution: 'Resolution',
    widthPx: 'Width (px)',
    heightPx: 'Height (px)',
    manualInput: 'Custom',
    recommended: 'Presets',
    fileSize: 'File size',
    sizeMB: 'Target size',
    sizeRange: '1–20 MB',
    format: 'Format',
    generate: 'Generate and download',
    generating: 'Generating…',
    preview: 'Preview',
    previewPlaceholder: 'Preview will appear here',
    done: 'Downloaded',
    errorResolution: 'Please enter a valid resolution.',
    errorSizeRange: 'File size must be between 1 MB and 20 MB.',
    errorSizeNum: 'Please enter a valid file size.',
    adjusting: 'Adjusting size…',
    scalingUp: 'Scaling resolution…',
    finetuning: 'Fine-tuning…',
    maxReached: 'Max reachable size',
    selectPreset: 'Choose a preset',
    close: 'Close',
    searchPreset: 'Search',
    showInfo: 'Print resolution and size on the image',
    decimalNote: 'The output may differ from the target by a fraction of a megabyte.',
    feedbackButton: 'Feedback',
    feedbackTitle: 'Send feedback',
    feedbackClose: 'Close',
    feedbackThankYou: 'Feedback sent',
    feedbackSentSuccess: 'Thanks for taking the time to write it.',
    feedbackTypeLabel: 'Type',
    feedbackTypeBug: 'Bug report',
    feedbackTypeFeature: 'Feature request',
    feedbackTypeOther: 'Other',
    feedbackMessageLabel: 'Message',
    feedbackMessageRequired: '(required)',
    feedbackMessagePlaceholder: 'What happened, or what would help',
    feedbackEmailLabel: 'Email',
    feedbackEmailOptional: '(optional, for a reply)',
    feedbackErrorSend: 'Failed to send. Please try again later.',
    feedbackCancel: 'Cancel',
    feedbackSending: 'Sending…',
    feedbackSubmit: 'Submit',
    footerAuthor: 'Jang Seokwon',
    errorMaxResolution: 'Max resolution is 8000px',
    inAppBrowserTitle: 'Download not available',
    inAppBrowserNotice: 'Downloads are not supported in this in-app browser.\nTap the ⋯ menu and choose "Open in browser".',
    memoLabel: 'Memo',
    memoPlaceholder: 'Printed below the size info',
    errorGeneric: 'Something went wrong. Please try again.',
    noResults: 'No matching presets',
    githubRepoDesc: 'TestImg source code',
    githubProfileDesc: 'Developer profile',
    privacyPolicy: 'Privacy policy',
  },
  ko: {
    title: 'TestImg',
    subtitle: '필요한 해상도나 용량에 정확히 맞춘 테스트 이미지를 만듭니다',
    modeResolution: '해상도 기준',
    modeFilesize: '용량 기준',
    resolution: '해상도',
    widthPx: '너비 (px)',
    heightPx: '높이 (px)',
    manualInput: '직접 입력',
    recommended: '추천 해상도',
    fileSize: '파일 크기',
    sizeMB: '목표 용량',
    sizeRange: '1–20 MB',
    format: '형식',
    generate: '생성 후 다운로드',
    generating: '생성 중…',
    preview: '미리보기',
    previewPlaceholder: '미리보기가 여기에 표시됩니다',
    done: '다운로드 완료',
    errorResolution: '해상도를 올바르게 입력해주세요.',
    errorSizeRange: '파일 크기는 1MB ~ 20MB 사이로 입력해주세요.',
    errorSizeNum: '파일 크기를 올바르게 입력해주세요.',
    adjusting: '크기 조정 중…',
    scalingUp: '해상도 스케일업 중…',
    finetuning: '미세 조정 중…',
    maxReached: '최대 생성 가능 크기',
    selectPreset: '추천 해상도 선택',
    close: '닫기',
    searchPreset: '검색',
    showInfo: '이미지에 해상도와 용량 표시',
    decimalNote: '실제 용량은 목표와 소수점 단위로 차이가 날 수 있습니다.',
    feedbackButton: '피드백',
    feedbackTitle: '피드백 보내기',
    feedbackClose: '닫기',
    feedbackThankYou: '피드백을 보냈습니다',
    feedbackSentSuccess: '시간 내어 남겨주셔서 감사합니다.',
    feedbackTypeLabel: '유형',
    feedbackTypeBug: '버그 신고',
    feedbackTypeFeature: '기능 제안',
    feedbackTypeOther: '기타',
    feedbackMessageLabel: '내용',
    feedbackMessageRequired: '(필수)',
    feedbackMessagePlaceholder: '겪은 문제나 원하는 기능을 적어주세요',
    feedbackEmailLabel: '이메일',
    feedbackEmailOptional: '(선택, 답변 받을 주소)',
    feedbackErrorSend: '전송에 실패했습니다. 잠시 후 다시 시도해주세요.',
    feedbackCancel: '취소',
    feedbackSending: '전송 중…',
    feedbackSubmit: '제출',
    footerAuthor: '장석원',
    errorMaxResolution: '최대 해상도는 8000px입니다',
    inAppBrowserTitle: '다운로드 불가',
    inAppBrowserNotice: '앱 내 브라우저에서는 다운로드가 지원되지 않습니다.\n⋯ 메뉴에서 "외부 브라우저로 열기"를 선택해주세요.',
    memoLabel: '메모',
    memoPlaceholder: '해상도 정보 아래에 함께 표시됩니다',
    errorGeneric: '생성 중 문제가 발생했습니다. 다시 시도해주세요.',
    noResults: '일치하는 해상도가 없습니다',
    githubRepoDesc: 'TestImg 프로젝트 저장소',
    githubProfileDesc: '개발자 프로필',
    privacyPolicy: '개인정보처리방침',
  },
}
