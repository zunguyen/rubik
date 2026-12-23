function createCfopMethod(beginnerSteps) {
  const beginner = id => beginnerSteps.find(step => step.id === id);
  const example = (id, label, setup, steps, formula, result, tip, groups) =>
    toCase(id, label, setup, steps, formula, fromEnd(formula), result, tip, formula, groups);
  const lesson = (id, short, title, recognition, goal, done, cases) =>
    ({ id, short, title, recognition, goal: [goal, done], cases });
  const sune = "R U R' U R U2 R'";
  const antisune = "R U2 R' U' R U' R'";
  const cycleRight = "R U' R U R U R U' R' U' R2";
  const cycleLeft = inverse(cycleRight).join(' ');
  // spot: how to turn the start state into the recognition view, and which corners to outline there.
  const yellow = (id, label, setup, formula, spot) => ({ ...example(id, label, setup, [
    'Đếm số góc vàng ở mặt trên (U): 0, 1 hay 2. Không tính dấu cộng.',
    'Xoay tầng trên cho giống hình, giữ nguyên cách cầm, rồi làm đủ công thức một lượt.'
  ], formula, 'Mặt trên (U) đã vàng kín. Các mặt bên có thể còn lệch màu, bước 5 sẽ sửa.',
  'Nếu mặt trên (U) đã vàng kín từ đầu, sang luôn bước 5.'), spot });
  const cornerSwap = (id, label, setup, formula, actions) => example(id, label, setup, [
    ...actions,
    'Làm đủ công thức một lượt.',
    'Xoay tầng trên (U) đến khi 2 ô ở hai đầu hàng trên trùng màu ô tâm, ở cả 4 mặt bên.'
  ], formula, 'Bốn góc đã đúng chỗ. Nếu ô giữa hàng trên còn lệch màu, sang bước 6.',
  'Mặt bên nào cũng có 2 ô hai đầu cùng màu? Không cần công thức. Chỉ xoay tầng trên (U) cho khớp ô tâm rồi sang bước 6.');
  const edgeSwap = (id, label, setup, formula, groups) => example(id, label, setup, [
    'Nếu các góc chưa khớp ô tâm ở mặt bên, xoay tầng trên (U) cho khớp trước. Sau đó không xoay riêng tầng trên nữa.',
    'Ở mỗi mặt bên, so ô giữa hàng trên với ô tâm ngay bên dưới. Cùng màu nghĩa là viên cạnh đó đã đúng chỗ.',
    id === 'pll-h' ? 'Mặt nào quay về phía bạn cũng được. Làm đủ công thức một lượt.'
      : id === 'pll-z' ? 'Xoay cả khối đến khi ô giữa hàng trên của mặt trước (F) trùng màu ô tâm bên phải (R). Rồi làm đủ công thức một lượt.'
      : 'Xoay cả khối để đưa mặt duy nhất đã khớp ra phía sau (B). Rồi làm đủ công thức một lượt.'
  ], formula, 'Cả 6 mặt đều một màu. Bạn đã giải xong!',
  'Nếu xoay tầng trên (U) xong mà mọi ô đều khớp, bạn đã giải xong, không cần công thức.', groups);

  return {
    id: 'cfop',
    name: 'Cách 2 · CFOP nhập môn',
    start: 'f2l',
    steps: [
      beginner('intro'),
      {
        ...beginner('white-cross'),
        title: 'Tạo dấu cộng trắng',
        overview: 'Tìm 4 viên cạnh có màu trắng. Màu còn lại của mỗi viên cho biết nó phải nằm dưới ô tâm nào. Nếu chưa quen đưa thẳng xuống đáy, cứ dùng cách bông hoa.',
        referenceSummary: 'Bốn viên cạnh trắng tạo dấu cộng quanh ô tâm trắng. Màu ở mặt bên của mỗi viên trùng với ô tâm ngay trên nó.',
        cases: [
          ...beginner('white-cross').cases,
          toCase('cross-goal', 'Thập trắng đã khớp', 'Kéo khối để nhìn mặt dưới (D): 4 ô trắng nằm quanh ô tâm trắng. Rồi nhìn từng mặt bên: ô ngay dưới ô tâm phải cùng màu với ô tâm.', [], '', whiteCornerGoal,
            'Khi cầm mặt trắng ở dưới, ô ngay dưới mỗi ô tâm ở mặt bên cùng màu với ô tâm đó.', '', '')
        ]
      },
      lesson('f2l', 'F2L · Ghép góc và cạnh', 'F2L · Ghép góc và cạnh',
        'Tìm viên góc có màu trắng, rồi tìm viên cạnh có cùng 2 màu còn lại. Xem ô trắng nằm ở mặt nào, rồi so 2 ô ở mặt trên (U).',
        'Ghép viên góc trắng với viên cạnh có cùng 2 màu còn lại, rồi đưa cả cặp vào khe giữa 2 ô tâm cùng màu.',
        'Hai hàng dưới của mỗi mặt bên cùng màu với ô tâm. Mặt trắng kín.', createF2LCases()),
      beginner('yellow-cross'),
      lesson('cfop-oll', 'Làm kín mặt vàng', 'Làm kín mặt vàng · 2-Look OLL',
        'Đã có dấu cộng vàng. Đếm số góc vàng ở mặt trên (U), rồi xem ô vàng của các góc còn lại nằm ở mặt bên nào.',
        'Xoay bốn viên góc để cả mặt trên (U) thành màu vàng.',
        'Cả 9 ô ở mặt trên (U) đều vàng. Các mặt bên có thể vẫn lệch màu.', [
          yellow('oll-h', '0 góc vàng · 2 mặt bên có cặp vàng', 'Mặt trên (U) không có góc vàng nào. Có 2 mặt bên đối diện nhau, mỗi mặt có 2 góc vàng. Xoay tầng trên để đưa 2 cặp góc vàng đó về mặt trước (F) và mặt sau (B), rồi làm công thức.', "F R U R' U' R U R' U' R U R' U' F'", { turn: '', look: [] }),
          yellow('oll-pi', '0 góc vàng · 1 mặt bên có cặp vàng', 'Mặt trên (U) không có góc vàng nào. Chỉ 1 mặt bên có 2 góc vàng. Xoay tầng trên để đưa cặp góc vàng đó về mặt trái (L), rồi làm công thức.', sune + " U' " + sune, { turn: '', look: [] }),
          yellow('sune', '1 góc vàng · Sune', 'Mặt trên (U) có 1 góc vàng. Xoay tầng trên để đưa nó về góc trước trái (gần bạn, bên tay trái). Nhìn góc trước phải: ô vàng nằm ở mặt trước (F) thì làm công thức này. Nằm ở mặt phải (R) thì chọn Anti-Sune.', sune, { turn: '', look: [[1, 1, 1]] }),
          yellow('antisune', '1 góc vàng · Anti-Sune', 'Mặt trên (U) có 1 góc vàng. Xoay tầng trên để đưa nó về góc trước trái (gần bạn, bên tay trái). Nhìn góc trước phải: ô vàng nằm ở mặt phải (R) là đúng tình huống này. Xoay U2 cho giống hình dưới, rồi làm công thức.', antisune, { turn: 'U2', look: [[1, 1, 1]] }),
          yellow('oll-diagonal', '2 góc vàng · nằm chéo nhau', 'Mặt trên (U) có 2 góc vàng nằm chéo nhau. Xoay tầng trên để đưa chúng về góc trước phải và góc sau trái. Nhìn góc trước trái: ô vàng nằm ở mặt trước (F) thì làm công thức. Nằm ở mặt trái (L) thì xoay U2 trước, rồi mới làm.', sune + ' U2 ' + antisune, { turn: '', look: [] }),
          yellow('oll-u', '2 góc vàng · cạnh nhau, còn lại ở mặt trước', 'Mặt trên (U) có 2 góc vàng nằm cạnh nhau. Xoay tầng trên để đưa chúng ra phía sau. Nhìn 2 góc gần bạn: cả 2 ô vàng nằm ở mặt trước (F) thì làm công thức này.', sune + ' U ' + antisune, { turn: '', look: [[1, 1, 1], [-1, 1, 1]] }),
          yellow('oll-t', '2 góc vàng · cạnh nhau, còn lại ở hai bên', 'Mặt trên (U) có 2 góc vàng nằm cạnh nhau. Xoay tầng trên để đưa chúng ra phía sau. Nhìn 2 góc gần bạn: 1 ô vàng nằm ở mặt trái (L), 1 ô nằm ở mặt phải (R) là đúng tình huống này. Xoay U cho giống hình dưới, rồi làm công thức.', sune + " U' " + antisune, { turn: "U'", look: [[1, 1, 1], [-1, 1, 1]] })
        ]),
      lesson('cfop-pll-corners', 'Xếp bốn góc tầng trên', 'Xếp bốn góc về đúng mặt bên · PLL',
        'Mặt vàng đã kín. Ở mỗi mặt bên, so 2 ô ở hai đầu hàng trên xem có cùng màu không. Cặp cùng màu gọi là Headlights (đèn pha).',
        'Đưa bốn viên góc về đúng chỗ mà mặt trên (U) vẫn vàng kín.',
        'Ở mỗi mặt bên, 2 ô ở hai đầu hàng trên cùng màu với ô tâm. Ô nằm giữa chúng có thể vẫn lệch.', [
          cornerSwap('pll-adjacent', 'Có hai ô góc cùng màu · T-perm', 'Tìm mặt bên có 2 ô ở hai đầu hàng trên cùng màu với nhau. Xoay cả khối để đưa mặt đó về bên trái (L), mặt vàng vẫn ở trên. Rồi làm công thức. Hai ô này chưa cần trùng màu ô tâm.', "R U R' U' R' F R2 U' R' U' R U R' F'", [
            'Tìm mặt bên có 2 ô ở hai đầu hàng trên cùng màu.',
            'Xoay cả khối để đưa mặt đó về bên trái (L).'
          ]),
          cornerSwap('pll-diagonal', 'Không có cặp ô góc cùng màu · Y-perm', 'Xem đủ 4 mặt bên mà không mặt nào có 2 ô ở hai đầu hàng trên cùng màu. Cầm mặt vàng ở trên, mặt nào quay về phía bạn cũng được. Rồi làm công thức.', "F R U' R' U' R U R' F' R U R' U' R' F R F'", [
            'Cầm mặt vàng ở trên, mặt nào quay về phía bạn cũng được.'
          ])
        ]),
      lesson('cfop-pll-edges', 'Xếp bốn cạnh và hoàn tất', 'Xếp các cạnh tầng trên · PLL',
        'Mặt vàng đã kín và bốn góc đã khớp màu. Giờ chỉ nhìn ô giữa hàng trên của mỗi mặt bên.',
        'Đưa bốn viên cạnh ở tầng trên (U) về đúng mặt bên.',
        'Cả 6 mặt đều một màu.', [
          edgeSwap('pll-ua', 'Một cạnh đúng · mặt trước cần sang phải', 'Tìm mặt bên duy nhất có ô giữa hàng trên trùng màu ô tâm. Xoay cả khối để đưa mặt đó ra phía sau (B). Rồi nhìn ô giữa hàng trên của mặt trước (F): trùng màu ô tâm bên phải (R) thì làm công thức này, trùng màu ô tâm bên trái (L) thì chọn mặt trước cần sang trái. Trong hình, ô đó màu đỏ, trùng ô tâm bên phải.', cycleRight),
          edgeSwap('pll-ub', 'Một cạnh đúng · mặt trước cần sang trái', 'Tìm mặt bên duy nhất có ô giữa hàng trên trùng màu ô tâm. Xoay cả khối để đưa mặt đó ra phía sau (B). Rồi nhìn ô giữa hàng trên của mặt trước (F): trùng màu ô tâm bên trái (L) thì làm công thức này, trùng màu ô tâm bên phải (R) thì chọn mặt trước cần sang phải. Trong hình, ô đó màu cam, trùng ô tâm bên trái.', cycleLeft),
          edgeSwap('pll-h', 'Bốn cạnh lệch · đổi chỗ đối diện', 'Không mặt bên nào có ô giữa hàng trên trùng màu ô tâm. Nhìn mặt trước (F): ô giữa hàng trên trùng màu ô tâm phía sau (B) thì làm công thức này. Mặt nào quay về phía bạn cũng được, miễn mặt vàng ở trên.', cycleRight + ' U ' + cycleRight + " U'",
            [{ at: 0, label: 'Đổi cạnh lượt 1' }, { at: 11, label: 'Xoay tầng trên' }, { at: 12, label: 'Đổi cạnh lượt 2' }, { at: 23, label: 'Xoay tầng trên về lại' }]),
          edgeSwap('pll-z', 'Bốn cạnh lệch · đổi chỗ liền nhau', 'Không mặt bên nào có ô giữa hàng trên trùng màu ô tâm. Nhìn mặt trước (F): ô giữa hàng trên trùng màu ô tâm bên phải (R) thì làm công thức này. Nếu nó trùng ô tâm bên trái (L), xoay cả khối để đưa mặt trái ra trước, rồi mới làm.', cycleRight + " U' " + cycleRight + ' U',
            [{ at: 0, label: 'Đổi cạnh lượt 1' }, { at: 11, label: 'Xoay tầng trên' }, { at: 12, label: 'Đổi cạnh lượt 2' }, { at: 23, label: 'Xoay tầng trên về lại' }])
        ])
    ]
  };
}

