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
  const yellow = (id, label, setup, formula) => example(id, label, setup, [
    'Cầm mặt vàng ở trên. Nhìn từ trên xuống, đếm số ô góc có màu vàng. Không đếm ô tâm và 4 ô của dấu cộng.',
    'Xoay tầng trên (U) cho giống mô tả của tình huống. Khi đã giống, giữ nguyên cách cầm và làm đủ công thức một lượt.'
  ], formula, 'Mặt trên đã vàng kín. Các mặt bên có thể còn lệch màu, bước 5 sẽ sửa.',
  'Nếu mặt trên đã vàng kín từ đầu, sang luôn bước 5.');
  const cornerSwap = (id, label, setup, formula) => example(id, label, setup, [
    'Cầm mặt vàng ở trên. Ở từng mặt bên, so 2 ô ở hai đầu hàng trên. Bỏ qua ô nằm giữa chúng.',
    'Cầm như mô tả của tình huống, rồi làm đủ công thức một lượt.',
    'Xoay tầng trên (U) đến khi 2 ô ở hai đầu hàng trên cùng màu với ô tâm, ở cả 4 mặt bên.'
  ], formula, 'Bốn góc đã đúng chỗ. Nếu ô giữa hàng trên còn lệch màu, sang bước 6.',
  'Nếu cả 4 mặt bên đều có 2 ô hai đầu cùng màu, không cần công thức. Chỉ xoay tầng trên (U) cho khớp ô tâm rồi sang bước 6.');
  const edgeSwap = (id, label, setup, formula, groups) => example(id, label, setup, [
    'Nếu các góc chưa khớp ô tâm ở mặt bên, xoay tầng trên (U) cho khớp trước. Sau đó không xoay riêng tầng trên nữa.',
    'Ở mỗi mặt bên, so ô giữa hàng trên với ô tâm ngay bên dưới. Cùng màu nghĩa là viên cạnh đó đã đúng chỗ.',
    'Xoay cả khối cho đúng cách cầm của tình huống, rồi làm đủ công thức một lượt.'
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
          toCase('cross-goal', 'Thập trắng đã khớp', 'Kéo khối để nhìn mặt dưới: 4 ô trắng nằm quanh ô tâm trắng. Rồi nhìn từng mặt bên: ô ngay dưới ô tâm phải cùng màu với ô tâm.', [], '', whiteCornerGoal,
            'Khi cầm mặt trắng ở dưới, ô ngay dưới mỗi ô tâm ở mặt bên cùng màu với ô tâm đó.', '', '')
        ]
      },
      lesson('f2l', 'F2L · Ghép góc và cạnh', 'F2L · Ghép góc và cạnh',
        'Tìm viên góc có màu trắng, rồi tìm viên cạnh có cùng 2 màu còn lại. Xem ô trắng nhìn về đâu, rồi so 2 ô ngửa lên.',
        'Ghép viên góc trắng với viên cạnh có cùng 2 màu còn lại, rồi đưa cả cặp vào khe giữa 2 ô tâm cùng màu.',
        'Hai hàng dưới của mỗi mặt bên cùng màu với ô tâm. Mặt trắng kín.', createF2LCases()),
      beginner('yellow-cross'),
      lesson('cfop-oll', 'Làm kín mặt vàng', 'Làm kín mặt vàng · 2-Look OLL',
        'Đã có dấu cộng vàng. Đếm số ô góc vàng ở mặt trên, rồi xem các ô vàng còn lại nhìn về đâu.',
        'Xoay bốn viên góc để cả mặt trên thành màu vàng.',
        'Cả 9 ô ở mặt trên đều vàng. Các mặt bên có thể vẫn lệch màu.', [
          yellow('sune', '1 góc vàng · Sune', 'Mặt trên có đúng 1 ô góc vàng. Xoay tầng trên (U) để ô đó nằm ở góc trước trái (gần bạn, bên tay trái). Nhìn góc trước phải: nếu ô vàng của nó nhìn về phía bạn, đây là tình huống của bạn. Nếu ô vàng nhìn sang phải, chọn Anti-Sune.', sune),
          yellow('antisune', '1 góc vàng · Anti-Sune', 'Mặt trên có đúng 1 ô góc vàng. Xoay tầng trên (U) để ô đó nằm ở góc sau phải (xa bạn, bên tay phải). Nhìn góc trước phải: nếu ô vàng của nó nhìn sang phải, đây là tình huống của bạn. Nếu không, chọn Sune.', antisune),
          yellow('oll-h', '0 góc vàng · hai cặp đối diện', 'Mặt trên không có ô góc vàng nào. Có 2 mặt bên đối diện nhau, mỗi mặt có 2 ô vàng ở hai đầu hàng trên. Xoay tầng trên (U) để 2 mặt đó nằm ở phía trước và phía sau.', "F R U R' U' R U R' U' R U R' U' F'"),
          yellow('oll-pi', '0 góc vàng · một cặp bên', 'Mặt trên không có ô góc vàng nào. Chỉ 1 mặt bên có 2 ô vàng ở hai đầu hàng trên. Xoay tầng trên (U) để mặt đó nằm bên trái. Hai góc bên phải lúc này có một ô vàng nhìn về phía bạn và một ô nhìn ra sau.', sune + " U' " + sune),
          yellow('oll-u', '2 góc vàng · hai ô vàng nhìn về bạn', 'Mặt trên có 2 ô góc vàng nằm cạnh nhau. Xoay tầng trên (U) để chúng nằm ở phía sau. Nhìn 2 góc phía trước: cả 2 ô vàng đều nhìn về phía bạn. Nếu chúng nhìn sang trái và sang phải, chọn tình huống hai ô vàng nhìn ra hai phía.', sune + ' U ' + antisune),
          yellow('oll-diagonal', '2 góc vàng · nằm chéo nhau', 'Mặt trên có 2 ô góc vàng nằm chéo nhau. Xoay tầng trên (U) để chúng nằm ở góc trước phải và góc sau trái. Nhìn góc trước trái: ô vàng của nó phải nhìn về phía bạn. Nếu nó nhìn sang trái, xoay U2.', sune + ' U2 ' + antisune),
          yellow('oll-t', '2 góc vàng · hai ô vàng nhìn ra hai phía', 'Mặt trên có 2 ô góc vàng nằm cạnh nhau. Xoay tầng trên (U) để chúng nằm bên phải. Nhìn 2 góc bên trái: một ô vàng nhìn về phía bạn, một ô nhìn ra sau. Nếu cả 2 ô cùng nhìn sang trái, chọn tình huống hai ô vàng nhìn về bạn.', sune + " U' " + antisune)
        ]),
      lesson('cfop-pll-corners', 'Xếp bốn góc tầng trên', 'Xếp bốn góc về đúng mặt bên · PLL',
        'Mặt vàng đã kín. Ở mỗi mặt bên, so 2 ô ở hai đầu hàng trên xem có cùng màu không. Cặp cùng màu gọi là Headlights (đèn pha).',
        'Đưa bốn viên góc về đúng chỗ mà mặt trên vẫn vàng kín.',
        'Ở mỗi mặt bên, 2 ô ở hai đầu hàng trên cùng màu với ô tâm. Ô nằm giữa chúng có thể vẫn lệch.', [
          cornerSwap('pll-adjacent', 'Có hai ô góc cùng màu · T-perm', 'Tìm mặt bên có 2 ô ở hai đầu hàng trên cùng màu với nhau. Chưa cần trùng ô tâm. Xoay cả khối, mặt vàng vẫn ở trên, để mặt đó nằm bên trái.', "R U R' U' R' F R2 U' R' U' R U R' F'"),
          cornerSwap('pll-diagonal', 'Không có cặp ô góc cùng màu · Y-perm', 'Xem đủ 4 mặt bên. Mặt nào cũng có 2 ô ở hai đầu hàng trên khác màu nhau. Cầm mặt vàng ở trên, chọn mặt nào làm mặt trước cũng được.', "F R U' R' U' R U R' F' R U R' U' R' F R F'")
        ]),
      lesson('cfop-pll-edges', 'Xếp bốn cạnh và hoàn tất', 'Xếp các cạnh tầng trên · PLL',
        'Mặt vàng đã kín và bốn góc đã khớp màu. Giờ chỉ nhìn ô giữa hàng trên của mỗi mặt bên.',
        'Đưa bốn viên cạnh ở tầng trên về đúng mặt bên.',
        'Cả 6 mặt đều một màu.', [
          edgeSwap('pll-ua', 'Một cạnh đúng · mặt trước cần sang phải', 'Bốn góc đã khớp. Chỉ 1 mặt bên có ô giữa hàng trên trùng màu ô tâm. Xoay cả khối để mặt đó nằm phía sau. Nhìn ô giữa hàng trên của mặt trước: nếu nó cùng màu với ô tâm bên phải, đây là tình huống của bạn. Trong hình, cả hai đều màu đỏ. Viên cạnh sẽ đi: trước sang phải, phải sang trái, trái ra trước. Viên phía sau giữ nguyên.', cycleRight),
          edgeSwap('pll-ub', 'Một cạnh đúng · mặt trước cần sang trái', 'Bốn góc đã khớp. Chỉ 1 mặt bên có ô giữa hàng trên trùng màu ô tâm. Xoay cả khối để mặt đó nằm phía sau. Nhìn ô giữa hàng trên của mặt trước: nếu nó cùng màu với ô tâm bên trái, đây là tình huống của bạn. Trong hình, cả hai đều màu cam. Viên cạnh sẽ đi: trước sang trái, trái sang phải, phải ra trước. Viên phía sau giữ nguyên.', cycleLeft),
          edgeSwap('pll-h', 'Bốn cạnh lệch · đổi chỗ đối diện', 'Bốn góc đã khớp, nhưng không mặt bên nào có ô giữa hàng trên trùng màu ô tâm. Nhìn mặt trước: ô giữa hàng trên cùng màu với ô tâm phía sau. Khi đó trước đổi với sau, trái đổi với phải. Cầm mặt vàng ở trên, chọn mặt nào làm mặt trước cũng được.', cycleRight + ' U ' + cycleRight + " U'",
            [{ at: 0, label: 'Đổi cạnh lượt 1' }, { at: 11, label: 'Xoay tầng trên' }, { at: 12, label: 'Đổi cạnh lượt 2' }, { at: 23, label: 'Xoay tầng trên về lại' }]),
          edgeSwap('pll-z', 'Bốn cạnh lệch · đổi chỗ liền nhau', 'Bốn góc đã khớp, nhưng không mặt bên nào có ô giữa hàng trên trùng màu ô tâm. Nhìn mặt trước: ô giữa hàng trên phải cùng màu với ô tâm bên phải. Nếu nó cùng màu với ô tâm bên trái, xoay cả khối để mặt trái thành mặt trước. Khi đó trước đổi với phải, sau đổi với trái.', cycleRight + " U' " + cycleRight + ' U',
            [{ at: 0, label: 'Đổi cạnh lượt 1' }, { at: 11, label: 'Xoay tầng trên' }, { at: 12, label: 'Đổi cạnh lượt 2' }, { at: 23, label: 'Xoay tầng trên về lại' }])
        ])
    ]
  };
}

