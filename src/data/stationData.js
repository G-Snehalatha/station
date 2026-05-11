export const STATIONS = [
  { id: 'QA', v: 146 },
  { id: 'FM', v: 147 },
  { id: 'BT', v: 150 },
  { id: 'HX', v: 160 },
  { id: 'DP', v: 148 },
  { id: 'AK', v: 140 },
  { id: 'RC', v: 149 },
  { id: 'LM', v: 153 },
  { id: 'ZF', v: 160 },
  { id: 'KN', v: 153 },
  { id: 'PE', v: 149 },
  { id: 'CU', v: 152 },
  { id: 'SJ', v: 157 },
  { id: 'VG', v: 157 },
];

export const SORTED = [
  { id: 'AK', v: 140 },
  { id: 'QA', v: 146 },
  { id: 'FM', v: 147 },
  { id: 'DP', v: 148 },
  { id: 'RC', v: 149 },
  { id: 'PE', v: 149 },
  { id: 'BT', v: 150 },
  { id: 'CU', v: 152 },
  { id: 'LM', v: 153 },
  { id: 'KN', v: 153 },
  { id: 'SJ', v: 157 },
  { id: 'VG', v: 157 },
  { id: 'HX', v: 160 },
  { id: 'ZF', v: 160 },
];

export const INVERSION_COUNT = 25;

export const ASCII_CALC = {
  QA: '81+65',
  FM: '70+77',
  BT: '66+84',
  HX: '72+88',
  DP: '68+80',
  AK: '65+75',
  RC: '82+67',
  LM: '76+77',
  ZF: '90+70',
  KN: '75+78',
  PE: '80+69',
  CU: '67+85',
  SJ: '83+74',
  VG: '86+71',
};

export const TERMINAL_LINES = [
  { t: 'prompt', p: 'sys', c: 'initializing solution engine...' },
  { t: 'out', p: '>', c: 'Loading station registry: 14 stations found' },
  { t: 'out', p: '>', c: 'Running ASCII conversion protocol...' },
  { t: 'out', p: '>', c: 'AK=140 | QA=146 | FM=147 | DP=148 | RC=149 | PE=149' },
  { t: 'out', p: '>', c: 'BT=150 | CU=152 | LM=153 | KN=153 | SJ=157 | VG=157' },
  { t: 'out', p: '>', c: 'HX=160 | ZF=160' },
  { t: 'prompt', p: 'sys', c: 'applying merge sort algorithm...' },
  { t: 'out', p: '>', c: 'Divide: [QA,FM,BT,HX,DP,AK,RC] | [LM,ZF,KN,PE,CU,SJ,VG]' },
  { t: 'out', p: '>', c: 'Merge step: counting inversions during merge...' },
  { t: 'err', p: '!', c: 'Inversions detected: 25' },
  { t: 'out', p: '>', c: 'Sorted order restored. Registry recovery: COMPLETE' },
  { t: 'prompt', p: 'sys', c: 'synchronization successful ✓' },
];

export const MERGE_LEVELS = [
  { label: 'Original Input', groups: ['QA,FM,BT,HX,DP,AK,RC,LM,ZF,KN,PE,CU,SJ,VG'] },
  { label: 'Divide: Level 1', groups: ['QA,FM,BT,HX,DP,AK,RC', 'LM,ZF,KN,PE,CU,SJ,VG'] },
  { label: 'Divide: Level 2', groups: ['QA,FM,BT', 'HX,DP,AK,RC', 'LM,ZF,KN', 'PE,CU,SJ,VG'] },
  { label: 'Divide: Level 3', groups: ['QA,FM', 'BT', 'HX,DP', 'AK,RC', 'LM,ZF', 'KN', 'PE,CU', 'SJ,VG'] },
  { label: 'Base cases (single elements)', groups: ['QA', 'FM', 'BT', 'HX', 'DP', 'AK', 'RC', 'LM', 'ZF', 'KN', 'PE', 'CU', 'SJ', 'VG'] },
  { label: 'Merge: Level 1', groups: ['FM,QA', 'BT', 'DP,HX', 'AK,RC', 'LM,ZF', 'KN', 'CU,PE', 'SJ,VG'] },
  { label: 'Merge: Level 2', groups: ['BT,FM,QA', 'AK,DP,HX,RC', 'KN,LM,ZF', 'CU,PE,SJ,VG'] },
  { label: 'Merge: Level 3', groups: ['AK,BT,DP,FM,HX,QA,RC', 'CU,KN,LM,PE,SJ,VG,ZF'] },
  { label: 'Final Sorted Output', groups: ['AK,QA,FM,DP,RC,PE,BT,CU,LM,KN,SJ,VG,HX,ZF'] },
];

export const LOADING_MESSAGES = [
  'Booting core modules...',
  'Connecting to station registry...',
  'Verifying signal integrity...',
  'Loading ASCII decoder...',
  'Initializing merge sort engine...',
  'Calculating inversions...',
  'Synchronization almost complete...',
  'System ready.',
];

export const PARTICLE_COLORS = ['#00F5FF', '#7B2FF7', '#FF4D9D', '#00D9FF', '#FFD700'];