const F2L_FACING = {
  right: 'Ở mặt phải',
  front: 'Ở mặt trước',
  up: 'Ở mặt trên',
  other: 'Thế khác'
};

const F2L_PATTERNS = {
  different: {
    title: 'Hai ô ở mặt trên khác màu',
    rule: 'Nhìn ô ở mặt trên (U) của viên cạnh. Viên góc cũng có màu đó, nằm ở mặt bên. Đưa ô đó lên sát viên cạnh là ghép xong.'
  },
  same: {
    title: 'Hai ô ở mặt trên cùng màu',
    rule: 'Đưa viên góc xuống dưới để giấu tạm. Dời viên cạnh tới sát chỗ viên góc sẽ trở lên, rồi đưa viên góc lên lại.'
  },
  up: {
    title: 'Ô trắng ở mặt trên',
    rule: 'Nhìn màu ở mặt bên của viên cạnh, đưa nó tới ngay trên ô tâm cùng màu. Giấu viên cạnh xuống dưới, rồi đưa viên góc tới ngay trên nó.'
  },
  prepare: {
    title: 'Viên bị kẹt hoặc dính sai',
    rule: 'Đưa hai viên lên tầng trên (U) và tách chúng ra. Rồi xem lại ô trắng và so 2 ô ở mặt trên.'
  },
  left: {
    title: 'Khe ở bên trái',
    rule: 'Làm giống mẫu bên phải nhưng soi gương: dùng mặt trái (L) thay cho mặt phải (R).'
  }
};