const F2L_FACING = {
  right: 'Sang phải',
  front: 'Ra trước',
  up: 'Ngửa lên',
  other: 'Thế khác'
};

const F2L_PATTERNS = {
  different: {
    title: 'Hai ô ngửa lên khác màu',
    rule: 'Nhìn ô ngửa lên của viên cạnh. Viên góc cũng có màu đó, nằm ở mặt bên. Đưa ô đó lên sát viên cạnh là ghép xong.'
  },
  same: {
    title: 'Hai ô ngửa lên cùng màu',
    rule: 'Đưa viên góc xuống dưới để giấu tạm. Dời viên cạnh tới sát chỗ viên góc sẽ trở lên, rồi đưa viên góc lên lại.'
  },
  up: {
    title: 'Ô trắng ngửa lên',
    rule: 'Nhìn màu ở mặt bên của viên cạnh, đưa nó tới ngay trên ô tâm cùng màu. Giấu viên cạnh xuống dưới, rồi đưa viên góc tới ngay trên nó.'
  },
  prepare: {
    title: 'Viên bị kẹt hoặc dính sai',
    rule: 'Đưa hai viên lên tầng trên và tách chúng ra. Rồi xem lại ô trắng và so 2 ô ngửa lên.'
  },
  left: {
    title: 'Khe ở bên trái',
    rule: 'Làm giống mẫu bên phải nhưng soi gương: dùng mặt trái thay cho mặt phải.'
  }
};

