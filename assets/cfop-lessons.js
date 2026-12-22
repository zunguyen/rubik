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
    'Giữ tâm vàng ở trên, chọn mặt nhìn về bạn là F. Chỉ đếm bốn ô góc trên đỉnh (không đếm tâm hoặc cạnh). Nhìn thêm sticker vàng ở hai mặt bên của từng góc chưa ngửa vàng.',
    'Căn U, U′ hoặc U2 để cả bốn góc có đúng hướng sticker như mô tả của case. Sau khi căn, giữ nguyên mặt F trong suốt công thức. Nếu không khớp cả bốn góc, chọn case khác.'
  ], formula, 'Mặt trên đã vàng kín. Sang bước 5 để xếp lại các viên cho khớp màu bên hông.',
  'Nếu mặt trên đã vàng kín thì sang bước 5. Màu bên hông sẽ được căn sau.');
  const cornerSwap = (id, label, setup, formula) => example(id, label, setup, [
    'Giữ vàng ở trên. Nhìn thẳng từng mặt bên: so sticker ở ô trên–trái và ô trên–phải. Bỏ qua ô trên–giữa và màu vàng trên đỉnh.',
    'Cầm đúng hướng rồi làm đủ các cụm động tác. Sau đó xoay U, U′ hoặc U2 nếu cần để hai sticker góc trên mỗi mặt khớp với tâm cố định của mặt đó.'
  ], formula, 'Bốn góc đã đúng chỗ. Sang bước 6 nếu các ô giữa của hàng trên còn lệch màu.',
  'Nếu cả bốn mặt bên đã có Headlights, bỏ qua công thức: căn U cho góc khớp tâm rồi sang bước 6.');
  const edgeSwap = (id, label, setup, formula, groups) => example(id, label, setup, [
    'Giữ tâm vàng ở trên. Nếu các góc hàng trên chưa khớp tâm bên hông, căn U, U′ hoặc U2 trước. Sau khi căn xong, không xoay riêng U để tìm hướng cầm.',
    'Kiểm tra đúng bốn sticker ở ô giữa hàng trên của bốn mặt bên. Một cạnh đúng khi sticker này cùng màu với tâm cố định ngay bên dưới. Không xét sticker vàng trên đỉnh.',
    'Nếu chỉ có một cạnh đúng, xoay cả khối quanh trục đứng để cạnh đúng nằm ở mặt sau B, vàng vẫn ở trên. Mặt đối diện B là mặt trước F; bên phải bạn là R, bên trái bạn là L.',
    'Nhìn sticker cạnh F và so với tâm R hoặc L: trùng tâm R thì cạnh F cần sang phải; trùng tâm L thì cần sang trái. Màu hiện tại của sticker là màu của mặt đích, không phải màu tâm F.',
    'Nếu không có cạnh đúng, kiểm tra cạnh F cần đến mặt đối diện hay mặt liền kề; chọn H hoặc Z theo mô tả bên dưới. Làm đủ công thức với đúng hướng cầm.'
  ], formula, 'Rubik hoàn chỉnh. Mỗi mặt đều có một màu.',
  'Nếu mọi cạnh đều đã khớp sau khi căn tầng trên, bạn đã giải xong.', groups);

  return {
    id: 'cfop',
    name: 'Cách 2 · CFOP nhập môn',
    start: 'f2l',
    steps: [
      beginner('intro'),
      {
        ...beginner('white-cross'),
        title: 'Tạo thập trắng',
        overview: 'Tìm bốn viên cạnh có màu trắng. Màu còn lại trên mỗi viên cho biết viên đó phải khớp với tâm nào. Bạn có thể đưa cạnh trực tiếp xuống đúng chỗ hoặc dùng cách bông hoa đã học nếu chưa quen.',
        referenceSummary: 'Bốn cạnh trắng tạo dấu cộng quanh tâm trắng. Màu bên hông của mỗi cạnh khớp với tâm cùng màu.',
        cases: [
          ...beginner('white-cross').cases,
          toCase('cross-goal', 'Thập trắng đã khớp', 'Kéo khối để nhìn mặt dưới: bốn cạnh trắng bao quanh tâm trắng. Nhìn từng mặt bên, sticker cạnh ngay dưới tâm phải cùng màu với tâm. Bấm biểu tượng khối lập phương để trở về góc nhìn chuẩn.', [], '', whiteCornerGoal,
            'Khi cầm tâm trắng ở dưới, ô ngay dưới mỗi tâm bên phải cùng màu với tâm đó.', '', '')
        ]
      },
      lesson('f2l', 'F2L · Ghép góc và cạnh', 'F2L · Ghép góc và cạnh',
        'Tìm góc trắng và cạnh có cùng hai màu bên hông. Nhìn hướng ô trắng, rồi so hai ô trên.',
        'Ghép từng góc trắng với cạnh có cùng hai màu bên hông, rồi đưa cả hai vào giữa hai tâm cùng màu.',
        'Hai hàng dưới của mỗi mặt bên cùng màu với ô giữa.', createF2LCases()),
      beginner('yellow-cross'),
      lesson('cfop-oll', 'Làm kín mặt vàng', 'Làm kín mặt vàng · 2-Look OLL',
        'Đã có thập vàng. Nhìn các miếng vàng ở bốn góc, kể cả phía bên hông.',
        'Xoay bốn góc để cả mặt trên thành màu vàng.',
        'Cả 9 ô trên đỉnh đều vàng. Các hàng bên có thể vẫn lệch màu.', [
          yellow('sune', '1 góc vàng · Sune', 'Chỉ một góc vàng ngửa lên. Căn U để góc đó ở trước–trái. Kiểm tra góc sau–trái có vàng hướng B, sau–phải hướng R, trước–phải hướng F. Nếu không đúng cả ba, kiểm tra Anti-Sune.', sune),
          yellow('antisune', '1 góc vàng · Anti-Sune', 'Chỉ một góc vàng ngửa lên. Căn U để góc đó ở sau–phải. Kiểm tra vàng ở sau–trái hướng L, trước–trái hướng F, trước–phải hướng R. Nếu không khớp, kiểm tra Sune.', antisune),
          yellow('oll-h', '0 góc vàng · hai cặp đối diện', 'Không có ô vàng góc nào hướng lên. Hai ô vàng ở hai đầu hàng trên mặt trước và hai ô ở mặt sau tạo hai cặp đèn pha (Double Headlights).', "F R U R' U' R U R' U' R U R' U' F'"),
          yellow('oll-pi', '0 góc vàng · một cặp bên', 'Không góc nào ngửa vàng. Tìm mặt bên có hai sticker vàng ở hai đầu hàng trên; căn U để cặp đó ở L. Kiểm tra góc sau–phải có vàng hướng B và trước–phải hướng F. Nếu có hai cặp đối diện thì chọn Double Headlights.', sune + " U' " + sune),
          yellow('oll-u', '2 góc vàng · hai ô vàng nhìn về bạn', 'Hai góc vàng ngửa lên nằm cạnh nhau. Căn U để cả hai ở hàng sau. Hai góc hàng trước phải cùng có sticker vàng hướng F.', sune + ' U ' + antisune),
          yellow('oll-diagonal', '2 góc vàng · nằm chéo nhau', 'Hai góc vàng ngửa lên nằm chéo nhau. Căn U để chúng ở trước–phải và sau–trái. Kiểm tra góc sau–phải có vàng hướng R, góc trước–trái có vàng hướng F. Nếu cần, thử U2 để đổi hai góc ngửa vàng cho nhau.', sune + ' U2 ' + antisune),
          yellow('oll-t', '2 góc vàng · hai ô vàng nhìn ra hai phía', 'Hai góc vàng ngửa lên nằm cạnh nhau. Căn U để cả hai ở bên phải. Góc trước–trái có vàng hướng F, góc sau–trái có vàng hướng B. Khác case hai ô vàng cùng nhìn về bạn.', sune + " U' " + antisune)
        ]),
      lesson('cfop-pll-corners', 'Xếp bốn góc tầng trên', 'Xếp bốn góc về đúng mặt bên · PLL',
        'Mặt vàng đã kín. Tìm Headlights: hai sticker ở hai đầu hàng trên của cùng một mặt bên có cùng màu. Không xét ô cạnh ở giữa.',
        'Đưa các viên góc về đúng vị trí mà vẫn giữ mặt trên vàng kín.',
        'Ở mỗi mặt bên, hai sticker góc hàng trên khớp màu với tâm cố định; ô cạnh hàng trên có thể vẫn lệch.', [
          cornerSwap('pll-adjacent', 'Có hai ô góc cùng màu · T-perm', 'Tìm một mặt bên có hai sticker ở trên–trái và trên–phải cùng màu. Xoay cả khối quanh trục đứng (không xoay riêng U) để mặt có Headlights nằm bên trái L, vàng vẫn ở trên.', "R U R' U' R' F R2 U' R' U' R U R' F'"),
          cornerSwap('pll-diagonal', 'Không có cặp ô góc cùng màu · Y-perm', 'Kiểm tra đủ bốn mặt bên. Nếu trên–trái và trên–phải khác màu ở mọi mặt, giữ vàng ở trên và chọn mặt trước bất kỳ.', "F R U' R' U' R U R' F' R U R' U' R' F R F'")
        ]),
      lesson('cfop-pll-edges', 'Xếp bốn cạnh và hoàn tất', 'Xếp các cạnh tầng trên · PLL',
        'Mặt vàng đã kín và bốn góc đã khớp màu. Giờ chỉ kiểm tra ô giữa của hàng trên.',
        'Đưa bốn cạnh về đúng mặt bên.',
        'Cả sáu mặt đều đồng màu trên từng mặt.', [
          edgeSwap('pll-ua', 'Một cạnh đúng · mặt trước cần sang phải', 'Sau khi căn bốn góc khớp tâm, tìm cạnh duy nhất đã đúng (sticker giữa hàng trên trùng tâm ngay dưới). Xoay cả khối để cạnh đó ở B. Nhìn cạnh F: nếu sticker của nó trùng tâm R, chọn trường hợp này. Cạnh F → R, R → L, L → F; B giữ nguyên. Ví dụ theo màu trong hình: trước xanh lá, phải đỏ, sau xanh dương, trái cam; sticker đỏ ở F cần về R.', cycleRight),
          edgeSwap('pll-ub', 'Một cạnh đúng · mặt trước cần sang trái', 'Sau khi căn bốn góc khớp tâm, tìm cạnh duy nhất đã đúng và xoay cả khối để cạnh đó ở B. Nhìn cạnh F: nếu sticker của nó trùng tâm L, chọn trường hợp này. Cạnh F → L, L → R, R → F; B giữ nguyên. Ví dụ theo màu trong hình: sticker cam ở F cần về L. Hình này khác hình sang phải ở ba cạnh F, R, L.', cycleLeft),
          edgeSwap('pll-h', 'Bốn cạnh lệch · đổi chỗ đối diện', 'Không cạnh nào khớp tâm. Cạnh F có màu tâm B, cạnh B có màu tâm F; cạnh L có màu tâm R, cạnh R có màu tâm L. Hai cặp đổi chỗ đối diện. Giữ vàng ở trên, chọn mặt trước bất kỳ vì quan hệ đối diện không đổi khi xoay cả khối.', cycleRight + ' U ' + cycleRight + " U'",
            [{ at: 0, label: 'Đổi cạnh lượt 1' }, { at: 11, label: 'Căn tầng trên' }, { at: 12, label: 'Đổi cạnh lượt 2' }, { at: 23, label: 'Căn lại' }]),
          edgeSwap('pll-z', 'Bốn cạnh lệch · đổi chỗ liền nhau', 'Không cạnh nào khớp tâm. Hai cặp cạnh cần đổi chỗ với mặt liền kề. Xoay cả khối, vàng vẫn ở trên, đến khi sticker cạnh F trùng tâm R và sticker cạnh B trùng tâm L. Khi đó F ↔ R và B ↔ L, đúng hướng của mẫu. Nếu F cần sang trái, xoay cả khối 90° rồi kiểm tra lại.', cycleRight + " U' " + cycleRight + ' U',
            [{ at: 0, label: 'Đổi cạnh lượt 1' }, { at: 11, label: 'Căn tầng trên' }, { at: 12, label: 'Đổi cạnh lượt 2' }, { at: 23, label: 'Căn lại' }])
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
    title: 'Hai ô trên khác màu',
    rule: 'Nhìn màu ngửa lên của cạnh. Tìm màu đó bên hông góc rồi đưa nó lên sát cạnh.'
  },
  same: {
    title: 'Hai ô trên cùng màu',
    rule: 'Giấu góc xuống dưới. Dời cạnh tới sát chỗ góc sẽ trở lên, rồi trả góc.'
  },
  up: {
    title: 'Trắng ngửa lên',
    rule: 'Nhìn màu bên hông của cạnh. Đưa nó tới đúng tâm màu, cất cạnh xuống rồi đưa góc tới ngay trên cạnh.'
  },
  prepare: {
    title: 'Viên bị kẹt hoặc dính sai',
    rule: 'Đưa hai viên ra riêng trên tầng trên. Nhìn lại ô trắng và so hai ô trên.'
  },
  left: {
    title: 'Khe ở bên trái',
    rule: 'Khi khe ở bên trái, tay trái làm việc giống tay phải ở mẫu đối diện.'
  }
};

function describeF2LStart(state, slot) {
  const left=slot==='left', colors=left?['G','O']:['G','R'], side=left?'trái':'phải';
  const names={G:'xanh lá',R:'đỏ',O:'cam',B:'xanh dương',W:'trắng',Y:'vàng'};
  const dirs={'0,1,0':'trên','0,-1,0':'dưới','1,0,0':'phải','-1,0,0':'trái','0,0,1':'trước','0,0,-1':'sau'};
  const pos=p=>[p[1]===1?'tầng trên':p[1]===-1?'tầng dưới':'tầng giữa',p[2]===1?'trước':p[2]===-1?'sau':'',p[0]===1?'phải':p[0]===-1?'trái':''].filter(Boolean).join('–');
  const points=[...new Map(state.map(k=>[k.p.join(','),k.p])).values()];
  const find=n=>points.map(p=>({p,tiles:cubie(state,p)})).find(x=>x.tiles.length===n&&colors.every(c=>x.tiles.some(t=>t.c===c))&&(n===2||x.tiles.some(t=>t.c==='W')));
  const co=find(3),ed=find(2),ct=co.tiles.find(t=>t.n[1]===1),et=ed.tiles.find(t=>t.n[1]===1);
  const cmp=ct&&et&&ct.c!=='W'?' Hai ô ngửa lên '+(ct.c===et.c?'cùng':'khác')+' màu.':'';
  return 'Giữ trắng dưới, vàng trên. Tìm góc trắng và cạnh có cùng hai màu bên hông. Xoay cả khối để khe đích ở trước–'+side+'. Ví dụ: tâm trước xanh lá, tâm '+side+' '+names[colors[1]]+'. Góc ở '+pos(co.p)+', ô trắng hướng '+dirs[co.tiles.find(t=>t.c==='W').n.join(',')]+'. Cạnh ở '+pos(ed.p)+' ('+ed.tiles.map(t=>names[t.c]+' hướng '+dirs[t.n.join(',')]).join(', ')+').'+cmp+' Với khối thật, thay màu ví dụ bằng màu hai tâm của khe. Nếu hai viên ở tầng trên, căn U để khớp cả hai vị trí; nếu không khớp cùng lúc, chọn mẫu khác.';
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
    const result = 'Cặp vào đúng khe: trắng hướng xuống, hai màu bên khớp tâm, thập trắng và các khe đã giải vẫn đúng. Ví dụ: '+(left?'xanh lá trước, cam trái.':'xanh lá trước, đỏ phải.');
    return {
      ...toCase(id, label, describeF2LStart(fromEnd(moves), left?'left':'right'), cues, moves, fromEnd(moves), result, 'Nếu chưa ghép đúng, dừng ở mốc Đã ghép, so hai màu chung trên hai mặt. Nếu không khớp, quay lại đầu và kiểm tra hướng cầm.', moves, groups),
      facing, pattern, cues, pairedAt, slot: left ? 'left' : 'right',
      readyAt: options.readyAt, target: options.target
    };
  }

  const rightFinish = [
    'Hai ô xanh lá đã sát nhau ở mép sau. U đưa cả cặp từ mép sau sang mép phải.',
    'R′ hạ cả cặp xuống giữa tâm xanh lá và tâm đỏ.'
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
        'Cả hai ô trên đều đỏ. U đưa góc sang trái để mình giấu nó bằng mặt trước.',
        'F′ hạ góc xuống dưới bên trái. Cạnh ở ngoài mặt trước nên đứng yên.',
        back ? 'Góc sẽ lên ở trước–trái. Cạnh ở mép phải, cách mép trái nửa vòng. Xoay U2.'
             : 'Góc sẽ lên ở trước–trái. Cạnh ở mép sau, đi một nấc sang trái bằng U′.',
        'F trả góc lên. Cạnh ở mép trái đứng yên để đón góc.',
        'Hai ô đỏ kề nhau ở mép trái. U đẩy cả cặp ra phía sau.',
        'F′ mở chỗ phía trước trong khi cặp ở phía sau.',
        'U2 đưa cả cặp từ sau ra trước.',
        'F hạ cặp xuống giữa hai tâm xanh lá và đỏ.'
      ], { first: 'Giấu góc', target: [-1, 1, 0] });
  }

  function sameFront(back) {
    return sample(back ? 'f2l-front-back' : 'f2l-front-left', 'front', 'same',
      back ? 'Cạnh ở sau' : 'Cạnh ở trái', back ? "U' R U R'" : "U' R U2 R'", "U' R U2 R'", [
        'Cả hai ô trên đều xanh lá. U′ đưa góc ra sau để mình giấu nó bằng mặt phải.',
        'R hạ góc xuống dưới ở sau–phải. Cạnh nằm ngoài mặt phải nên đứng yên.',
        back ? 'Góc sẽ lên ở sau–phải. Cạnh ở mép trái, đi một nấc ra sau bằng U.'
             : 'Góc sẽ lên ở sau–phải. Cạnh đang ở trước, cách mép sau nửa vòng. Xoay U2.',
        'R′ đưa góc lên sát cạnh. Cạnh ở mép sau đứng yên.',
        'Hai ô xanh lá sát nhau ở mép sau. U′ đưa cả cặp sang trái.',
        'R mở chỗ bên phải trong khi cặp ở bên trái.',
        'U2 đưa cả cặp từ trái sang phải.',
        'R′ hạ cặp xuống giữa hai tâm xanh lá và đỏ.'
      ], { first: 'Giấu góc', target: [0, 1, -1] });
  }

  const liftGreen = 'Cạnh có ô xanh lá ngửa lên. R đưa ô xanh lá phía trước của góc lên sát nó. Cạnh ở sau đứng yên.';
  const liftRed = 'Cạnh có ô đỏ ngửa lên. F′ đưa ô đỏ bên phải của góc lên sát nó. Cạnh ở trái đứng yên.';
  const realign = [
    'Góc ở sau–trái, cách chỗ trước–phải nửa vòng. U2 đưa góc về ngay trên khe.',
    liftGreen, ...rightFinish
  ];
  const hideFront = [
    'F′ hạ cạnh xuống bên trái. Ô xanh lá vẫn nhìn ra trước.',
    'Cạnh ở trước–trái, góc ở sau–phải. Xoay U2 để góc đứng ngay trên cạnh.',
    'Nhìn hai ô xanh lá xếp dọc ở mặt trước. F đưa cả hai lên cùng nhau, trắng quay sang phải.',
    ...insertFront
  ];

  return [
    sample('f2l-side', 'right', 'different', 'Cạnh ở sau', 'R', "U R'", [liftGreen, ...rightFinish]),
    sample('f2l-side-different-left', 'right', 'different', 'Cạnh ở trái', "U' R U R' U R", "U R'", [
      'R sẽ đưa góc ra sau, còn cạnh đang ở trái. U′ đưa góc ra sau để giấu nó trước.',
      'R giấu góc xuống dưới. Cạnh ở mép trước nên vẫn ở trên.',
      'U dời riêng cạnh từ trước sang trái. Khi đưa góc về, cạnh sẽ tới mép sau.',
      'R′ đưa góc trở lên ở sau–phải.',
      'U đưa góc về trước–phải, cạnh ra sau. Giờ chỉ cần một nước để ghép.',
      liftGreen, ...rightFinish
    ], { first: 'Dời cạnh', readyAt: 5 }),
    sameRight(true), sameRight(false),
    sample('f2l-front-direct', 'front', 'different', 'Cạnh ở trái', "F'", "U' F", [liftRed, ...frontFinish]),
    sample('f2l-different', 'front', 'different', 'Cạnh ở sau', "U R U R' U2 F'", "U' F", [
      'F′ sẽ đưa góc sang trái. Cạnh cần tới mép trái. U đưa cạnh từ sau sang phải để cất.',
      'R cất cạnh xuống phía sau. Góc ở trái nên vẫn ở trên.',
      'U đưa góc từ trước–trái ra sau–trái trong khi cạnh đứng yên.',
      'R′ trả cạnh về mép phải.',
      'U2 đưa cạnh từ phải sang trái và góc về trước–phải.',
      liftRed, ...frontFinish
    ], { first: 'Dời góc', readyAt: 5 }),
    sameFront(true), sameFront(false),
    sample('f2l-up', 'up', 'up', 'Cạnh ở sau · xanh lá ngửa', "U R U2 R'", "U R U' R'", [
      'Cạnh xanh lá–đỏ có ô đỏ ở bên hông. U đưa ô đỏ từ sau sang phải, ngay trên tâm đỏ.',
      'R cất cạnh ra sau ở tầng giữa. Góc trắng ở trái nên vẫn ở trên.',
      'Cạnh ở sau–phải, góc ở trước–trái. U2 đưa góc đến ngay trên cạnh.',
      'Hai ô đỏ đã xếp dọc bên phải. R′ đưa cả hai lên cùng nhau, trắng quay ra trước.',
      ...insertRight
    ], { first: 'Cất cạnh', target: [1, 1, -1] }),
    sample('f2l-up-left', 'up', 'up', 'Cạnh ở trái · đỏ ngửa', "U' F' U2 F", "U' F' U F", [
      'Cạnh có ô xanh lá ở bên hông. U′ đưa nó từ trái ra trước, ngay trên tâm xanh lá.',
      ...hideFront
    ], { first: 'Cất cạnh', target: [-1, 1, 1] }),
    sample('f2l-front-turn', 'up', 'up', 'Góc ở sau · cạnh ở phải', "U F' U2 F", "U' F' U F", [
      'Lần này cạnh ở phải. U đưa ô xanh lá ra trước, ngay trên tâm xanh lá.',
      ...hideFront
    ], { first: 'Cất cạnh', target: [-1, 1, 1] }),
    sample('f2l-trapped', 'other', 'prepare', 'Cạnh ở tầng giữa', "R U R' U2 R", "U R'", [
      'Cạnh nằm giữa hai tâm xanh lá và đỏ. R nhấc nó lên mép phải.',
      'U đưa cạnh ra trước để nó ở ngoài mặt phải.',
      'R′ trả mặt phải về chỗ cũ. Cạnh vẫn ở trên.',
      ...realign
    ], { first: 'Lấy cạnh lên', readyAt: 4 }),
    sample('f2l-split', 'other', 'prepare', 'Hai viên sát nhau, lệch màu', "F' U F U2 R", "U R'", [
      'Hai ô trên đều xanh lá nhưng phía trước lại là trắng và đỏ. F′ đưa cạnh xuống bên trái.',
      'U đưa góc ra sau để tách hai viên.',
      'F trả cạnh lên mép trước. Góc vẫn ở phía sau.',
      ...realign
    ], { first: 'Tách', readyAt: 4 }),
    sample('f2l-basic-join-left', 'other', 'left', 'Trắng sang trái · cạnh sau', "L'", "U' L", [
      'L′ đưa ô xanh lá ở trước lên cạnh ô xanh lá phía sau. Cạnh đứng yên.',
      'U′ đưa cả cặp từ mép sau sang mép trái.',
      'L hạ cặp xuống giữa tâm xanh lá và tâm cam.'
    ])
  ];
}