function describeF2LStart(state, slot) {
  const left=slot==='left', colors=left?['G','O']:['G','R'], side=left?'trái':'phải';
  const names={G:'xanh lá',R:'đỏ',O:'cam',B:'xanh dương',W:'trắng',Y:'vàng'};
  const dirs={'0,1,0':'ở mặt trên','0,-1,0':'ở mặt dưới','1,0,0':'ở mặt phải','-1,0,0':'ở mặt trái','0,0,1':'ở mặt trước','0,0,-1':'ở mặt sau'};
  const layer=p=>p[1]===1?'tầng trên':p[1]===-1?'tầng dưới':'tầng giữa';
  const pos=(p,kind)=>[kind,p[2]===1?'trước':p[2]===-1?'sau':'',p[0]===1?'phải':p[0]===-1?'trái':''].filter(Boolean).join(' ')+' của '+layer(p);
  const points=[...new Map(state.map(k=>[k.p.join(','),k.p])).values()];
  const find=n=>points.map(p=>({p,tiles:cubie(state,p)})).find(x=>x.tiles.length===n&&colors.every(c=>x.tiles.some(t=>t.c===c))&&(n===2||x.tiles.some(t=>t.c==='W')));
  const co=find(3),ed=find(2),ct=co.tiles.find(t=>t.n[1]===1),et=ed.tiles.find(t=>t.n[1]===1);
  const cmp=ct&&et&&ct.c!=='W'?' Hai ô ở mặt trên '+(ct.c===et.c?'cùng':'khác')+' màu.':'';
  return 'Cầm mặt trắng ở dưới, mặt vàng ở trên. Chọn một viên góc có màu trắng, rồi tìm viên cạnh có cùng 2 màu còn lại. Xoay cả khối để 2 ô tâm mang 2 màu đó nằm ở mặt trước (F) và mặt '+side+(left?' (L)':' (R)')+'. Khe giữa chúng là chỗ cần lắp.'
    +' Trong hình: ô tâm trước màu xanh lá, ô tâm '+side+' màu '+names[colors[1]]+'. Viên góc ở '+pos(co.p,'góc')+', ô trắng '+dirs[co.tiles.find(t=>t.c==='W').n.join(',')]+'. Viên cạnh ở '+pos(ed.p,ed.p[1]===0?'khe':'mép')+', '+ed.tiles.map(t=>'ô '+names[t.c]+' '+dirs[t.n.join(',')]).join(', ')+'.'+cmp
    +' Khối của bạn có thể khác màu: thay xanh lá bằng màu ô tâm trước, thay '+names[colors[1]]+' bằng màu ô tâm '+side+'.'+(co.p[1]===1||ed.p[1]===1?' Vị trí chưa giống thì xoay tầng trên (U). Xoay đủ một vòng vẫn không giống thì chọn tình huống khác.':'');
}