function describeF2LStart(state, slot) {
  const left=slot==='left', colors=left?['G','O']:['G','R'], side=left?'trái':'phải';
  const names={G:'xanh lá',R:'đỏ',O:'cam',B:'xanh dương',W:'trắng',Y:'vàng'};
  const dirs={'0,1,0':'ngửa lên','0,-1,0':'úp xuống','1,0,0':'nhìn sang phải','-1,0,0':'nhìn sang trái','0,0,1':'nhìn về phía bạn','0,0,-1':'nhìn ra sau'};
  const layer=p=>p[1]===1?'tầng trên':p[1]===-1?'tầng dưới':'tầng giữa';
  const pos=(p,kind)=>[kind,p[2]===1?'trước':p[2]===-1?'sau':'',p[0]===1?'phải':p[0]===-1?'trái':''].filter(Boolean).join(' ')+' của '+layer(p);
  const points=[...new Map(state.map(k=>[k.p.join(','),k.p])).values()];
  const find=n=>points.map(p=>({p,tiles:cubie(state,p)})).find(x=>x.tiles.length===n&&colors.every(c=>x.tiles.some(t=>t.c===c))&&(n===2||x.tiles.some(t=>t.c==='W')));
  const co=find(3),ed=find(2),ct=co.tiles.find(t=>t.n[1]===1),et=ed.tiles.find(t=>t.n[1]===1);
  const cmp=ct&&et&&ct.c!=='W'?' Hai ô ngửa lên '+(ct.c===et.c?'cùng':'khác')+' màu.':'';
  return 'Cầm mặt trắng ở dưới, mặt vàng ở trên. Chọn một viên góc có màu trắng, rồi tìm viên cạnh có cùng 2 màu còn lại. Xoay cả khối để 2 ô tâm mang 2 màu đó nằm ở mặt trước và mặt '+side+'. Khe giữa chúng là chỗ cần lắp.'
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
    const result = 'Cặp đã vào khe: ô trắng úp xuống, 2 màu bên trùng với ô tâm trước và ô tâm '+(left?'trái':'phải')+'. Dấu cộng trắng và các khe đã lắp vẫn nguyên.';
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
    'F hạ cặp xuống, ô trắng quay về đáy.'
  ];
  const insertRight = [
    'Hai ô xanh lá đã sát nhau trên đỉnh, dọc mép phải. U đưa cặp ra khỏi mặt phải.',
    'R mở chỗ cho cả cặp. Hai viên vẫn ở mép trước.',
    'U′ đưa cặp trở lại mặt phải.',
    'R′ hạ cả cặp xuống. Ô trắng quay về đáy.'
  ];
  const insertFront = [
    'Hai ô đỏ kề nhau trên đỉnh, hai ô xanh lá kề nhau phía trước. U′ đưa cả cặp sang phải.',
    'F′ mở chỗ phía trước. Hai viên vẫn ở mép phải.',
    'U đưa cặp về mép trước.',
    'F hạ cả cặp xuống. Ô trắng quay về đáy.'
  ];

  function sameRight(back) {
    return sample(back ? 'f2l-side-same-back' : 'f2l-side-same-left', 'right', 'same',
      back ? 'Cạnh ở sau' : 'Cạnh ở trái', back ? "U F' U2 F" : "U F' U' F", "U F' U2 F", [
        'Hai ô ngửa lên đều đỏ. U đưa góc sang trước trái, để nước sau mặt trước giấu nó đi.',
        'F′ hạ góc xuống dưới bên trái. Cạnh ở ngoài mặt trước nên đứng yên.',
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
        'Hai ô ngửa lên đều xanh lá. U′ đưa góc ra sau phải, để nước sau mặt phải giấu nó đi.',
        'R hạ góc xuống dưới ở sau phải. Cạnh nằm ngoài mặt phải nên đứng yên.',
        back ? 'Góc sẽ lên ở sau phải. Cạnh ở mép trái, đi một nấc ra sau bằng U.'
             : 'Góc sẽ lên ở sau phải. Cạnh đang ở trước, cách mép sau nửa vòng. Xoay U2.',
        'R′ đưa góc lên sát cạnh. Cạnh ở mép sau đứng yên.',
        'Hai ô xanh lá sát nhau ở mép sau. U′ đưa cả cặp sang trái.',
        'R mở chỗ bên phải trong khi cặp ở bên trái.',
        'U2 đưa cả cặp từ trái sang phải.',
        'R′ hạ cặp xuống khe giữa ô tâm xanh lá và ô tâm đỏ.'
      ], { first: 'Giấu góc', target: [0, 1, -1] });
  }

  const liftGreen = 'Cạnh có ô xanh lá ngửa lên. R đưa ô xanh lá phía trước của góc lên sát nó. Cạnh ở sau đứng yên.';
  const liftRed = 'Cạnh có ô đỏ ngửa lên. F′ đưa ô đỏ bên phải của góc lên sát nó. Cạnh ở trái đứng yên.';
  const realign = [
    'Góc ở sau trái, cách chỗ trước phải nửa vòng. U2 đưa góc về ngay trên khe.',
    liftGreen, ...rightFinish
  ];
  const hideFront = [
    'F′ hạ cạnh xuống bên trái. Ô xanh lá vẫn nhìn ra trước.',
    'Cạnh ở trước trái, góc ở sau phải. Xoay U2 để góc đứng ngay trên cạnh.',
    'Nhìn hai ô xanh lá xếp dọc ở mặt trước. F đưa cả hai lên cùng nhau, trắng quay sang phải.',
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
    sample('f2l-up', 'up', 'up', 'Cạnh ở sau · xanh lá ngửa', "U R U2 R'", "U R U' R'", [
      'Cạnh xanh lá, đỏ có ô đỏ ở bên hông. U đưa ô đỏ từ sau sang phải, ngay trên ô tâm đỏ.',
      'R cất cạnh ra sau ở tầng giữa. Góc trắng ở trái nên vẫn ở trên.',
      'Cạnh ở sau phải, góc ở trước trái. U2 đưa góc đến ngay trên cạnh.',
      'Hai ô đỏ đã xếp dọc bên phải. R′ đưa cả hai lên cùng nhau, trắng quay ra trước.',
      ...insertRight
    ], { first: 'Cất cạnh', target: [1, 1, -1] }),
    sample('f2l-up-left', 'up', 'up', 'Cạnh ở trái · đỏ ngửa', "U' F' U2 F", "U' F' U F", [
      'Cạnh có ô xanh lá ở bên hông. U′ đưa nó từ trái ra trước, ngay trên ô tâm xanh lá.',
      ...hideFront
    ], { first: 'Cất cạnh', target: [-1, 1, 1] }),
    sample('f2l-front-turn', 'up', 'up', 'Góc ở sau · cạnh ở phải', "U F' U2 F", "U' F' U F", [
      'Lần này cạnh ở phải. U đưa ô xanh lá ra trước, ngay trên ô tâm xanh lá.',
      ...hideFront
    ], { first: 'Cất cạnh', target: [-1, 1, 1] }),
    sample('f2l-trapped', 'other', 'prepare', 'Cạnh ở tầng giữa', "R U R' U2 R", "U R'", [
      'Cạnh nằm trong khe giữa ô tâm xanh lá và ô tâm đỏ. R nhấc nó lên mép phải.',
      'U đưa cạnh ra trước để nó ở ngoài mặt phải.',
      'R′ trả mặt phải về chỗ cũ. Cạnh vẫn ở trên.',
      ...realign
    ], { first: 'Lấy cạnh lên', readyAt: 4 }),
    sample('f2l-split', 'other', 'prepare', 'Hai viên sát nhau, lệch màu', "F' U F U2 R", "U R'", [
      'Hai ô ngửa lên đều xanh lá, nhưng ở mặt trước lại là trắng và đỏ nên chưa phải cặp đúng. F′ đưa cạnh xuống bên trái.',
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