function createF2LCases() {
  // Each cue describes the decision BEFORE a move. The split also controls autoplay.
  function sample(id, facing, pattern, label, pair, insert, cues, options = {}) {
    const moves = pair + ' ' + insert;
    const pairedAt = split(pair).length;
    const left = pattern === 'left';
    const groups = [{ at: 0, label: options.first || 'Ghép' }];
    if (options.readyAt) groups.push({ at: options.readyAt, label: 'Ghép' });
    groups.push({ at: pairedAt, label: 'Lắp' });
    const result = 'Cặp đã vào khe: ô trắng nằm ở mặt dưới (D), 2 màu bên trùng với ô tâm trước và ô tâm '+(left?'trái':'phải')+'. Dấu cộng trắng và các khe đã lắp vẫn nguyên.';
    return {
      ...toCase(id, label, describeF2LStart(fromEnd(moves), left?'left':'right'), cues, moves, fromEnd(moves), result, 'Nếu kết quả bị sai, làm lại và dừng ở lúc vừa ghép xong. Hai viên phải nằm sát nhau, 2 màu chung liền nhau. Chưa được thì xem lại cách cầm.', moves, groups),
      facing, pattern, cues, pairedAt, slot: left ? 'left' : 'right',
      readyAt: options.readyAt, target: options.target
    };
  }

  const rightFinish = [
    'Hai ô xanh lá đã sát nhau ở mép sau. U đưa cả cặp từ mép sau sang mép phải.',
    'R′ hạ cả cặp xuống khe giữa ô tâm xanh lá và ô tâm đỏ.'
  ];
  const frontFinish = [
    'Hai ô đỏ đã sát nhau ở mép trái. U′ đưa cả cặp ra trước.',
    'F hạ cặp xuống, ô trắng về mặt dưới (D).'
  ];
  const insertRight = [
    'Hai ô xanh lá đã sát nhau trên đỉnh, dọc mép phải. U đưa cặp ra khỏi mặt phải (R).',
    'R mở chỗ cho cả cặp. Hai viên vẫn ở mép trước.',
    'U′ đưa cặp trở lại mặt phải (R).',
    'R′ hạ cả cặp xuống. Ô trắng về mặt dưới (D).'
  ];
  const insertFront = [
    'Hai ô đỏ kề nhau trên đỉnh, hai ô xanh lá kề nhau phía trước. U′ đưa cả cặp sang phải.',
    'F′ mở chỗ phía trước. Hai viên vẫn ở mép phải.',
    'U đưa cặp về mép trước.',
    'F hạ cả cặp xuống. Ô trắng về mặt dưới (D).'
  ];

  function sameRight(back) {
    return sample(back ? 'f2l-side-same-back' : 'f2l-side-same-left', 'right', 'same',
      back ? 'Cạnh ở sau' : 'Cạnh ở trái', back ? "U F' U2 F" : "U F' U' F", "U F' U2 F", [
        'Hai ô ở mặt trên (U) đều đỏ. U đưa góc sang trước trái, để nước sau mặt trước (F) giấu nó đi.',
        'F′ hạ góc xuống dưới bên trái. Cạnh ở ngoài mặt trước (F) nên đứng yên.',
        back ? 'Góc sẽ lên ở trước trái. Cạnh ở mép phải, cách mép trái nửa vòng. Xoay U2.'
             : 'Góc sẽ lên ở trước trái. Cạnh ở mép sau, đi một nấc sang trái bằng U′.',
        'F trả góc lên. Cạnh ở mép trái đứng yên để đón góc.',
        'Hai ô đỏ kề nhau ở mép trái. U đẩy cả cặp ra phía sau.',
        'F′ mở chỗ phía trước trong khi cặp ở phía sau.',
        'U2 đưa cả cặp từ sau ra trước.',
        'F hạ cặp xuống khe giữa ô tâm xanh lá và ô tâm đỏ.'
      ], { first: 'Giấu góc', target: [-1, 1, 0] });
  }

  function sameFront(back) {
    return sample(back ? 'f2l-front-back' : 'f2l-front-left', 'front', 'same',
      back ? 'Cạnh ở sau' : 'Cạnh ở trái', back ? "U' R U R'" : "U' R U2 R'", "U' R U2 R'", [
        'Hai ô ở mặt trên (U) đều xanh lá. U′ đưa góc ra sau phải, để nước sau mặt phải (R) giấu nó đi.',
        'R hạ góc xuống dưới ở sau phải. Cạnh nằm ngoài mặt phải (R) nên đứng yên.',
        back ? 'Góc sẽ lên ở sau phải. Cạnh ở mép trái, đi một nấc ra sau bằng U.'
             : 'Góc sẽ lên ở sau phải. Cạnh đang ở trước, cách mép sau nửa vòng. Xoay U2.',
        'R′ đưa góc lên sát cạnh. Cạnh ở mép sau đứng yên.',
        'Hai ô xanh lá sát nhau ở mép sau. U′ đưa cả cặp sang trái.',
        'R mở chỗ bên phải trong khi cặp ở bên trái.',
        'U2 đưa cả cặp từ trái sang phải.',
        'R′ hạ cặp xuống khe giữa ô tâm xanh lá và ô tâm đỏ.'
      ], { first: 'Giấu góc', target: [0, 1, -1] });
  }

  const liftGreen = 'Cạnh có ô xanh lá ở mặt trên (U). R đưa ô xanh lá phía trước của góc lên sát nó. Cạnh ở sau đứng yên.';
  const liftRed = 'Cạnh có ô đỏ ở mặt trên (U). F′ đưa ô đỏ bên phải của góc lên sát nó. Cạnh ở trái đứng yên.';
  const realign = [
    'Góc ở sau trái, cách chỗ trước phải nửa vòng. U2 đưa góc về ngay trên khe.',
    liftGreen, ...rightFinish
  ];
  const hideFront = [
    'F′ hạ cạnh xuống bên trái. Ô xanh lá vẫn ở mặt trước.',
    'Cạnh ở trước trái, góc ở sau phải. Xoay U2 để góc đứng ngay trên cạnh.',
    'Nhìn hai ô xanh lá xếp dọc ở mặt trước (F). F đưa cả hai lên cùng nhau, ô trắng chuyển sang mặt phải (R).',
    ...insertFront
  ];

  return [
    sample('f2l-side', 'right', 'different', 'Cạnh ở sau', 'R', "U R'", [liftGreen, ...rightFinish]),
    sample('f2l-side-different-left', 'right', 'different', 'Cạnh ở trái', "U' R U R' U R", "U R'", [
      'R sẽ đưa góc ra sau, còn cạnh đang ở trái. U′ đưa góc ra sau để giấu nó trước.',
      'R giấu góc xuống dưới. Cạnh ở mép trước nên vẫn ở trên.',
      'U dời riêng cạnh từ trước sang trái. Khi đưa góc về, cạnh sẽ tới mép sau.',
      'R′ đưa góc trở lên ở sau phải.',
      'U đưa góc về trước phải, cạnh ra sau. Giờ chỉ cần một nước để ghép.',
      liftGreen, ...rightFinish
    ], { first: 'Dời cạnh', readyAt: 5 }),
    sameRight(true), sameRight(false),
    sample('f2l-front-direct', 'front', 'different', 'Cạnh ở trái', "F'", "U' F", [liftRed, ...frontFinish]),
    sample('f2l-different', 'front', 'different', 'Cạnh ở sau', "U R U R' U2 F'", "U' F", [
      'F′ sẽ đưa góc sang trái. Cạnh cần tới mép trái. U đưa cạnh từ sau sang phải để cất.',
      'R cất cạnh xuống phía sau. Góc ở trái nên vẫn ở trên.',
      'U đưa góc từ trước trái ra sau trái trong khi cạnh đứng yên.',
      'R′ trả cạnh về mép phải.',
      'U2 đưa cạnh từ phải sang trái và góc về trước phải.',
      liftRed, ...frontFinish
    ], { first: 'Dời góc', readyAt: 5 }),
    sameFront(true), sameFront(false),
    sample('f2l-up', 'up', 'up', 'Cạnh ở sau · xanh lá ở mặt trên', "U R U2 R'", "U R U' R'", [
      'Cạnh xanh lá, đỏ có ô đỏ ở bên hông. U đưa ô đỏ từ sau sang phải, ngay trên ô tâm đỏ.',
      'R cất cạnh ra sau ở tầng giữa. Góc trắng ở trái nên vẫn ở trên.',
      'Cạnh ở sau phải, góc ở trước trái. U2 đưa góc đến ngay trên cạnh.',
      'Hai ô đỏ đã xếp dọc bên phải. R′ đưa cả hai lên cùng nhau, ô trắng chuyển ra mặt trước (F).',
      ...insertRight
    ], { first: 'Cất cạnh', target: [1, 1, -1] }),
    sample('f2l-up-left', 'up', 'up', 'Cạnh ở trái · đỏ ở mặt trên', "U' F' U2 F", "U' F' U F", [
      'Cạnh có ô xanh lá ở bên hông. U′ đưa nó từ trái ra trước, ngay trên ô tâm xanh lá.',
      ...hideFront
    ], { first: 'Cất cạnh', target: [-1, 1, 1] }),
    sample('f2l-front-turn', 'up', 'up', 'Góc ở sau · cạnh ở phải', "U F' U2 F", "U' F' U F", [
      'Lần này cạnh ở phải. U đưa ô xanh lá ra trước, ngay trên ô tâm xanh lá.',
      ...hideFront
    ], { first: 'Cất cạnh', target: [-1, 1, 1] }),
    sample('f2l-trapped', 'other', 'prepare', 'Cạnh ở tầng giữa', "R U R' U2 R", "U R'", [
      'Cạnh nằm trong khe giữa ô tâm xanh lá và ô tâm đỏ. R nhấc nó lên mép phải.',
      'U đưa cạnh ra trước để nó ở ngoài mặt phải (R).',
      'R′ trả mặt phải (R) về chỗ cũ. Cạnh vẫn ở trên.',
      ...realign
    ], { first: 'Lấy cạnh lên', readyAt: 4 }),
    sample('f2l-split', 'other', 'prepare', 'Hai viên sát nhau, lệch màu', "F' U F U2 R", "U R'", [
      'Hai ô ở mặt trên (U) đều xanh lá, nhưng ở mặt trước (F) lại là trắng và đỏ nên chưa phải cặp đúng. F′ đưa cạnh xuống bên trái.',
      'U đưa góc ra sau để tách hai viên.',
      'F trả cạnh lên mép trước. Góc vẫn ở phía sau.',
      ...realign
    ], { first: 'Tách', readyAt: 4 }),
    sample('f2l-basic-join-left', 'other', 'left', 'Trắng sang trái · cạnh sau', "L'", "U' L", [
      'L′ đưa ô xanh lá ở trước lên cạnh ô xanh lá phía sau. Cạnh đứng yên.',
      'U′ đưa cả cặp từ mép sau sang mép trái.',
      'L hạ cặp xuống khe giữa ô tâm xanh lá và ô tâm cam.'
    ])
  ];
}
